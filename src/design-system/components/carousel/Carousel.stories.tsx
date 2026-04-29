import type { CSSProperties } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn, userEvent } from 'storybook/test'
import { Carousel, type CarouselItem } from './Carousel'

type TeamMember = {
  name: string
  role: string
  accent: string
  background: string
}

const cardGridStyle: CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
  gap: 'clamp(1rem, 2.5vw, 2.25rem)',
  alignItems: 'start',
}

const cardStyle: CSSProperties = {
  position: 'relative',
  display: 'grid',
  gap: '0',
}

const frameStyle: CSSProperties = {
  position: 'relative',
  minHeight: '31rem',
  borderRadius: '1.15rem',
  overflow: 'hidden',
  background: '#edf1f8',
  boxShadow: '0 20px 44px rgba(11, 25, 61, 0.12)',
}

const placeholderStyle: CSSProperties = {
  display: 'block',
  width: '100%',
  height: '100%',
}

const placeholderAccentStyle: CSSProperties = {
  position: 'absolute',
  right: 0,
  bottom: 0,
  width: '45%',
  height: '30%',
}

const placeholderGlowStyle: CSSProperties = {
  position: 'absolute',
  inset: '1.2rem',
  borderRadius: '0.95rem',
  opacity: 0.72,
  backgroundBlendMode: 'screen',
}

const footerStyle: CSSProperties = {
  position: 'relative',
  zIndex: 1,
  margin: '-1.4rem 1.1rem 0',
  padding: '1rem 1.25rem 1.1rem',
  borderRadius: '0.85rem',
  background: '#ffffff',
  boxShadow: '0 14px 30px rgba(11, 25, 61, 0.12)',
  textAlign: 'center',
}

const nameStyle: CSSProperties = {
  margin: 0,
  color: 'var(--ds-color-text-primary)',
  fontSize: '1.05rem',
  fontWeight: 700,
}

const roleStyle: CSSProperties = {
  margin: '0.35rem 0 0',
  color: 'var(--ds-color-text-secondary)',
  fontSize: '0.94rem',
  lineHeight: 1.45,
}

const slideShellStyle: CSSProperties = {
  display: 'grid',
  gap: '2rem',
}

const sectionStyle: CSSProperties = {
  display: 'grid',
  gap: '2.5rem',
  justifyItems: 'center',
  padding: '0.5rem 0 0',
}

const ctaStyle: CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  minHeight: '2.85rem',
  padding: '0 1.35rem',
  border: 0,
  borderRadius: '0.55rem',
  background: '#f49a1e',
  boxShadow: '0 8px 18px rgba(244, 154, 30, 0.26)',
  color: '#ffffff',
  fontSize: '0.98rem',
  fontWeight: 700,
  cursor: 'pointer',
}

const teamPages: Array<{ key: string; label: string; members: TeamMember[] }> = [
  {
    key: 'team-page-1',
    label: 'Team page 1',
    members: [
      {
        name: 'Bernice Ebata',
        role: 'Data Manager',
        background: 'linear-gradient(180deg, #c7d8f0 0%, #eef4fb 52%, #0a2f63 100%)',
        accent: 'linear-gradient(135deg, transparent 0 44%, #f49a1e 44% 67%, #e0181d 67% 84%, #0a2f63 84% 100%)',
      },
      {
        name: 'Beth Adams',
        role: 'Chief Operating Officer',
        background: 'linear-gradient(180deg, #f8efe8 0%, #fff8f1 52%, #0a2f63 100%)',
        accent: 'linear-gradient(135deg, transparent 0 44%, #f49a1e 44% 67%, #e0181d 67% 84%, #0a2f63 84% 100%)',
      },
      {
        name: 'Byambaa Chimed',
        role: 'Data Focused Technical Lead',
        background: 'linear-gradient(180deg, #e4ebf6 0%, #f8fafc 52%, #0a2f63 100%)',
        accent: 'linear-gradient(135deg, transparent 0 44%, #f49a1e 44% 67%, #e0181d 67% 84%, #0a2f63 84% 100%)',
      },
    ],
  },
  {
    key: 'team-page-2',
    label: 'Team page 2',
    members: [
      {
        name: 'Tristan La Rusic',
        role: 'Senior Software Developer',
        background: 'linear-gradient(180deg, #f0ece7 0%, #f9fbfd 52%, #0a2f63 100%)',
        accent: 'linear-gradient(135deg, transparent 0 44%, #f49a1e 44% 67%, #e0181d 67% 84%, #0a2f63 84% 100%)',
      },
      {
        name: 'Abhilash Kurup',
        role: 'Technical Team Lead',
        background: 'linear-gradient(180deg, #dfe4ec 0%, #f6f8fb 52%, #0a2f63 100%)',
        accent: 'linear-gradient(135deg, transparent 0 44%, #f49a1e 44% 67%, #e0181d 67% 84%, #0a2f63 84% 100%)',
      },
      {
        name: 'Alec De La Durantaye',
        role: 'Product Marketing Manager',
        background: 'linear-gradient(180deg, #e8eff7 0%, #fbfcfe 52%, #0a2f63 100%)',
        accent: 'linear-gradient(135deg, transparent 0 44%, #f49a1e 44% 67%, #e0181d 67% 84%, #0a2f63 84% 100%)',
      },
    ],
  },
]

