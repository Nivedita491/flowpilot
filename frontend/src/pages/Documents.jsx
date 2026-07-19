import PageHeader from '../components/ui/PageHeader'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'

export default function Documents() {
  return (
    <div className="max-w-4xl mx-auto">
      <PageHeader
        title="Documents"
        description="Your files and meeting notes"
        actions={<Button size="sm">+ Upload</Button>}
      />
      <Card>
        <p className="text-sm text-neutral-400 text-center py-12">
          Document management coming soon.
        </p>
      </Card>
    </div>
  )
}
