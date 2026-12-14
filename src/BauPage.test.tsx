import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import BauPage from './BauPage'

describe('BauPage', () => {
  it('links to the installation instructions for Bau', () => {
    render(<BauPage />)
    expect(screen.getByRole('link', { name: 'Installation guide' })).toHaveAttribute(
      'href',
      '../storybook/?path=/docs/introduction--docs',
    )
  })
  it('documents one mascot identity across expressions and poses', () => {
    const { container } = render(<BauPage />)

    expect(screen.getByRole('heading', { name: 'BAU', level: 1 })).toBeInTheDocument()
    expect(screen.getByText('The Bauhaus dog')).toBeInTheDocument()
    const hero = container.querySelector('.bau-hero svg[data-bui-mascot]')
    expect(hero).toHaveAttribute('data-bui-mascot', 'sitting')
    expect(hero).toHaveAttribute('data-bui-expression', 'playful')
    expect(hero?.querySelector('[data-part="cursor"]')).toBeInTheDocument()
    expect(container.querySelector('.bau-api code')).toHaveTextContent(
      '<BauhausMascot pose="sitting" expression="playful" direction="left" scene />',
    )
    const portraits = [...container.querySelectorAll('.bau-expression-rail [data-bui-mascot="portrait"]')]
    expect(portraits).toHaveLength(6)
    expect(portraits.map((portrait) => portrait.getAttribute('data-bui-expression'))).toEqual([
      'curious',
      'focused',
      'happy',
      'playful',
      'proud',
      'calm',
    ])
    portraits.forEach((portrait) => {
      expect(portrait.querySelector('[data-part="head-unit"]')).toBeInTheDocument()
      expect(portrait.querySelector('[data-part="body-unit"]')).not.toBeInTheDocument()
    })
  })

  it('applies the chosen expression to the large drawing, pose and example code', async () => {
    const user = userEvent.setup()
    const { container } = render(<BauPage />)
    const face = screen.getByRole('button', { name: 'Calm' })
    await user.click(face)
    expect(face).toHaveAttribute('aria-pressed', 'true')
    const hero = container.querySelector('.bau-hero svg[data-bui-mascot]')
    expect(hero).toHaveAttribute('data-bui-expression', 'calm')
    await user.click(
      within(screen.getByRole('region', { name: 'Pose gallery' })).getByRole('button', { name: 'Running' }),
    )
    expect(container.querySelector('.bau-hero svg[data-bui-mascot]')).toHaveAttribute(
      'data-bui-mascot',
      'running',
    )
    expect(container.querySelector('.bau-pose-grid [aria-pressed="true"] svg')).toHaveAttribute(
      'data-bui-expression',
      'calm',
    )
    expect(container.querySelector('code')).toHaveTextContent(
      '<BauhausMascot pose="running" expression="calm" direction="left" scene />',
    )
  })

  it.each([0, 1])('updates the code and selected gallery pose from control set %s', async (controlSet) => {
    const user = userEvent.setup()
    const { container } = render(<BauPage />)

    await user.click(screen.getAllByRole('button', { name: /Running/ })[controlSet])
    const code = container.querySelector('.bau-api code')
    const gallery = screen.getByRole('region', { name: 'Pose gallery' })
    const running = within(gallery).getByRole('button', { name: /Running/ })
    expect(code).toHaveTextContent(
      '<BauhausMascot pose="running" expression="focused" direction="left" scene />',
    )
    expect(running).toHaveAttribute('aria-pressed', 'true')
    expect(running.querySelector('svg')).toHaveAttribute('data-bui-expression', 'focused')

    await user.click(screen.getAllByRole('button', { name: /Working/ })[controlSet])
    const working = within(gallery).getByRole('button', { name: /Working/ })
    expect(code).toHaveTextContent(
      '<BauhausMascot pose="working" expression="happy" direction="left" scene />',
    )
    expect(working).toHaveAttribute('aria-pressed', 'true')
    expect(working.querySelector('svg')).toHaveAttribute('data-bui-expression', 'happy')
    expect(running).toHaveAttribute('aria-pressed', 'false')
  })

  it('provides a real path back to the library', () => {
    render(<BauPage />)
    expect(screen.getByRole('link', { name: /Back to library/ })).toHaveAttribute('href', '../')
  })
})
