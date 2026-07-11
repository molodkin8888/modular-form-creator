import { PageHeader, ResourcePageShell } from '../components'
import { BasicInfoForm } from '../features/resources/forms/BasicInfoForm'

export function BasicInfoPage() {
  return (
    <ResourcePageShell notFoundTitle="Basic Info">
      {(context) => (
        <>
          <PageHeader
            title="Basic Info"
            subtitle={context.resource.name}
            backTo={`/resources/${context.resource.resourceId}`}
            backLabel="Back to overview"
          />
          <BasicInfoForm {...context} />
        </>
      )}
    </ResourcePageShell>
  )
}
