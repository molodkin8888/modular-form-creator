import { useCallback, useMemo, useState, type ReactNode } from 'react'
import type { BasicInfo, ProjectDetails, Resource } from '../types/resource'
import { resourceToPayload } from '../utils/resourceHelpers'
import {
  getEffectiveBasicInfo,
  getEffectiveProjectDetails,
} from '../utils/moduleHelpers'
import { EditBufferContext } from './editBufferContext'

interface EditBufferState {
  basicInfo?: Partial<BasicInfo>
  projectDetails?: Partial<ProjectDetails>
}

export function EditBufferProvider({ children }: { children: ReactNode }) {
  const [buffer, setBuffer] = useState<EditBufferState>({})

  const hasChanges = Boolean(buffer.basicInfo || buffer.projectDetails)

  const getEffectiveResource = useCallback(
    (resource: Resource): Resource => ({
      ...resource,
      basicInfo: getEffectiveBasicInfo(resource, buffer.basicInfo),
      projectDetails: getEffectiveProjectDetails(resource, buffer.projectDetails),
    }),
    [buffer],
  )

  const updateBasicInfo = useCallback((data: BasicInfo) => {
    setBuffer((current) => ({
      ...current,
      basicInfo: data,
    }))
  }, [])

  const updateProjectDetails = useCallback((data: ProjectDetails) => {
    setBuffer((current) => ({
      ...current,
      projectDetails: data,
    }))
  }, [])

  const clearBuffer = useCallback(() => {
    setBuffer({})
  }, [])

  const buildPayload = useCallback(
    (resource: Resource) => {
      const effective = getEffectiveResource(resource)
      return resourceToPayload(effective)
    },
    [getEffectiveResource],
  )

  const value = useMemo(
    () => ({
      hasChanges,
      getEffectiveResource,
      updateBasicInfo,
      updateProjectDetails,
      clearBuffer,
      buildPayload,
    }),
    [
      hasChanges,
      getEffectiveResource,
      updateBasicInfo,
      updateProjectDetails,
      clearBuffer,
      buildPayload,
    ],
  )

  return (
    <EditBufferContext.Provider value={value}>{children}</EditBufferContext.Provider>
  )
}
