import { Badge } from '../design-system'
import {
  DetailItem,
  PageHeader,
  ResourcePageShell,
  ResourceStatusBadge,
} from '../components'
import { useEditBuffer } from '../hooks/useEditBuffer'
import { getModuleCompletion } from '../utils/moduleHelpers'
import type { Resource } from '../types/resource'
import { capitalize, formatBudget } from '../utils/resourceHelpers'
import { CATEGORY_OPTIONS, PRIORITY_OPTIONS } from '../constants/formOptions'
import {
  DetailList,
  MetaCard,
  MetaText,
  SectionGrid,
  SectionTitle,
  SectionTitleRow,
  SummaryCard,
  SummaryHeader,
} from './ResourceDetailsPage.styles'

export function ResourceDetailsPage() {
  return (
    <ResourcePageShell notFoundTitle="Resource not found">
      {({ resource }) => <ResourceDetailsContent resource={resource} />}
    </ResourcePageShell>
  )
}

function ResourceDetailsContent({ resource }: { resource: Resource }) {
  const { getEffectiveResource, hasChanges } = useEditBuffer()
  const effectiveResource = getEffectiveResource(resource)
  const { basicInfoComplete, projectDetailsComplete } = getModuleCompletion(effectiveResource)

  const priorityLabel =
    PRIORITY_OPTIONS.find((option) => option.value === effectiveResource.basicInfo.priority)
      ?.label ?? capitalize(effectiveResource.basicInfo.priority)

  const categoryLabel =
    CATEGORY_OPTIONS.find(
      (option) => option.value === effectiveResource.projectDetails.category,
    )?.label ?? capitalize(effectiveResource.projectDetails.category)

  return (
    <div>
      <PageHeader
        title="Resource details"
        subtitle={effectiveResource.name}
        backTo={`/resources/${resource.resourceId}`}
        backLabel="Back to overview"
      />

      <SummaryHeader>
        <ResourceStatusBadge status={resource.status} />
        <MetaText>ID: {resource.resourceId}</MetaText>
        <MetaText>Created: {new Date(resource.createdAt).toLocaleDateString()}</MetaText>
        <MetaText>Updated: {new Date(resource.updatedAt).toLocaleDateString()}</MetaText>
        {hasChanges ? <Badge variant="info">Unsaved local changes</Badge> : null}
      </SummaryHeader>

      <SectionGrid>
        <SummaryCard variant="outline">
          <SectionTitleRow>
            <SectionTitle>Basic Info</SectionTitle>
            <Badge variant={basicInfoComplete ? 'success' : 'neutral'}>
              {basicInfoComplete ? 'Complete' : 'Incomplete'}
            </Badge>
          </SectionTitleRow>
          <DetailList>
            <DetailItem label="Resource name" value={effectiveResource.basicInfo.resourceName} />
            <DetailItem label="Owner" value={effectiveResource.basicInfo.owner} />
            <DetailItem label="Email" value={effectiveResource.basicInfo.email} />
            <DetailItem
              label="Description"
              value={effectiveResource.basicInfo.description}
              fullWidth
            />
            <DetailItem label="Priority" value={priorityLabel || '—'} />
          </DetailList>
        </SummaryCard>

        <SummaryCard variant="outline">
          <SectionTitleRow>
            <SectionTitle>Project Details</SectionTitle>
            <Badge variant={projectDetailsComplete ? 'success' : 'neutral'}>
              {projectDetailsComplete ? 'Complete' : 'Incomplete'}
            </Badge>
          </SectionTitleRow>
          <DetailList>
            <DetailItem
              label="Project name"
              value={effectiveResource.projectDetails.projectName}
            />
            <DetailItem
              label="Budget"
              value={formatBudget(effectiveResource.projectDetails.budget)}
            />
            <DetailItem label="Category" value={categoryLabel || '—'} />
            <DetailItem
              label="Team members"
              value={
                effectiveResource.projectDetails.options.length > 0
                  ? effectiveResource.projectDetails.options.join(', ')
                  : '—'
              }
              fullWidth
            />
          </DetailList>
        </SummaryCard>
      </SectionGrid>

      <MetaCard variant="outline">
        <SectionTitle>Status</SectionTitle>
        <DetailList>
          <DetailItem label="Resource ID" value={String(resource.resourceId)} />
          <DetailItem label="Current status" value={capitalize(resource.status)} />
          <DetailItem
            label="Module progress"
            value={`Basic Info: ${basicInfoComplete ? 'complete' : 'incomplete'} · Project Details: ${projectDetailsComplete ? 'complete' : 'incomplete'}`}
            fullWidth
          />
        </DetailList>
      </MetaCard>
    </div>
  )
}
