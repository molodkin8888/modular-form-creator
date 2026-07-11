import { describe, expect, it } from 'vitest'
import type { BasicInfo, ProjectDetails, Resource } from '../types/resource'
import { canProvision } from './resourceHelpers'
import {
  hasErrors,
  isBasicInfoComplete,
  isProjectDetailsComplete,
  validateBasicInfo,
  validateProjectDetails,
} from './validation'

const completeBasicInfo: BasicInfo = {
  resourceName: 'Alpha',
  owner: 'Jane Doe',
  email: 'jane@example.com',
  description: 'A valid description',
  priority: 'high',
}

const completeProjectDetails: ProjectDetails = {
  projectName: 'Cloud Migration',
  budget: '50000',
  category: 'internal',
  options: ['FE devs'],
}

describe('validateBasicInfo', () => {
  it('returns no errors for valid data', () => {
    expect(hasErrors(validateBasicInfo(completeBasicInfo))).toBe(false)
  })

  it('rejects invalid owner characters', () => {
    const errors = validateBasicInfo({ ...completeBasicInfo, owner: 'Jane123' })
    expect(errors.owner).toBeDefined()
  })

  it('rejects missing priority', () => {
    const errors = validateBasicInfo({ ...completeBasicInfo, priority: '' })
    expect(errors.priority).toBeDefined()
  })
})

describe('validateProjectDetails', () => {
  it('returns no errors for valid data', () => {
    expect(hasErrors(validateProjectDetails(completeProjectDetails))).toBe(false)
  })

  it('rejects non-integer budget', () => {
    const errors = validateProjectDetails({ ...completeProjectDetails, budget: '12.5' })
    expect(errors.budget).toBeDefined()
  })

  it('requires at least one team member', () => {
    const errors = validateProjectDetails({ ...completeProjectDetails, options: [] })
    expect(errors.options).toBeDefined()
  })
})

describe('module completion helpers', () => {
  it('detects complete basic info', () => {
    expect(isBasicInfoComplete(completeBasicInfo)).toBe(true)
    expect(isBasicInfoComplete({ ...completeBasicInfo, owner: '   ' })).toBe(false)
    expect(isBasicInfoComplete({ ...completeBasicInfo, email: 'not-an-email' })).toBe(false)
  })

  it('detects complete project details', () => {
    expect(isProjectDetailsComplete(completeProjectDetails)).toBe(true)
    expect(isProjectDetailsComplete({ ...completeProjectDetails, category: '' })).toBe(
      false,
    )
  })
})

describe('canProvision', () => {
  it('allows provisioning only for complete draft resources', () => {

    const draftResource: Resource = {
      _id: '1',
      resourceId: 1,
      name: 'Alpha',
      status: 'draft',
      basicInfo: completeBasicInfo,
      projectDetails: completeProjectDetails,
      createdAt: '2026-01-01T00:00:00.000Z',
      updatedAt: '2026-01-01T00:00:00.000Z',
    }

    expect(canProvision(draftResource)).toBe(true)
    expect(canProvision({ ...draftResource, status: 'completed' })).toBe(false)
    expect(
      canProvision({
        ...draftResource,
        projectDetails: { ...completeProjectDetails, options: [] },
      }),
    ).toBe(false)
  })
})
