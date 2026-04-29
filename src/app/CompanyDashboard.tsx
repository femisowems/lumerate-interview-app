import { useEffect, useMemo, useState, type ChangeEvent } from 'react'
import { Badge, Button, Input, Modal, Select, Table, Tag, useTheme } from '@design-system'
import { companies } from './data/companies'
import type { Company } from './types'
import styles from './CompanyDashboard.module.scss'

type SortKey = 'name' | 'industry' | 'employees' | 'revenue' | 'score' | 'lastUpdated'

const industryOptions = ['All industries', ...new Set(companies.map((company) => company.industry))]
const tagOptions = ['All tags', ...new Set(companies.flatMap((company) => company.tags))]
const dateOptions = [
  { value: 'all', label: 'Any time' },
  { value: '30', label: 'Updated in last 30 days' },
  { value: '60', label: 'Updated in last 60 days' },
  { value: '90', label: 'Updated in last 90 days' },
]

function formatCurrency(value: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value * 1_000_000)
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(value))
}

function matchesDateFilter(company: Company, days: string) {
  if (days === 'all') {
    return true
  }

  const threshold = new Date()
  threshold.setDate(threshold.getDate() - Number(days))
  return new Date(company.lastUpdated) >= threshold
}

function getStatusTone(status: Company['status']) {
  if (status === 'Healthy') {
    return 'success' as const
  }

  if (status === 'Monitoring') {
    return 'warning' as const
  }

  return 'danger' as const
}

