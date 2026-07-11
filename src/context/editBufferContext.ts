import { createContext } from 'react'
import type { BasicInfo, ProjectDetails, Resource, ResourcePayload } from '../types/resource'

export interface EditBufferContextValue {
  hasChanges: boolean
  getEffectiveResource: (resource: Resource) => Resource
  updateBasicInfo: (data: BasicInfo) => void
  updateProjectDetails: (data: ProjectDetails) => void
  clearBuffer: () => void
  buildPayload: (resource: Resource) => ResourcePayload
}

export const EditBufferContext = createContext<EditBufferContextValue | null>(null)
