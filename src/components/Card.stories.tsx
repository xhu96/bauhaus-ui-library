import type { Meta, StoryObj } from '@storybook/react'
import { Card, CardHeader, CardTitle, CardDescription, CardBody, CardFooter } from './Card'
import { Button } from './Button'

const meta = {
  title: 'Core/Card',
  component: Card,
  tags: ['autodocs'],
  argTypes: {
    shadow: { control: 'boolean' },
    surface: { control: 'select', options: ['paper', 'white'] },
    accent: { control: 'select', options: ['red', 'blue', 'yellow', 'ink'] },
  },
  args: {
    shadow: false,
    surface: 'white',
  },
} satisfies Meta<typeof Card>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  render: (args) => (
    <Card {...args} className="bui-w-80">
      <CardHeader>
        <CardTitle>Bauhaus Card</CardTitle>
        <CardDescription>A composable surface with header, body and footer.</CardDescription>
      </CardHeader>
      <CardBody>
        <p className="bui-text-sm bui-text-ink-soft">
          Use a card to group related content. Turn on the shadow to lift it off the page.
        </p>
      </CardBody>
      <CardFooter>
        <Button size="sm" color="blue">
          Confirm
        </Button>
        <Button size="sm" variant="ghost">
          Cancel
        </Button>
      </CardFooter>
    </Card>
  ),
}

export const Accents: Story = {
  render: () => (
    <div className="bui-flex bui-flex-wrap bui-gap-5">
      {(['red', 'blue', 'yellow', 'ink'] as const).map((accent) => (
        <Card key={accent} accent={accent} className="bui-w-56">
          <CardBody>
            <CardTitle>{accent}</CardTitle>
            <CardDescription>Top accent bar in {accent}.</CardDescription>
          </CardBody>
        </Card>
      ))}
    </div>
  ),
}

export const Surfaces: Story = {
  render: () => (
    <div className="bui-flex bui-flex-wrap bui-gap-5">
      <Card surface="white" className="bui-w-56">
        <CardBody>
          <CardTitle>White</CardTitle>
          <CardDescription>White surface.</CardDescription>
        </CardBody>
      </Card>
      <Card surface="paper" className="bui-w-56">
        <CardBody>
          <CardTitle>Paper</CardTitle>
          <CardDescription>Paper surface.</CardDescription>
        </CardBody>
      </Card>
    </div>
  ),
}

export const NoShadow: Story = {
  render: () => (
    <Card shadow={false} className="bui-w-80">
      <CardBody>
        <CardTitle>Flat card</CardTitle>
        <CardDescription>Shadow disabled.</CardDescription>
      </CardBody>
    </Card>
  ),
}

/** Args-driven so the Controls panel drives shadow, surface and accent directly. */
export const Playground: Story = {
  args: {
    accent: 'blue',
    className: 'bui-w-80 bui-p-5',
    children: 'Adjust shadow, surface and accent from the Controls panel.',
  },
}

/** Exercises accent + paper surface + shadow together, all interacting on one card. */
export const AccentOnPaper: Story = {
  args: {
    accent: 'red',
    surface: 'paper',
    shadow: true,
  },
  render: (args) => (
    <Card {...args} className="bui-w-80">
      <CardHeader>
        <CardTitle>Accent on paper</CardTitle>
        <CardDescription>Red top bar over the paper surface, with the hard shadow.</CardDescription>
      </CardHeader>
      <CardBody>
        <p className="bui-text-sm bui-text-ink-soft">
          The inline-style accent bar, paper background and offset shadow all render together.
        </p>
      </CardBody>
      <CardFooter>
        <Button size="sm" color="red">
          Action
        </Button>
      </CardFooter>
    </Card>
  ),
}
