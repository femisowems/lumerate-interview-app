import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { fn, userEvent } from 'storybook/test'
import { Button } from '../button/Button'
import { Modal } from './Modal'

const meta: Meta<typeof Modal> = {
  title: 'Design System/Modal',
  component: Modal,
  tags: ['autodocs'],
  args: {
    onClose: fn(),
  },
}

export default meta

type Story = StoryObj<typeof Modal>

function ControlledModalStory({ onClose }: { onClose: () => void }) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Button onClick={() => setOpen(true)}>Open modal</Button>
      <Modal
        open={open}
        title="Company detail"
        description="Accessible portal-based dialog"
        onClose={() => {
          onClose()
          setOpen(false)
        }}
        footer={
          <Button variant="secondary" onClick={() => setOpen(false)}>
            Close
          </Button>
        }
      >
        <p>
          This modal traps focus, closes on escape, and renders outside the app root so it stays above the
          dashboard.
        </p>
      </Modal>
    </>
  )
}

function VideoModalStory({ onClose }: { onClose: () => void }) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Button onClick={() => setOpen(true)}>Open video modal</Button>
      <Modal
        open={open}
        title="Product walkthrough"
        description="A lightweight example of video playback inside the modal component."
        size="xl"
        onClose={() => {
          onClose()
          setOpen(false)
        }}
        footer={
          <Button variant="secondary" onClick={() => setOpen(false)}>
            Close
          </Button>
        }
      >
        <div style={{ display: 'grid', gap: '1rem' }}>
          <div
            style={{
              borderRadius: '0.875rem',
              overflow: 'hidden',
              border: '1px solid var(--ds-color-border-subtle)',
              background: 'var(--ds-color-surface-muted)',
            }}
          >
            <video
              controls
              playsInline
              preload="metadata"
              style={{ display: 'block', width: '100%', aspectRatio: '16 / 9', background: '#111111' }}
            >
              <source src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4" type="video/mp4" />
              Sorry, your browser does not support embedded video.
            </video>
          </div>
          <p style={{ margin: 0 }}>
            Use this pattern when the modal needs to focus attention on a walkthrough, demo, or announcement video.
          </p>
        </div>
      </Modal>
    </>
  )
}

export const Controlled: Story = {
  render: (args) => <ControlledModalStory onClose={args.onClose ?? fn()} />,
  play: async ({ canvasElement }) => {
    const button = canvasElement.querySelector('button')
    if (!button) {
      return
    }

    await userEvent.click(button)
    const closeButton = canvasElement.querySelector('[aria-label="Close dialog"]')
    if (closeButton) {
      await userEvent.click(closeButton)
    }
  },
}

export const Video: Story = {
  render: (args) => <VideoModalStory onClose={args.onClose ?? fn()} />,
  play: async ({ canvasElement }) => {
    const button = canvasElement.querySelector('button')
    if (!button) {
      return
    }

    await userEvent.click(button)
    const closeButton = canvasElement.querySelector('[aria-label="Close dialog"]')
    if (closeButton) {
      await userEvent.click(closeButton)
    }
  },
}

export const OverlayClose: Story = {
  render: () => <ControlledModalStory onClose={fn()} />,
  play: async ({ canvasElement }) => {
    const button = canvasElement.querySelector('button')
    if (!button) {
      return
    }

    await userEvent.click(button)
    const overlay = canvasElement.querySelector('[role="dialog"]')?.parentElement
    if (overlay) {
      await userEvent.click(overlay)
    }
  },
}

export const EscapeClose: Story = {
  render: () => <ControlledModalStory onClose={fn()} />,
  play: async ({ canvasElement }) => {
    const button = canvasElement.querySelector('button')
    if (!button) {
      return
    }

    await userEvent.click(button)
    await userEvent.keyboard('{Escape}')
  },
}