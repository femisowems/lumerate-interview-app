export interface ResearchBrief {
  id: string
  title: string
  industry: string
  audience: string
  status: 'Draft' | 'In Review' | 'Published' | 'Trending'
  sources: number
  experts: number
  signal: number
  lastUpdated: string
  tags: string[]
  owner: string
  summary: string
}