import type { HistoryItem, Dialect } from '../lib/types'

const dialectColors: Record<Dialect, string> = {
  postgresql: '#3b82f6',
  mysql:      '#f59e0b',
  mssql:      '#6366f1',
  sqlite:     '#10b981',
}

interface Props {
  history: HistoryItem[]
  onSelect: (item: HistoryItem) => void
  onClear: () => void
}

export default function QueryHistory({ history, onSelect, onClear }: Props) {
  if (history.length === 0) return null
  return (
    <div className="history-wrap">
      <div className="history-header">
        <span className="history-title">🕐 Recent Queries</span>
        <button className="clear-btn" onClick={onClear}>Clear all</button>
      </div>
      <div className="history-list">
        {history.map(item => (
          <button key={item.id} className="history-item" onClick={() => onSelect(item)}>
            <span className="history-dialect"
              style={{ background: dialectColors[item.dialect] + '22', color: dialectColors[item.dialect] }}>
              {item.dialect}
            </span>
            <span className="history-desc">{item.description}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
