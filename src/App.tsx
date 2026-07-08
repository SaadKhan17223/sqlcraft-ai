import { useState } from 'react'
import ApiKeyInput from './components/ApiKeyInput'
import DialectSelector from './components/DialectSelector'
import SchemaInput from './components/SchemaInput'
import SqlResultView from './components/SqlResult'
import QueryHistory from './components/QueryHistory'
import { generateSql } from './lib/groq'
import type { SqlResult, HistoryItem, Dialect } from './lib/types'

export default function App() {
  const [apiKey, setApiKey]     = useState(() => sessionStorage.getItem('groq_key') ?? '')
  const [dialect, setDialect]   = useState<Dialect>('postgresql')
  const [schema, setSchema]     = useState('')
  const [query, setQuery]       = useState('')
  const [loading, setLoading]   = useState(false)
  const [result, setResult]     = useState<SqlResult | null>(null)
  const [error, setError]       = useState<string | null>(null)
  const [history, setHistory]   = useState<HistoryItem[]>(() => {
    try { return JSON.parse(localStorage.getItem('sqlcraft_history') ?? '[]') } catch { return [] }
  })

  const handleApiKey = (k: string) => { setApiKey(k); sessionStorage.setItem('groq_key', k) }
  const canGenerate = apiKey.trim() && query.trim().length > 5

  const generate = async () => {
    setError(null)
    setLoading(true)
    setResult(null)
    try {
      const res = await generateSql(apiKey, schema, query, dialect)
      setResult(res)

      const item: HistoryItem = {
        id: Date.now().toString(),
        timestamp: Date.now(),
        description: query.slice(0, 80),
        dialect,
        result: res,
      }
      const updated = [item, ...history].slice(0, 8)
      setHistory(updated)
      localStorage.setItem('sqlcraft_history', JSON.stringify(updated))
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Generation failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const reset = () => { setResult(null); setError(null); setQuery(''); setSchema('') }

  const loadHistory = (item: HistoryItem) => {
    setResult(item.result)
    setQuery(item.description)
    setDialect(item.dialect)
  }

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="header-inner">
          <div className="logo">
            <span className="logo-icon">🗄️</span>
            SQL<span>Craft</span> AI
          </div>
          <DialectSelector value={dialect} onChange={setDialect} />
          {result && (
            <button className="btn-ghost" onClick={reset}>← New Query</button>
          )}
        </div>
      </header>

      <main className="main">
        {!result ? (
          <>
            {/* Hero */}
            <div className="hero">
              <div className="hero-pill">Natural Language → SQL</div>
              <h1>Describe it.<br /><span className="hero-accent">We'll write the SQL.</span></h1>
              <p>Paste your schema, describe what you need in plain English - get optimized SQL with step-by-step explanation, performance notes, and index suggestions.</p>
            </div>

            <ApiKeyInput value={apiKey} onChange={handleApiKey} />
            {error && <div className="error-box">⚠ {error}</div>}

            <SchemaInput
              schema={schema} query={query}
              onSchema={setSchema} onQuery={setQuery}
            />

            <button className="btn-generate" disabled={!canGenerate || loading} onClick={generate}>
              {loading
                ? <><span className="gen-spinner" />Generating SQL…</>
                : '✨ Generate SQL'}
            </button>

            <QueryHistory history={history} onSelect={loadHistory}
              onClear={() => { setHistory([]); localStorage.removeItem('sqlcraft_history') }} />
          </>
        ) : (
          <>
            {/* Result header */}
            <div className="result-header">
              <div className="result-query-label">
                <span className="result-query-icon">💬</span>
                <span className="result-query-text">"{query}"</span>
              </div>
            </div>

            {error && <div className="error-box">⚠ {error}</div>}
            <SqlResultView result={result} />

            {/* Refine */}
            <div className="refine-wrap">
              <div className="refine-label">Refine this query</div>
              <div className="refine-row">
                <input
                  className="refine-input"
                  placeholder="e.g. also include the user's email, limit to 100 rows…"
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && canGenerate && !loading && generate()}
                />
                <button className="btn-refine" disabled={loading || !canGenerate} onClick={generate}>
                  {loading ? '⏳' : '↩ Refine'}
                </button>
              </div>
            </div>
          </>
        )}
      </main>

      <footer className="footer">
        <p>Built with Groq LLaMA 3.3 70B · Supports PostgreSQL, MySQL, SQL Server, SQLite · Free · Open source</p>
        <a href="https://console.groq.com" target="_blank" rel="noreferrer">Get free Groq API key →</a>
      </footer>
    </div>
  )
}
