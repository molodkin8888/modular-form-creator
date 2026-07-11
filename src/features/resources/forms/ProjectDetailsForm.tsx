import { useNavigate } from 'react-router-dom'
import { updateProjectDetails } from '../../../api/resources'
import { Button, CheckboxGroup, Input, Select } from '../../../design-system'
import { ButtonLink, ErrorMessage } from '../../../components'
import { CATEGORY_OPTIONS, TEAM_MEMBER_OPTIONS } from '../../../constants/formOptions'
import type { ResourcePageContext } from '../../../components/resource/ResourcePageShell'
import { useEditBuffer } from '../../../hooks/useEditBuffer'
import { useModuleForm } from '../../../hooks/useModuleForm'
import { validateProjectDetails } from '../../../utils/validation'
import { FormActions, FormCard, InfoBanner } from './formStyles'

type ProjectDetailsFormProps = ResourcePageContext

export function ProjectDetailsForm({
  resource,
  setResource,
  refresh,
}: ProjectDetailsFormProps) {
  const navigate = useNavigate()
  const { getEffectiveResource, updateProjectDetails: bufferProjectDetails } = useEditBuffer()
  const effectiveResource = getEffectiveResource(resource)
  const isCompleted = resource.status === 'completed'
  const overviewPath = `/resources/${resource.resourceId}`

  const { form, fieldErrors, submitError, saving, updateField, handleSubmit } = useModuleForm({
    effectiveValue: effectiveResource.projectDetails,
    validate: validateProjectDetails,
    isCompleted,
    persistDraft: async (data) => {
      const updated = await updateProjectDetails(resource.resourceId, data)
      setResource(updated)
      refresh()
    },
    bufferCompleted: bufferProjectDetails,
    onSuccess: () => navigate(overviewPath),
    saveErrorMessage: 'Failed to save Project Details',
  })

  return (
    <>
      {isCompleted ? (
        <InfoBanner>
          Completed resources store edits locally. Return to the overview and submit changes to
          persist them.
        </InfoBanner>
      ) : null}

      <FormCard variant="outline" as="form" onSubmit={handleSubmit}>
        <Input
          label="Project name"
          placeholder="e.g. Cloud Migration"
          value={form.projectName}
          onChange={(event) => updateField('projectName', event.target.value)}
          error={fieldErrors.projectName}
          helperText="Letters, numbers, spaces, and hyphens only."
        />
        <Input
          label="Budget"
          placeholder="e.g. 50000"
          value={form.budget}
          onChange={(event) => updateField('budget', event.target.value)}
          error={fieldErrors.budget}
          helperText="Integer values only."
        />
        <Select
          label="Category"
          value={form.category}
          onChange={(event) => updateField('category', event.target.value)}
          error={fieldErrors.category}
          options={CATEGORY_OPTIONS}
        />
        <CheckboxGroup
          label="Team members"
          options={TEAM_MEMBER_OPTIONS}
          value={[...(form.options ?? [])]}
          onChange={(next) => updateField('options', next)}
          error={fieldErrors.options}
          helper="Select at least one team member."
        />

        {submitError ? <ErrorMessage message={submitError} /> : null}

        <FormActions>
          <Button type="submit" state={saving ? 'disabled' : 'normal'}>
            {saving
              ? 'Saving...'
              : isCompleted
                ? 'Save to local buffer'
                : 'Save Project Details'}
          </Button>
          <ButtonLink to={overviewPath}>Cancel</ButtonLink>
        </FormActions>
      </FormCard>
    </>
  )
}
