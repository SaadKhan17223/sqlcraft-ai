export type Dialect = 'postgresql' | 'mysql' | 'mssql' | 'sqlite'

export interface QueryStep {
  step: number
  title: string
  explanation: string
}

export interface IndexSuggestion {
  table: string
  columns: string[]
  reason: string
}

export interface SqlResult {
  sql: string
  explanation: string
  steps: QueryStep[]
  performanceNotes: string
  indexSuggestions: IndexSuggestion[]
  alternativeApproach?: string
  alternativeSql?: string
}

export interface HistoryItem {
  id: string
  timestamp: number
  description: string
  dialect: Dialect
  result: SqlResult
}
