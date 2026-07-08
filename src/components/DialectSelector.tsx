import type { Dialect } from '../lib/types'

const DIALECTS: { id: Dialect; label: string; icon: string }[] = [
  { id: 'postgresql', label: 'PostgreSQL', icon: '🐘' },
  { id: 'mysql',      label: 'MySQL',      icon: '🐬' },
  { id: 'mssql',      label: 'SQL Server', icon: '🪟' },
  { id: 'sqlite',     label: 'SQLite',     icon: '📦' },
]

interface Props { value: Dialect; onChange: (d: Dialect) => void }

export default function DialectSelector({ value, onChange }: Props) {
  return (
    <div className="dialect-wrap">
      <span className="dialect-label">Database</span>
      <div className="dialect-pills">
        {DIALECTS.map(d => (
          <button key={d.id}
            className={`dialect-pill ${value === d.id ? 'active' : ''}`}
            onClick={() => onChange(d.id)}>
            <span>{d.icon}</span> {d.label}
          </button>
        ))}
      </div>
    </div>
  )
}
