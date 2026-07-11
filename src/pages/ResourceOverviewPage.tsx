import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { provisionResource, replaceResource } from '../api/resources'
import { ApiError } from '../api/client'
import { Badge, Button } from '../design-system'
import {
  ErrorMessage,
  ModuleCard,
  PageHeader,
  ResourcePageShell,
  ResourceStatusBadge,
  SuccessMessage,
  type ResourcePageContext,
} from '../components'
import {
  getBasicInfoModuleCardProps,
  getModuleCompletion,
  getProjectDetailsModuleCardProps,
} from '../utils/moduleHelpers'
import { useEditBuffer } from '../hooks/useEditBuffer'
import { canProvision } from '../utils/resourceHelpers'
import { confirmDiscardBufferedChanges } from '../utils/confirmations'
import {
  ActionButtons,
  ActionDescription,
  ActionsCard,
  ActionsTitle,
  HintText,
  ModuleGrid,
  NoticeActions,
  NoticeCard,
  NoticeHeader,
  NoticeText,
  OverviewHeader,
  SecondaryActions,
} from './ResourceOverviewPage.styles'

function ResourceOverviewContent({ resource, setResource }: ResourcePageContext) {
  const navigate = useNavigate()
  const { hasChanges, getEffectiveResource, buildPayload, clearBuffer } = useEditBuffer()
  const [actionError, setActionError] = useState<string | null>(null)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)
  const [provisioning, setProvisioning] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const effectiveResource = getEffectiveResource(resource)
  const { basicInfoComplete, projectDetailsComplete } = getModuleCompletion(effectiveResource)
  const isDraft = resource.status === 'draft'
  const isCompleted = resource.status === 'completed'
  const projectDetailsLocked = isDraft && !basicInfoComplete
  const provisionAllowed = canProvision(effectiveResource)

  const handleProvision = async () => {
    setProvisioning(true)
    setActionError(null)
    setSuccessMessage(null)

    try {
      const updated = await provisionResource(resource.resourceId)
      setResource(updated)
      clearBuffer()
      setSuccessMessage('Resource provisioned successfully.')
    } catch (err) {
      setActionError(err instanceof ApiError ? err.message : 'Failed to provision resource')
    } finally {
      setProvisioning(false)
    }
  }

  const handleSubmitChanges = async () => {
    setSubmitting(true)
    setActionError(null)
    setSuccessMessage(null)

    try {
      const updated = await replaceResource(resource.resourceId, buildPayload(resource))
      setResource(updated)
      clearBuffer()
      setSuccessMessage('Buffered changes saved successfully.')
    } catch (err) {
      setActionError(err instanceof ApiError ? err.message : 'Failed to submit changes')
    } finally {
      setSubmitting(false)
    }
  }

  const handleDiscardChanges = () => {
    if (!confirmDiscardBufferedChanges()) {
      return
    }

    clearBuffer()
    setActionError(null)
    setSuccessMessage(null)
  }

  const basicInfoProps = getBasicInfoModuleCardProps(resource.resourceId)
  const projectDetailsProps = getProjectDetailsModuleCardProps(resource.resourceId)

  return (
    <div>
      <PageHeader
        title={effectiveResource.name}
        subtitle={`Resource #${resource.resourceId}`}
        backTo="/resources"
        backLabel="All resources"
        actions={
          <Button
            variant="secondary"
            size="small"
            onClick={() => navigate(`/resources/${resource.resourceId}/details`)}
          >
            View details
          </Button>
        }
      />

      <OverviewHeader>
        <ResourceStatusBadge status={resource.status} />
      </OverviewHeader>

      {successMessage ? <SuccessMessage message={successMessage} /> : null}

      {hasChanges ? (
        <NoticeCard variant="outline">
          <NoticeHeader>
            <Badge variant="info">Unsaved local changes</Badge>
            <NoticeText>
              You have buffered edits that are not yet saved to the server. Submit them to
              persist updates, or discard them to revert to the last saved state.
            </NoticeText>
          </NoticeHeader>
          <NoticeActions>
            <Button
              onClick={() => void handleSubmitChanges()}
              state={submitting ? 'disabled' : 'normal'}
            >
              {submitting ? 'Submitting...' : 'Submit changes'}
            </Button>
            <Button variant="ghost" onClick={handleDiscardChanges}>
              Discard
            </Button>
          </NoticeActions>
        </NoticeCard>
      ) : null}

      {actionError ? <ErrorMessage message={actionError} /> : null}

      <ModuleGrid>
        <ModuleCard {...basicInfoProps} complete={basicInfoComplete} />
        <ModuleCard
          {...projectDetailsProps}
          complete={projectDetailsComplete}
          locked={projectDetailsLocked}
          lockedReason="Complete Basic Info before editing Project Details."
        />
      </ModuleGrid>

      <ActionsCard variant="outline">
        <ActionsTitle>Actions</ActionsTitle>
        {isDraft ? (
          <>
            <ActionDescription>
              Provisioning moves this resource from draft to completed. Both modules must be
              complete before provisioning is allowed.
            </ActionDescription>
            <Button
              onClick={() => void handleProvision()}
              state={!provisionAllowed || provisioning ? 'disabled' : 'normal'}
            >
              {provisioning ? 'Provisioning...' : 'Provision resource'}
            </Button>
            {!provisionAllowed ? (
              <HintText>Complete both modules to enable provisioning.</HintText>
            ) : null}
          </>
        ) : (
          <>
            <ActionDescription>
              This resource is completed. Module edits are buffered locally until you submit
              changes from this page.
            </ActionDescription>
            {hasChanges ? (
              <ActionButtons>
                <Button
                  onClick={() => void handleSubmitChanges()}
                  state={submitting ? 'disabled' : 'normal'}
                >
                  {submitting ? 'Submitting...' : 'Submit buffered changes'}
                </Button>
                <Button variant="ghost" onClick={handleDiscardChanges}>
                  Discard buffered changes
                </Button>
              </ActionButtons>
            ) : (
              <HintText>No buffered changes to submit.</HintText>
            )}
          </>
        )}
      </ActionsCard>

      {isCompleted ? (
        <SecondaryActions>
          <Button
            variant="ghost"
            onClick={() => navigate(`/resources/${resource.resourceId}/basic-info`)}
          >
            Edit Basic Info
          </Button>
          <Button
            variant="ghost"
            onClick={() => navigate(`/resources/${resource.resourceId}/project-details`)}
          >
            Edit Project Details
          </Button>
        </SecondaryActions>
      ) : null}
    </div>
  )
}

export function ResourceOverviewPage() {
  return (
    <ResourcePageShell notFoundTitle="Resource not found">
      {(context) => <ResourceOverviewContent {...context} />}
    </ResourcePageShell>
  )
}
