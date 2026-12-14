import { useEffect, useRef, useState } from 'react'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Alert,
  Badge,
  BauhausMascot,
  Breadcrumb,
  BreadcrumbItem,
  Button,
  Card,
  CardBody,
  CardDescription,
  CardTitle,
  Divider,
  Drawer,
  FormField,
  GeometricPattern,
  Input,
  Navbar,
  NavbarContent,
  NavbarLink,
  Pagination,
  Progress,
  Radio,
  RadioGroup,
  Select,
  Shape,
  ShapeLogo,
  Spinner,
  Tag,
  Textarea,
  Tooltip,
  useToast,
} from '../index'
import { Specimen } from './Specimen'

function TagSample() {
  const [tagged, setTagged] = useState(true)
  const container = useRef<HTMLDivElement>(null)
  const restoreFocus = useRef(false)

  function toggle() {
    restoreFocus.current = true
    setTagged(!tagged)
  }

  useEffect(() => {
    if (restoreFocus.current) container.current?.querySelector('button')?.focus()
  }, [tagged])

  return (
    <div ref={container}>
      {tagged ? (
        <Tag dot color="blue" removeLabel="Remove print tag" onRemove={toggle}>
          Print
        </Tag>
      ) : (
        <Button variant="outline" onClick={toggle}>
          Add tag
        </Button>
      )}
    </div>
  )
}

function PatternDrawer() {
  const [open, setOpen] = useState(false)
  const [columns, setColumns] = useState(4)
  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>
        Open drawer
      </Button>
      <Drawer open={open} title="Pattern study" onClose={() => setOpen(false)}>
        <FormField label="Columns">
          <Select value={columns} onChange={(event) => setColumns(Number(event.target.value))}>
            {[3, 4, 5, 6].map((count) => (
              <option key={count}>{count}</option>
            ))}
          </Select>
        </FormField>
        <GeometricPattern
          rows={2}
          cols={columns}
          className="bui-mt-5"
          role="img"
          aria-hidden={false}
          aria-label={`2 rows of ${columns} geometric tiles`}
        />
      </Drawer>
    </>
  )
}

export function MoreSpecimens() {
  const [page, setPage] = useState(1)
  const { toast } = useToast()

  return (
    <>
      <Specimen name="Shape">
        <Shape kind="ring" color="red" size={80} />
      </Specimen>
      <Specimen name="ShapeLogo">
        <ShapeLogo size={36} />
      </Specimen>
      <Specimen name="GeometricPattern">
        <GeometricPattern rows={2} cols={5} seed={12} className="bui-max-w-56" />
      </Specimen>
      <Specimen name="BauhausMascot">
        <BauhausMascot variant="portrait" expression="happy" width={100} label="Bau smiling" />
      </Specimen>

      <Specimen name="Card">
        <Card accent="red" shadow={false}>
          <CardBody className="bui-px-5 bui-py-3">
            <CardTitle>Print studio</CardTitle>
            <CardDescription>Dessau</CardDescription>
          </CardBody>
        </Card>
      </Specimen>
      <Specimen name="FormField">
        <FormField label="Print title" className="bui-w-full bui-max-w-56">
          <Input placeholder="Study in red" />
        </FormField>
      </Specimen>
      <Specimen name="Textarea">
        <Textarea aria-label="Print notes" placeholder="Print notes" rows={2} className="bui-max-w-56" />
      </Specimen>
      <Specimen name="Select">
        <Select aria-label="Printing technique">
          <option>Screen print</option>
          <option>Woodcut</option>
          <option>Lithograph</option>
        </Select>
      </Specimen>

      <Specimen name="Radio">
        <RadioGroup aria-label="Paper finish" orientation="horizontal" defaultValue="matte">
          <Radio value="matte" label="Matte" color="blue" />
          <Radio value="gloss" label="Gloss" color="blue" />
        </RadioGroup>
      </Specimen>
      <Specimen name="Badge">
        <Badge color="yellow" size="lg">
          Limited edition
        </Badge>
      </Specimen>
      <Specimen name="Tag">
        <TagSample />
      </Specimen>
      <Specimen name="Alert">
        <Alert status="warning" role="status">
          Ink running low
        </Alert>
      </Specimen>

      <Specimen name="Progress">
        <Progress
          aria-label="Print progress"
          value={65}
          color="blue"
          showLabel
          className="bui-w-full bui-max-w-56"
        />
      </Specimen>
      <Specimen name="Spinner">
        <Spinner label="Spinner example" size={52} />
      </Specimen>
      <Specimen name="Divider">
        <Divider label="Edition 01" className="bui-w-full bui-max-w-56" />
      </Specimen>
      <Specimen name="Tooltip">
        <Tooltip content="Explore poses and expressions">
          <a className="bui-reset bui-text-bblue-ink bui-underline bui-underline-offset-4" href="./bau/">
            Meet Bau
          </a>
        </Tooltip>
      </Specimen>

      <Specimen name="Accordion">
        <Accordion className="bui-w-full bui-max-w-56">
          <AccordionItem value="size">
            <AccordionTrigger>Paper size</AccordionTrigger>
            <AccordionContent>A4 · 210 × 297 mm</AccordionContent>
          </AccordionItem>
        </Accordion>
      </Specimen>
      <Specimen name="Navbar">
        <Navbar aria-label="Example navigation" className="bui-max-w-56 bui-px-2">
          <NavbarContent justify="center">
            <NavbarLink href="#top" active>
              Home
            </NavbarLink>
            <NavbarLink href="./bau/">Bau</NavbarLink>
            <NavbarLink href="./storybook/">Docs</NavbarLink>
          </NavbarContent>
        </Navbar>
      </Specimen>
      <Specimen name="Pagination">
        <Pagination page={page} onPageChange={setPage} count={2} color="blue" />
      </Specimen>
      <Specimen name="Breadcrumb">
        <Breadcrumb>
          <BreadcrumbItem href="#top">Home</BreadcrumbItem>
          <BreadcrumbItem current>Components</BreadcrumbItem>
        </Breadcrumb>
      </Specimen>

      <Specimen name="Drawer">
        <PatternDrawer />
      </Specimen>
      <Specimen name="Toast">
        <Button color="blue" onClick={() => toast({ title: 'Hello from Bau!' })}>
          Show toast
        </Button>
      </Specimen>
    </>
  )
}
