import PageHeader from '../components/ui/PageHeader'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'

export default function Calendar() {
  return (
    <div className="max-w-4xl mx-auto">
      <PageHeader
        title="Calendar"
        description="Schedule and manage your time"
        actions={<Button size="sm">+ New event</Button>}
      />
      <Card>
        <p className="text-sm text-neutral-400 text-center py-12">
          Calendar view coming soon.
        </p>
      </Card>
    </div>
  )
}
