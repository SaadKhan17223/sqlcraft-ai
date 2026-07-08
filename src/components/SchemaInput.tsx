const EXAMPLES = [
  {
    label: 'E-commerce',
    schema: `CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(100),
  created_at TIMESTAMP DEFAULT NOW(),
  is_active BOOLEAN DEFAULT true
);

CREATE TABLE orders (
  id SERIAL PRIMARY KEY,
  user_id INT REFERENCES users(id),
  total_amount DECIMAL(10,2),
  status VARCHAR(50),
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE order_items (
  id SERIAL PRIMARY KEY,
  order_id INT REFERENCES orders(id),
  product_id INT,
  quantity INT,
  unit_price DECIMAL(10,2)
);`,
    query: 'Show me the top 5 customers by total spend in the last 30 days, including their email and number of orders'
  },
  {
    label: 'HR System',
    schema: `CREATE TABLE employees (
  id INT PRIMARY KEY,
  name VARCHAR(100),
  department_id INT,
  salary DECIMAL(10,2),
  hire_date DATE,
  manager_id INT
);

CREATE TABLE departments (
  id INT PRIMARY KEY,
  name VARCHAR(100),
  budget DECIMAL(12,2)
);`,
    query: 'Find all employees earning above the average salary in their department, with their department name'
  },
  {
    label: 'No Schema',
    schema: '',
    query: 'Get monthly revenue for the past 12 months with month-over-month growth percentage'
  },
]

interface Props {
  schema: string
  query: string
  onSchema: (v: string) => void
  onQuery: (v: string) => void
}

export default function SchemaInput({ schema, query, onSchema, onQuery }: Props) {
  const loadExample = (ex: typeof EXAMPLES[0]) => {
    onSchema(ex.schema)
    onQuery(ex.query)
  }

  return (
    <div className="input-grid">
      {/* Schema panel */}
      <div className="panel">
        <div className="panel-header">
          <div className="panel-title">
            <span className="panel-icon">🗃️</span>
            <span>Schema</span>
            <span className="opt-tag">optional</span>
          </div>
          <div className="example-row">
            <span className="ex-label">Examples:</span>
            {EXAMPLES.map(ex => (
              <button key={ex.label} className="ex-btn" onClick={() => loadExample(ex)}>
                {ex.label}
              </button>
            ))}
          </div>
        </div>
        <textarea
          className="sql-textarea"
          rows={12}
          placeholder={`Paste your CREATE TABLE statements here…\n\nExample:\nCREATE TABLE users (\n  id SERIAL PRIMARY KEY,\n  email VARCHAR(255),\n  created_at TIMESTAMP\n);`}
          value={schema}
          onChange={e => onSchema(e.target.value)}
          spellCheck={false}
        />
      </div>

      {/* Query panel */}
      <div className="panel">
        <div className="panel-header">
          <div className="panel-title">
            <span className="panel-icon">💬</span>
            <span>What do you need?</span>
          </div>
        </div>
        <textarea
          className="sql-textarea query-textarea"
          rows={6}
          placeholder={`Describe what data you want in plain English…\n\nExamples:\n• "Top 10 users by order count this month"\n• "All orders that haven't shipped in 3+ days"\n• "Monthly revenue grouped by product category"`}
          value={query}
          onChange={e => onQuery(e.target.value)}
          spellCheck={false}
        />
        <div className="query-tips">
          <span className="tips-label">💡 Tips for better results:</span>
          <ul>
            <li>Mention specific columns or conditions</li>
            <li>Include sorting or limit requirements</li>
            <li>Specify date ranges if needed</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
