import PageHeader from '../components/ui/PageHeader'
import Card from '../components/ui/Card'

export default function Analytics() {
  return (
    <div className="max-w-4xl mx-auto">
      <PageHeader
        title="Analytics"
        description="Insights into your productivity trends"
      />
      <Card>
        <p className="text-sm text-neutral-400 text-center py-12">
          Analytics coming soon.
        </p>
      </Card>
    </div>
  )
}
