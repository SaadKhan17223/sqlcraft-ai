import { useState } from 'react'
import type { SqlResult } from '../lib/types'

interface Props { result: SqlResult }

type Tab = 'sql' | 'steps' | 'performance' | 'alternative'

export default function SqlResultView({ result }: Props) {
  const [activeTab, setActiveTab] = useState<Tab>('sql')
  const [copied, setCopied] = useState(false)

  const copy = () => {
    navigator.clipboard.writeText(result.sql)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const tabs: { id: Tab; label: string; show: boolean }[] = [
    { id: 'sql',         label: '📄 SQL',         show: true },
    { id: 'steps',       label: '🔢 How it works', show: result.steps.length > 0 },
    { id: 'performance', label: '⚡ Performance',  show: !!result.performanceNotes },
    { id: 'alternative', label: '🔀 Alternative',  show: !!result.alternativeSql },
  ]

  return (
    <div className="result-wrap">
      {/* Explanation banner */}
      <div className="explanation-banner">
        <span className="explanation-icon">✅</span>
        <p>{result.explanation}</p>
      </div>

      {/* Tabs */}
      <div className="result-tabs">
        {tabs.filter(t => t.show).map(tab => (
          <button key={tab.id}
            className={`result-tab ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}>
            {tab.label}
          </button>
        ))}
      </div>

      {/* SQL tab */}
      {activeTab === 'sql' && (
        <div className="sql-panel">
          <div className="sql-panel-header">
            <span className="sql-panel-label">Generated SQL</span>
            <button className="copy-btn" onClick={copy}>
              {copied ? '✅ Copied!' : '📋 Copy SQL'}
            </button>
          </div>
          <pre className="sql-code"><code>{result.sql}</code></pre>

          {result.indexSuggestions.length > 0 && (
            <div className="index-section">
              <div className="index-title">🗂️ Suggested Indexes</div>
              {result.indexSuggestions.map((idx, i) => (
                <div key={i} className="index-item">
                  <code className="index-code">
                    CREATE INDEX ON {idx.table} ({idx.columns.join(', ')});
                  </code>
                  <span className="index-reason">{idx.reason}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Steps tab */}
      {activeTab === 'steps' && (
        <div className="steps-panel">
          {result.steps.map((step, i) => (
            <div key={i} className="step-item">
              <div className="step-num">{step.step}</div>
              <div className="step-body">
                <div className="step-title">{step.title}</div>
                <div className="step-desc">{step.explanation}</div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Performance tab */}
      {activeTab === 'performance' && (
        <div className="perf-panel">
          <div className="perf-icon">⚡</div>
          <p className="perf-text">{result.performanceNotes}</p>
          {result.indexSuggestions.length > 0 && (
            <div className="index-section">
              <div className="index-title">🗂️ Recommended Indexes</div>
              {result.indexSuggestions.map((idx, i) => (
                <div key={i} className="index-item">
                  <code className="index-code">
                    CREATE INDEX ON {idx.table} ({idx.columns.join(', ')});
                  </code>
                  <span className="index-reason">{idx.reason}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Alternative tab */}
      {activeTab === 'alternative' && result.alternativeSql && (
        <div className="alt-panel">
          {result.alternativeApproach && (
            <p className="alt-desc">{result.alternativeApproach}</p>
          )}
          <pre className="sql-code alt"><code>{result.alternativeSql}</code></pre>
        </div>
      )}
    </div>
  )
}
