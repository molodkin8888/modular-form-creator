import { useState, type FormEvent } from 'react'
import { ApiError } from '../api/client'
import { hasErrors, type ValidationErrors } from '../utils/validation'

interface UseModuleFormOptions<T extends object> {
  effectiveValue: T
  validate: (data: T) => ValidationErrors<T>
  isCompleted: boolean
  persistDraft: (data: T) => Promise<void>
  bufferCompleted: (data: T) => void
  onSuccess: () => void
  saveErrorMessage: string
}

export function useModuleForm<T extends object>({
  effectiveValue,
  validate,
  isCompleted,
  persistDraft,
  bufferCompleted,
  onSuccess,
  saveErrorMessage,
}: UseModuleFormOptions<T>) {
  const [draft, setDraft] = useState<T | null>(null)
  const [fieldErrors, setFieldErrors] = useState<ValidationErrors<T>>({})
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)

  const form = draft ?? effectiveValue

  const updateField = <K extends keyof T>(key: K, value: T[K]) => {
    setDraft((current) => {
      const base = current ?? effectiveValue
      return {
        ...base,
        [key]: value,
      }
    })
    setFieldErrors((current) => {
      const next = { ...current }
      delete next[key]
      return next
    })
    setSubmitError(null)
  }

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault()
    setSubmitError(null)

    const validationErrors = validate(form)
    if (hasErrors(validationErrors)) {
      setFieldErrors(validationErrors)
      return
    }

    if (isCompleted) {
      bufferCompleted(form)
      onSuccess()
      return
    }

    setSaving(true)
    try {
      await persistDraft(form)
      setDraft(null)
      onSuccess()
    } catch (err) {
      setSubmitError(err instanceof ApiError ? err.message : saveErrorMessage)
    } finally {
      setSaving(false)
    }
  }

  return {
    form,
    fieldErrors,
    submitError,
    saving,
    updateField,
    handleSubmit,
  }
}
