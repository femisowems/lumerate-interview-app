export interface Company {
  id: string
  name: string
  industry: string
  region: string
  status: 'Healthy' | 'Monitoring' | 'At Risk'
  stage: 'Enterprise' | 'Mid-market' | 'Growth'
  employees: number
  revenue: number
  lastUpdated: string
  score: number
  tags: string[]
  owner: string
  summary: string
}