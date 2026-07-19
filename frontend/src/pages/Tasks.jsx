import PageHeader from '../components/ui/PageHeader'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'

export default function Tasks() {
  return (
    <div className="max-w-4xl mx-auto">
      <PageHeader
        title="Tasks"
        description="Manage and prioritize your work"
        actions={<Button size="sm">+ New task</Button>}
      />
      <Card>
        <p className="text-sm text-neutral-400 text-center py-12">
          Task management coming soon.
        </p>
      </Card>
    </div>
  )
}
