import Groq from 'groq-sdk'
import type { SqlResult, Dialect } from './types'

function extractJson(raw: string): string {
  // Strip markdown fences
  let cleaned = raw.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim()

  // Find first { and last } in case model adds preamble text
  const start = cleaned.indexOf('{')
  const end = cleaned.lastIndexOf('}')
  if (start !== -1 && end !== -1 && end > start) {
    cleaned = cleaned.slice(start, end + 1)
  }

  return cleaned
}

export async function generateSql(
  groqApiKey: string,
  schema: string,
  description: string,
  dialect: Dialect
): Promise<SqlResult> {
  const client = new Groq({ apiKey: groqApiKey, dangerouslyAllowBrowser: true })

  const dialectLabels: Record<Dialect, string> = {
    postgresql: 'PostgreSQL',
    mysql: 'MySQL',
    mssql: 'Microsoft SQL Server (T-SQL)',
    sqlite: 'SQLite',
  }

  const prompt = `You are a senior database engineer. Generate optimized SQL for the user request.
Return ONLY a raw JSON object. No markdown. No explanation outside JSON. No code fences.

TARGET DATABASE: ${dialectLabels[dialect]}
${schema ? `\nSCHEMA:\n${schema}\n` : '\nNo schema provided — infer reasonable table/column names.\n'}
USER REQUEST: ${description}

JSON structure (return exactly this shape):
{
  "sql": "SELECT ... properly formatted SQL here",
  "explanation": "Plain English explanation of what this query does",
  "steps": [
    { "step": 1, "title": "Step title", "explanation": "What this part does" }
  ],
  "performanceNotes": "Performance considerations for this query",
  "indexSuggestions": [
    { "table": "table_name", "columns": ["col1", "col2"], "reason": "Why this index helps" }
  ],
  "alternativeApproach": "Optional alternative description",
  "alternativeSql": "Optional alternative SQL"
}

IMPORTANT: Return ONLY the JSON object. Start your response with { and end with }.`

  const completion = await client.chat.completions.create({
    model: 'llama-3.3-70b-versatile',
    messages: [
      {
        role: 'system' as const,
        content: 'You are a SQL expert. Always respond with only valid JSON. Never use markdown code fences. Never add text before or after the JSON.'
      },
      { role: 'user' as const, content: prompt }
    ],
    max_tokens: 3000,
    temperature: 0.1,
  })

  const raw = completion.choices[0]?.message?.content?.trim() ?? ''

  try {
    const cleaned = extractJson(raw)
    const parsed = JSON.parse(cleaned) as SqlResult

    // Ensure required fields exist
    if (!parsed.sql) throw new Error('No SQL generated')
    parsed.steps = parsed.steps ?? []
    parsed.indexSuggestions = parsed.indexSuggestions ?? []
    parsed.performanceNotes = parsed.performanceNotes ?? ''

    return parsed
  } catch {
    // Last resort: try to extract SQL directly from raw text
    const sqlMatch = raw.match(/```sql\n?([\s\S]+?)```/)
    if (sqlMatch) {
      return {
        sql: sqlMatch[1].trim(),
        explanation: 'SQL generated successfully.',
        steps: [],
        performanceNotes: '',
        indexSuggestions: [],
      }
    }
    throw new Error('Failed to parse response. Please try again — the model occasionally adds unexpected formatting.')
  }
}