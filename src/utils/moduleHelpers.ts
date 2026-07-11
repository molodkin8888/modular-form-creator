import type { BasicInfo, ProjectDetails, Resource } from '../types/resource'
import {
  isBasicInfoComplete,
  isProjectDetailsComplete,
} from './validation.ts'

export function getBasicInfoModuleCardProps(resourceId: number) {
  return {
    title: 'Basic Info',
    description: 'Owner, contact details, and priority for the resource.',
    to: `/resources/${resourceId}/basic-info`,
  }
}

export function getProjectDetailsModuleCardProps(resourceId: number) {
  return {
    title: 'Project Details',
    description: 'Project scope, budget, category, and team members.',
    to: `/resources/${resourceId}/project-details`,
  }
}

export function getModuleCompletion(resource: {
  basicInfo: BasicInfo
  projectDetails: ProjectDetails
}) {
  return {
    basicInfoComplete: isBasicInfoComplete(resource.basicInfo),
    projectDetailsComplete: isProjectDetailsComplete(resource.projectDetails),
  }
}

export function getEffectiveBasicInfo(
  resource: Resource,
  buffer?: Partial<BasicInfo>,
): BasicInfo {
  return {
    ...resource.basicInfo,
    ...buffer,
  }
}

export function getEffectiveProjectDetails(
  resource: Resource,
  buffer?: Partial<ProjectDetails>,
): ProjectDetails {
  return {
    ...resource.projectDetails,
    ...buffer,
    options: buffer?.options ?? resource.projectDetails.options,
  }
}