function TeamCard({ member }: { member: TeamMember }) {
  return (
    <article style={cardStyle}>
      <div style={frameStyle}>
        <div style={{ ...placeholderStyle, background: member.background }} aria-hidden="true" />
        <div style={{ ...placeholderGlowStyle, background: member.background }} aria-hidden="true" />
        <div style={{ ...placeholderAccentStyle, background: member.accent }} aria-hidden="true" />
      </div>
      <div style={footerStyle}>
        <h3 style={nameStyle}>{member.name}</h3>
        <p style={roleStyle}>{member.role}</p>
      </div>
    </article>
  )
}

function TeamCarouselSlide({ members }: { members: TeamMember[] }) {
  return (
    <section style={slideShellStyle} aria-label="Team spotlight slide">
      <div style={cardGridStyle}>
        {members.map((member) => (
          <TeamCard key={member.name} member={member} />
        ))}
      </div>
    </section>
  )
}

const teamSlides: CarouselItem[] = teamPages.map((page) => ({
  key: page.key,
  label: page.label,
  content: <TeamCarouselSlide members={page.members} />,
}))

const meta: Meta<typeof Carousel> = {
  title: 'Design System/Carousel',
  component: Carousel,
  tags: ['autodocs'],
  args: {
    items: teamSlides,
    ariaLabel: 'Team carousel',
    onValueChange: fn(),
  },
}

export default meta

type Story = StoryObj<typeof Carousel>

function CarouselStory({ onValueChange }: { onValueChange: (value: number) => void }) {
  const handleViewTeam = fn()

  return (
    <section style={sectionStyle} aria-label="Team showcase">
      <Carousel
        items={teamSlides}
        ariaLabel="Team carousel"
        onValueChange={onValueChange}
        showIndicators={false}
        showStatus={false}
      />
      <button type="button" onClick={handleViewTeam} style={ctaStyle}>
        View Team Page
      </button>
    </section>
  )
}

export const Teams: Story = {
  render: (args) => <CarouselStory onValueChange={args.onValueChange ?? fn()} />,
  play: async ({ canvasElement }) => {
    const previousButton = canvasElement.querySelector('[aria-label="Previous slide"]') as HTMLButtonElement | null
    const nextButton = canvasElement.querySelector('[aria-label="Next slide"]') as HTMLButtonElement | null
    const ctaButton = canvasElement.querySelector('button[type="button"]:not([aria-label])') as HTMLButtonElement | null

    if (nextButton) {
      await userEvent.click(nextButton)
    }

    if (previousButton) {
      await userEvent.click(previousButton)
    }

    if (ctaButton) {
      await userEvent.click(ctaButton)
    }
  },
}

export const SingleSlide: Story = {
  render: () => (
    <Carousel
      items={[teamSlides[0]]}
      ariaLabel="Single team slide"
      showIndicators={false}
      showStatus={false}
      loop={false}
    />
  ),
}

export const NonLooping: Story = {
  render: () => (
    <Carousel
      items={teamSlides}
      ariaLabel="Non looping team carousel"
      loop={false}
      showStatus={false}
    />
  ),
  play: async ({ canvasElement }) => {
    const nextButton = canvasElement.querySelector('[aria-label="Next slide"]') as HTMLButtonElement | null
    const previousButton = canvasElement.querySelector('[aria-label="Previous slide"]') as HTMLButtonElement | null

    if (nextButton) {
      await userEvent.click(nextButton)
      await userEvent.click(nextButton)
      await userEvent.click(nextButton)
    }

    if (previousButton) {
      await userEvent.click(previousButton)
    }
  },
}