export function CompanyDashboard() {
  const { theme, toggleTheme } = useTheme()
  const [search, setSearch] = useState('')
  const [industry, setIndustry] = useState('All industries')
  const [dateRange, setDateRange] = useState('all')
  const [tag, setTag] = useState('All tags')
  const [selectedCompanyId, setSelectedCompanyId] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [sortState, setSortState] = useState<{ key: SortKey; direction: 'asc' | 'desc' }>({
    key: 'score',
    direction: 'desc',
  })

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 650)
    return () => window.clearTimeout(timer)
  }, [])

  const filteredCompanies = useMemo(() => {
    const query = search.trim().toLowerCase()

    const filtered = companies.filter((company) => {
      const searchMatch =
        query.length === 0 ||
        [company.name, company.industry, company.region, company.owner, company.summary, ...company.tags]
          .join(' ')
          .toLowerCase()
          .includes(query)
      const industryMatch = industry === 'All industries' || company.industry === industry
      const tagMatch = tag === 'All tags' || company.tags.includes(tag)
      const dateMatch = matchesDateFilter(company, dateRange)

      return searchMatch && industryMatch && tagMatch && dateMatch
    })

    const directionMultiplier = sortState.direction === 'asc' ? 1 : -1

    return filtered.sort((left, right) => {
      const leftValue = left[sortState.key]
      const rightValue = right[sortState.key]

      if (typeof leftValue === 'number' && typeof rightValue === 'number') {
        return (leftValue - rightValue) * directionMultiplier
      }

      return String(leftValue).localeCompare(String(rightValue)) * directionMultiplier
    })
  }, [dateRange, industry, search, sortState.direction, sortState.key, tag])

  const selectedCompany = filteredCompanies.find((company) => company.id === selectedCompanyId) ?? null

  const activeFilterCount = [search, industry !== 'All industries', dateRange !== 'all', tag !== 'All tags'].filter(
    Boolean,
  ).length

  const clearFilters = () => {
    setSearch('')
    setIndustry('All industries')
    setDateRange('all')
    setTag('All tags')
  }

  return (
    <div className={styles.shell}>
      <header className={styles.hero}>
        <div className={styles.heroCopy}>
          <div className={styles.brandLine} aria-hidden="true" />
          <Badge tone="primary">Industry intelligence dashboard</Badge>
          <h1 className={styles.title}>Powering informed industry conversations.</h1>
          <p className={styles.subtitle}>
            Search, filter, and inspect company records across industries, dates, and account tags. The demo is
            styled to feel closer to Lumerate’s brand: editorial, direct, and focused on smart research workflows.
          </p>
        </div>
        <div className={styles.heroActions}>
          <Button variant="secondary" onClick={toggleTheme} aria-label="Toggle color theme">
            {theme === 'light' ? 'Dark mode' : 'Light mode'}
          </Button>
          <div className={styles.metricCard}>
            <span className={styles.metricLabel}>Research coverage</span>
            <strong className={styles.metricValue}>{companies.length} accounts</strong>
            <span className={styles.metricHint}>{activeFilterCount} live filters in view</span>
          </div>
        </div>
      </header>

      <section className={styles.filters} aria-label="Company filters">
        <Input
          label="Search"
          placeholder="Search companies, owners, tags, regions"
          value={search}
          onChange={(event: ChangeEvent<HTMLInputElement>) => setSearch(event.target.value)}
          helperText="Search across name, industry, owner, region, summary, and tags."
        />
        <Select
          label="Industry"
          searchable
          options={industryOptions.map((option) => ({ value: option, label: option }))}
          value={industry}
          onValueChange={(value: string | null) => setIndustry(value ?? 'All industries')}
        />
        <Select
          label="Date range"
          searchable={false}
          options={dateOptions}
          value={dateRange}
          onValueChange={(value: string | null) => setDateRange(value ?? 'all')}
        />
        <Select
          label="Tag"
          searchable
          options={tagOptions.map((option) => ({ value: option, label: option }))}
          value={tag}
          onValueChange={(value: string | null) => setTag(value ?? 'All tags')}
        />
      </section>

      <section className={styles.toolbar} aria-label="Active filters and actions">
        <div className={styles.activeFilters}>
          {search ? <Tag tone="primary">Search: {search}</Tag> : null}
          {industry !== 'All industries' ? <Tag tone="neutral">Industry: {industry}</Tag> : null}
          {dateRange !== 'all' ? <Tag tone="neutral">Date: {dateRange} days</Tag> : null}
          {tag !== 'All tags' ? <Tag tone="neutral">Tag: {tag}</Tag> : null}
        </div>
        <Button variant="ghost" onClick={clearFilters} disabled={activeFilterCount === 0}>
          Clear filters
        </Button>
      </section>

      <Table
        columns={7}
        aria-label="Company intelligence table"
        sortState={sortState}
        onSortChange={(nextSortState: { key: string; direction: 'asc' | 'desc' }) =>
          setSortState(nextSortState as { key: SortKey; direction: 'asc' | 'desc' })
        }
      >
        <Table.Header>
          <Table.Row>
            <Table.HeaderCell sortKey="name" sortable>
              Company
            </Table.HeaderCell>
            <Table.HeaderCell sortKey="industry" sortable>
              Industry
            </Table.HeaderCell>
            <Table.HeaderCell sortKey="employees" sortable align="right">
              Employees
            </Table.HeaderCell>
            <Table.HeaderCell sortKey="revenue" sortable align="right">
              Revenue
            </Table.HeaderCell>
            <Table.HeaderCell sortKey="score" sortable align="right">
              Score
            </Table.HeaderCell>
            <Table.HeaderCell sortKey="lastUpdated" sortable>
              Updated
            </Table.HeaderCell>
            <Table.HeaderCell align="center">Status</Table.HeaderCell>
          </Table.Row>
        </Table.Header>
        <Table.Body
          loading={loading}
          emptyState={
            <div className={styles.emptyState}>
              <h2>No companies match these filters</h2>
              <p>Try broadening the search or clearing the active filters.</p>
              <Button variant="secondary" onClick={clearFilters}>
                Reset filters
              </Button>
            </div>
          }
          loadingLabel="Loading companies"
        >
          {filteredCompanies.map((company) => (
            <Table.Row key={company.id} interactive onClick={() => setSelectedCompanyId(company.id)}>
              <Table.Cell>
                <div className={styles.companyCell}>
                  <strong>{company.name}</strong>
                  <span>{company.region}</span>
                </div>
              </Table.Cell>
              <Table.Cell>{company.industry}</Table.Cell>
              <Table.Cell align="right">{company.employees.toLocaleString()}</Table.Cell>
              <Table.Cell align="right">{formatCurrency(company.revenue)}</Table.Cell>
              <Table.Cell align="right">{company.score}</Table.Cell>
              <Table.Cell>{formatDate(company.lastUpdated)}</Table.Cell>
              <Table.Cell align="center">
                <Badge tone={getStatusTone(company.status)}>{company.status}</Badge>
              </Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table>

      <Modal
        open={Boolean(selectedCompany)}
        title={selectedCompany?.name ?? ''}
        description={selectedCompany ? `${selectedCompany.industry} · ${selectedCompany.region}` : undefined}
        size="lg"
        onClose={() => setSelectedCompanyId(null)}
        footer={
          <Button variant="secondary" onClick={() => setSelectedCompanyId(null)}>
            Close panel
          </Button>
        }
      >
        {selectedCompany ? (
          <div className={styles.modalContent}>
            <div className={styles.summaryGrid}>
              <article>
                <span>Owner</span>
                <strong>{selectedCompany.owner}</strong>
              </article>
              <article>
                <span>Stage</span>
                <strong>{selectedCompany.stage}</strong>
              </article>
              <article>
                <span>Employees</span>
                <strong>{selectedCompany.employees.toLocaleString()}</strong>
              </article>
              <article>
                <span>Revenue</span>
                <strong>{formatCurrency(selectedCompany.revenue)}</strong>
              </article>
              <article>
                <span>Score</span>
                <strong>{selectedCompany.score}</strong>
              </article>
              <article>
                <span>Updated</span>
                <strong>{formatDate(selectedCompany.lastUpdated)}</strong>
              </article>
            </div>
            <div className={styles.detailRow}>
              <div>
                <h3>Status</h3>
                <Badge tone={getStatusTone(selectedCompany.status)}>{selectedCompany.status}</Badge>
              </div>
              <div>
                <h3>Tags</h3>
                <div className={styles.tagCloud}>
                  {selectedCompany.tags.map((companyTag) => (
                    <Tag key={companyTag} tone="primary">
                      {companyTag}
                    </Tag>
                  ))}
                </div>
              </div>
            </div>
            <p className={styles.summary}>{selectedCompany.summary}</p>
          </div>
        ) : null}
      </Modal>
    </div>
  )
}