import { useState } from 'react'
import { ArrowRight, ArrowUpRight, ArrowUp, Grid2X2, List } from 'lucide-react'
import {
  Avatar,
  Button,
  Checkbox,
  Input,
  Modal,
  ModalBody,
  ModalFooter,
  Slider,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  useToast,
} from '../index'
import { componentCatalog } from './catalog'
import { Specimen } from './Specimen'
import { MoreSpecimens } from './MoreSpecimens'

function SampleDialog() {
  const [open, setOpen] = useState(false)
  const { toast } = useToast()
  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>
        Open dialog
      </Button>
      <Modal open={open} title="Confirm changes" onClose={() => setOpen(false)}>
        <ModalBody>Apply the new layout to your workspace?</ModalBody>
        <ModalFooter>
          <Button variant="ghost" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button
            intent="primary"
            onClick={() => {
              setOpen(false)
              toast({ title: 'Changes confirmed', status: 'success' })
            }}
          >
            Confirm
          </Button>
        </ModalFooter>
      </Modal>
    </>
  )
}

export function ComponentSheet() {
  const [expanded, setExpanded] = useState(false)
  const { toast } = useToast()
  return (
    <section id="components" className="sheet" aria-label="Components">
      <div className="sheet-title">
        <h2>
          Components<sup>{componentCatalog.length}</sup>
        </h2>
        <button aria-expanded={expanded} aria-controls="samples" onClick={() => setExpanded(!expanded)}>
          {expanded ? (
            <>
              Show less <ArrowUp aria-hidden />
            </>
          ) : (
            <>
              View all <ArrowUpRight aria-hidden />
            </>
          )}
        </button>
      </div>
      <div className="samples" id="samples">
        <Specimen name="Button">
          <Button
            color="blue"
            size="lg"
            onClick={() => toast({ title: 'Button pressed', status: 'success' })}
          >
            Button <ArrowRight aria-hidden />
          </Button>
        </Specimen>
        <Specimen name="Switch">
          <Switch
            className="sample-switch"
            defaultChecked
            size="lg"
            color="red"
            aria-label="Enable notifications"
          />
        </Specimen>
        <Specimen name="Slider">
          <Slider defaultValue={72} color="yellow" aria-label="Brightness" />
        </Specimen>
        <Specimen name="Avatar">
          <div className="avatar-group">
            {(['red', 'blue', 'yellow'] as const).map((color) => (
              <Avatar
                key={color}
                name={color}
                shape="circle"
                color={color}
                style={{ width: 'var(--avatar-size)', height: 'auto' }}
              />
            ))}
          </div>
        </Specimen>
        <Specimen name="Input">
          <Input placeholder="Name" aria-label="Name" />
        </Specimen>
        <Specimen name="Checkbox">
          <Checkbox className="sample-checkbox" label="Checkbox" defaultChecked color="blue" />
        </Specimen>
        <Specimen name="Tabs">
          <Tabs defaultValue="grid" className="layout-tabs">
            <TabsList aria-label="Layout">
              <TabsTrigger value="grid">Grid</TabsTrigger>
              <TabsTrigger value="list">List</TabsTrigger>
            </TabsList>
            <TabsContent value="grid" keepMounted>
              <Grid2X2 aria-hidden />
            </TabsContent>
            <TabsContent value="list" keepMounted>
              <List aria-hidden />
            </TabsContent>
          </Tabs>
        </Specimen>
        <Specimen name="Modal">
          <SampleDialog />
        </Specimen>
        {expanded && <MoreSpecimens />}
      </div>
    </section>
  )
}
