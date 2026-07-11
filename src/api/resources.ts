import { apiRequest } from './client'
import type {
  BasicInfo,
  ProjectDetails,
  Resource,
  ResourcePayload,
  ResourcesListResponse,
} from '../types/resource'

export interface ListResourcesParams {
  page?: number
  pageSize?: number
  status?: 'draft' | 'completed'
  name?: string
  sortOrder?: 'asc' | 'desc'
}

export function listResources(params: ListResourcesParams = {}) {
  const search = new URLSearchParams()
  if (params.page) search.set('page', String(params.page))
  if (params.pageSize) search.set('pageSize', String(params.pageSize))
  if (params.status) search.set('status', params.status)
  if (params.name) search.set('name', params.name)
  if (params.sortOrder) search.set('sortOrder', params.sortOrder)

  const query = search.toString()
  return apiRequest<ResourcesListResponse>(`/api/resources${query ? `?${query}` : ''}`)
}

export function getResource(id: string | number) {
  return apiRequest<Resource>(`/api/resources/${id}`)
}

export function createResource(resourceName: string) {
  return apiRequest<Resource>('/api/resources', {
    method: 'POST',
    body: JSON.stringify({ resourceName }),
  })
}

export function updateBasicInfo(id: string | number, data: BasicInfo) {
  return apiRequest<Resource>(`/api/resources/${id}/basic-info`, {
    method: 'PATCH',
    body: JSON.stringify(data),
  })
}

export function updateProjectDetails(id: string | number, data: ProjectDetails) {
  return apiRequest<Resource>(`/api/resources/${id}/project-details`, {
    method: 'PATCH',
    body: JSON.stringify(data),
  })
}

export function provisionResource(id: string | number) {
  return apiRequest<Resource>(`/api/resources/${id}/provisioning`, {
    method: 'PATCH',
  })
}

export function replaceResource(id: string | number, data: ResourcePayload) {
  return apiRequest<Resource>(`/api/resources/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  })
}

export function deleteResource(id: string | number) {
  return apiRequest<Resource>(`/api/resources/${id}`, {
    method: 'DELETE',
  })
}
