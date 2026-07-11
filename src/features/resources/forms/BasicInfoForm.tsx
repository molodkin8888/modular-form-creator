import { useNavigate } from 'react-router-dom'
import { updateBasicInfo } from '../../../api/resources'
import { Button, Input, Select } from '../../../design-system'
import { ButtonLink, ErrorMessage } from '../../../components'
import { PRIORITY_OPTIONS } from '../../../constants/formOptions'
import type { ResourcePageContext } from '../../../components/resource/ResourcePageShell'
import { useEditBuffer } from '../../../hooks/useEditBuffer'
import { useModuleForm } from '../../../hooks/useModuleForm'
import { validateBasicInfo } from '../../../utils/validation'
import { FormActions, FormCard, InfoBanner } from './formStyles'

type BasicInfoFormProps = ResourcePageContext

export function BasicInfoForm({ resource, setResource, refresh }: BasicInfoFormProps) {
  const navigate = useNavigate()
  const { getEffectiveResource, updateBasicInfo: bufferBasicInfo } = useEditBuffer()
  const effectiveResource = getEffectiveResource(resource)
  const isCompleted = resource.status === 'completed'
  const overviewPath = `/resources/${resource.resourceId}`

  const { form, fieldErrors, submitError, saving, updateField, handleSubmit } = useModuleForm({
    effectiveValue: effectiveResource.basicInfo,
    validate: validateBasicInfo,
    isCompleted,
    persistDraft: async (data) => {
      const updated = await updateBasicInfo(resource.resourceId, data)
      setResource(updated)
      refresh()
    },
    bufferCompleted: bufferBasicInfo,
    onSuccess: () => navigate(overviewPath),
    saveErrorMessage: 'Failed to save Basic Info',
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
          label="Resource name"
          value={form.resourceName}
          state="locked"
          helperText="Resource name is locked after creation."
          readOnly
        />
        <Input
          label="Owner"
          placeholder="e.g. John Doe"
          value={form.owner}
          onChange={(event) => updateField('owner', event.target.value)}
          error={fieldErrors.owner}
          helperText="Letters and spaces only."
        />
        <Input
          label="Email"
          type="email"
          placeholder="e.g. john@example.com"
          value={form.email}
          onChange={(event) => updateField('email', event.target.value)}
          error={fieldErrors.email}
        />
        <Input
          label="Description"
          multiline
          rows={4}
          placeholder="Describe the resource..."
          value={form.description}
          onChange={(event) => updateField('description', event.target.value)}
          error={fieldErrors.description}
          helperText={`${form.description.length}/1000`}
        />
        <Select
          label="Priority"
          value={form.priority}
          onChange={(event) => updateField('priority', event.target.value)}
          error={fieldErrors.priority}
          options={PRIORITY_OPTIONS}
        />

        {submitError ? <ErrorMessage message={submitError} /> : null}

        <FormActions>
          <Button type="submit" state={saving ? 'disabled' : 'normal'}>
            {saving
              ? 'Saving...'
              : isCompleted
                ? 'Save to local buffer'
                : 'Save Basic Info'}
          </Button>
          <ButtonLink to={overviewPath}>Cancel</ButtonLink>
        </FormActions>
      </FormCard>
    </>
  )
}
