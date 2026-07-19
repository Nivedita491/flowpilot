import PageHeader from '../components/ui/PageHeader'
import Card from '../components/ui/Card'

export default function Settings() {
  return (
    <div className="max-w-2xl mx-auto">
      <PageHeader
        title="Settings"
        description="Manage your account and preferences"
      />
      <Card>
        <p className="text-sm text-neutral-400 text-center py-12">
          Settings panel coming soon.
        </p>
      </Card>
    </div>
  )
}
