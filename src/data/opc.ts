export type OpcArticle = {
  label: string
  href?: string
}

export type OpcCase = {
  slug: string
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

/**
 * Keep this empty until a case is cleared for publication.
 * Client names, data, account details and production screenshots must be removed.
 */
export const opcCases: OpcCase[] = []
