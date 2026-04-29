import { useEffect, useMemo, useState, type ChangeEvent } from 'react'
import { Badge, Button, Input, Modal, Select, Table, Tag, useTheme } from '@design-system'
import { briefs } from './data/briefs'
import type { ResearchBrief } from './types'
import styles from './CompanyDashboard.module.scss'

type SortKey = 'title' | 'industry' | 'sources' | 'experts' | 'signal' | 'lastUpdated'

const industryOptions = ['All industries', ...new Set(briefs.map((brief) => brief.industry))]
const tagOptions = ['All tags', ...new Set(briefs.flatMap((brief) => brief.tags))]
const dateOptions = [
  { value: 'all', label: 'Any time' },
  { value: '30', label: 'Updated in last 30 days' },
  { value: '60', label: 'Updated in last 60 days' },
  { value: '90', label: 'Updated in last 90 days' },
]

function formatDate(value: string) {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(value))
}

function matchesDateFilter(brief: ResearchBrief, days: string) {
  if (days === 'all') {
    return true
  }

  const threshold = new Date()
  threshold.setDate(threshold.getDate() - Number(days))
  return new Date(brief.lastUpdated) >= threshold
}

function getStatusTone(status: ResearchBrief['status']) {
  if (status === 'Published' || status === 'Trending') {
    return 'success' as const
  }

  if (status === 'In Review') {
    return 'warning' as const
  }

  return 'neutral' as const
}

export function CompanyDashboard() {
  const { theme, toggleTheme } = useTheme()
  const [search, setSearch] = useState('')
  const [industry, setIndustry] = useState('All industries')
  const [dateRange, setDateRange] = useState('all')
  const [tag, setTag] = useState('All tags')
  const [selectedBriefId, setSelectedBriefId] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [sortState, setSortState] = useState<{ key: SortKey; direction: 'asc' | 'desc' }>({
    key: 'signal',
    direction: 'desc',
  })

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 650)
    return () => window.clearTimeout(timer)
  }, [])

  const filteredBriefs = useMemo(() => {
    const query = search.trim().toLowerCase()

    const filtered = briefs.filter((brief) => {
      const searchMatch =
        query.length === 0 ||
        [brief.title, brief.industry, brief.audience, brief.owner, brief.summary, ...brief.tags]
          .join(' ')
          .toLowerCase()
          .includes(query)
      const industryMatch = industry === 'All industries' || brief.industry === industry
      const tagMatch = tag === 'All tags' || brief.tags.includes(tag)
      const dateMatch = matchesDateFilter(brief, dateRange)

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

  const selectedBrief = filteredBriefs.find((brief) => brief.id === selectedBriefId) ?? null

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
            Search, filter, and inspect live research briefs across industries, dates, and topic tags. The demo is
            styled to feel closer to Lumerate’s brand: editorial, direct, and focused on collaborative research
            workflows.
          </p>
        </div>
        <div className={styles.heroActions}>
          <Button variant="secondary" onClick={toggleTheme} aria-label="Toggle color theme">
            {theme === 'light' ? 'Dark mode' : 'Light mode'}
          </Button>
          <div className={styles.metricCard}>
            <span className={styles.metricLabel}>Research coverage</span>
            <strong className={styles.metricValue}>{briefs.length} briefs</strong>
            <span className={styles.metricHint}>{activeFilterCount} live filters in view</span>
          </div>
        </div>
      </header>

      <section className={styles.filters} aria-label="Brief filters">
        <Input
          label="Search"
          placeholder="Search briefs, owners, tags, audiences"
          value={search}
          onChange={(event: ChangeEvent<HTMLInputElement>) => setSearch(event.target.value)}
          helperText="Search across title, industry, owner, audience, summary, and tags."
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
        aria-label="Research brief intelligence table"
        sortState={sortState}
        onSortChange={(nextSortState: { key: string; direction: 'asc' | 'desc' }) =>
          setSortState(nextSortState as { key: SortKey; direction: 'asc' | 'desc' })
        }
      >
        <Table.Header>
          <Table.Row>
            <Table.HeaderCell sortKey="title" sortable>
              Brief
            </Table.HeaderCell>
            <Table.HeaderCell sortKey="industry" sortable>
              Industry
            </Table.HeaderCell>
            <Table.HeaderCell sortKey="sources" sortable align="right">
              Sources
            </Table.HeaderCell>
            <Table.HeaderCell sortKey="experts" sortable align="right">
              Experts
            </Table.HeaderCell>
            <Table.HeaderCell sortKey="signal" sortable align="right">
              Signal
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
              <h2>No briefs match these filters</h2>
              <p>Try broadening the search or clearing the active filters.</p>
              <Button variant="secondary" onClick={clearFilters}>
                Reset filters
              </Button>
            </div>
          }
          loadingLabel="Loading briefs"
        >
          {filteredBriefs.map((brief) => (
            <Table.Row key={brief.id} interactive onClick={() => setSelectedBriefId(brief.id)}>
              <Table.Cell>
                <div className={styles.briefCell}>
                  <strong>{brief.title}</strong>
                  <span>{brief.audience}</span>
                </div>
              </Table.Cell>
              <Table.Cell>{brief.industry}</Table.Cell>
              <Table.Cell align="right">{brief.sources.toLocaleString()}</Table.Cell>
              <Table.Cell align="right">{brief.experts.toLocaleString()}</Table.Cell>
              <Table.Cell align="right">{brief.signal}</Table.Cell>
              <Table.Cell>{formatDate(brief.lastUpdated)}</Table.Cell>
              <Table.Cell align="center">
                <Badge tone={getStatusTone(brief.status)}>{brief.status}</Badge>
              </Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table>

      <Modal
        open={Boolean(selectedBrief)}
        title={selectedBrief?.title ?? ''}
        description={selectedBrief ? `${selectedBrief.industry} · ${selectedBrief.audience}` : undefined}
        size="lg"
        onClose={() => setSelectedBriefId(null)}
        footer={
          <Button variant="secondary" onClick={() => setSelectedBriefId(null)}>
            Close panel
          </Button>
        }
      >
        {selectedBrief ? (
          <div className={styles.modalContent}>
            <div className={styles.summaryGrid}>
              <article>
                <span>Owner</span>
                <strong>{selectedBrief.owner}</strong>
              </article>
              <article>
                <span>Sources</span>
                <strong>{selectedBrief.sources}</strong>
              </article>
              <article>
                <span>Experts</span>
                <strong>{selectedBrief.experts}</strong>
              </article>
              <article>
                <span>Signal</span>
                <strong>{selectedBrief.signal}</strong>
              </article>
              <article>
                <span>Status</span>
                <strong>{selectedBrief.status}</strong>
              </article>
              <article>
                <span>Updated</span>
                <strong>{formatDate(selectedBrief.lastUpdated)}</strong>
              </article>
            </div>
            <div className={styles.detailRow}>
              <div>
                <h3>Status</h3>
                <Badge tone={getStatusTone(selectedBrief.status)}>{selectedBrief.status}</Badge>
              </div>
              <div>
                <h3>Tags</h3>
                <div className={styles.tagCloud}>
                  {selectedBrief.tags.map((briefTag) => (
                    <Tag key={briefTag} tone="primary">
                      {briefTag}
                    </Tag>
                  ))}
                </div>
              </div>
            </div>
            <p className={styles.summary}>{selectedBrief.summary}</p>
          </div>
        ) : null}
      </Modal>
    </div>
  )
}