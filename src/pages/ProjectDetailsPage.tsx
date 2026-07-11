import { Link } from 'react-router-dom'
import { PageHeader, ResourcePageShell } from '../components'
import { ProjectDetailsForm } from '../features/resources/forms/ProjectDetailsForm'
import { WarningBanner } from '../features/resources/forms/formStyles'
import { isBasicInfoComplete } from '../utils/validation'

export function ProjectDetailsPage() {
  return (
    <ResourcePageShell notFoundTitle="Project Details">
      {(context) => {
        const { resource } = context
        const lockedForDraft =
          resource.status === 'draft' && !isBasicInfoComplete(resource.basicInfo)

        if (lockedForDraft) {
          return (
            <>
              <PageHeader
                title="Project Details"
                subtitle={resource.name}
                backTo={`/resources/${resource.resourceId}`}
                backLabel="Back to overview"
              />
              <WarningBanner>
                Project Details is locked until Basic Info is complete.{' '}
                <Link to={`/resources/${resource.resourceId}/basic-info`}>
                  Complete Basic Info
                </Link>
              </WarningBanner>
            </>
          )
        }

        return (
          <>
            <PageHeader
              title="Project Details"
              subtitle={resource.name}
              backTo={`/resources/${resource.resourceId}`}
              backLabel="Back to overview"
            />
            <ProjectDetailsForm {...context} />
          </>
        )
      }}
    </ResourcePageShell>
  )
}
