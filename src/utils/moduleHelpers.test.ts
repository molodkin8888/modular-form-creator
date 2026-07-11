import { describe, expect, it } from 'vitest'
import type { BasicInfo, ProjectDetails, Resource } from '../types/resource'
import {
  getEffectiveBasicInfo,
  getEffectiveProjectDetails,
  getModuleCompletion,
} from './moduleHelpers'

const resource: Resource = {
  _id: '1',
  resourceId: 1,
  name: 'Alpha',
  status: 'completed',
  basicInfo: {
    resourceName: 'Alpha',
    owner: 'Jane Doe',
    email: 'jane@example.com',
    description: 'Description',
    priority: 'high',
  },
  projectDetails: {
    projectName: 'Project',
    budget: '1000',
    category: 'internal',
    options: ['Designer'],
  },
  createdAt: '2026-01-01T00:00:00.000Z',
  updatedAt: '2026-01-01T00:00:00.000Z',
}

describe('moduleHelpers', () => {
  it('merges buffered basic info over persisted data', () => {
    const buffered: Partial<BasicInfo> = { owner: 'John Smith' }
    expect(getEffectiveBasicInfo(resource, buffered).owner).toBe('John Smith')
    expect(getEffectiveBasicInfo(resource, buffered).email).toBe(resource.basicInfo.email)
  })

  it('replaces buffered team members as a whole list', () => {
    const buffered: Partial<ProjectDetails> = { options: ['BE devs', 'FE devs'] }
    expect(getEffectiveProjectDetails(resource, buffered).options).toEqual([
      'BE devs',
      'FE devs',
    ])
  })

  it('reports module completion from effective data', () => {
    const completion = getModuleCompletion(resource)
    expect(completion.basicInfoComplete).toBe(true)
    expect(completion.projectDetailsComplete).toBe(true)
  })
})
