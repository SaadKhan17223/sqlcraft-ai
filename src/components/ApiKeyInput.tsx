import { useState } from 'react'
interface Props { value: string; onChange: (k: string) => void }
export default function ApiKeyInput({ value, onChange }: Props) {
  const [vis, setVis] = useState(false)
  return (
    <div className="api-bar">
      <div className="api-inner">
        <span className="api-label">⚡ Groq API Key</span>
        <div className="api-field">
          <input type={vis ? 'text' : 'password'} placeholder="console.groq.com — free, no card needed"
            value={value} onChange={e => onChange(e.target.value)} spellCheck={false} />
          <button type="button" onClick={() => setVis(v => !v)}>{vis ? '🙈' : '👁'}</button>
        </div>
        <span className="api-hint">🔒 Session only — never stored or logged</span>
      </div>
    </div>
  )
}
