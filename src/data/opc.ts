export type OpcPhase = 'draft' | 'in-progress' | 'delivered'

export type OpcArticle = {
  label: string
  href?: string
}

export type OpcCase = {
  slug: string
  batch: string
  quarter: string
  phase: OpcPhase
  number: string
  clientLabel: string
  sector: string
  period: string
  problem: string
  deliverables: string[]
  version: string
  maintenance: string
  articles: OpcArticle[]
  status: string
}

export const opcBatch = {
  id: '2026-H2',
  label: '2026 下半年',
  note: 'Q3 与 Q4 的交付内容正在整理；案例索引随数据自动更新。'
}

/**
 * Keep draft cases content-free until the client material is cleared.
 * Draft and in-progress cases are counted on the index but do not get detail pages.
 */
const pendingCase = (number: string, quarter: 'Q3' | 'Q4'): OpcCase => ({
  slug: `pending-${number.toLowerCase()}`,
  batch: opcBatch.id,
  quarter,
  phase: 'draft',
  number,
  clientLabel: `案例 ${number}`,
  sector: '待整理',
  period: `2026 ${quarter}`,
  problem: '案例内容整理中；交付范围、版本与可公开证据待补充。',
  deliverables: [],
  version: '—',
  maintenance: '待补充',
  articles: [],
  status: '整理中'
})

/**
 * The current batch index is derived from this array.
 * To add a case, append an entry; to publish one, fill it and set phase to "delivered".
 */
export const opcCases: OpcCase[] = [
  pendingCase('Q3-01', 'Q3'),
  pendingCase('Q3-02', 'Q3'),
  pendingCase('Q3-03', 'Q3'),
  pendingCase('Q3-04', 'Q3'),
  pendingCase('Q4-01', 'Q4')
]
