import type { Resource, ResourcePayload } from '../types/resource'
import {
  isBasicInfoComplete,
  isProjectDetailsComplete,
} from './validation'

export { isBasicInfoComplete, isProjectDetailsComplete }

export function canProvision(resource: Resource): boolean {
  return (
    resource.status === 'draft' &&
    isBasicInfoComplete(resource.basicInfo) &&
    isProjectDetailsComplete(resource.projectDetails)
  )
}

export function resourceToPayload(resource: Resource): ResourcePayload {
  return {
    name: resource.name,
    basicInfo: { ...resource.basicInfo },
    projectDetails: {
      ...resource.projectDetails,
      options: [...resource.projectDetails.options],
    },
  }
}

export function formatBudget(value: string): string {
  if (!value.trim()) return '—'
  return `$${Number(value).toLocaleString()}`
}

export function capitalize(value: string): string {
  if (!value) return value
  return value.charAt(0).toUpperCase() + value.slice(1)
}
