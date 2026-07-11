import type { ReactNode } from 'react'
import { useParams } from 'react-router-dom'
import { useResource } from '../../hooks/useResource'
import type { Resource } from '../../types/resource'
import { ErrorMessage } from '../feedback/ErrorMessage'
import { Loader } from '../feedback/Loader'
import { PageHeader } from '../layout/PageHeader'

export interface ResourcePageContext {
  resource: Resource
  setResource: (resource: Resource) => void
  refresh: () => void
}

interface ResourcePageShellProps {
  notFoundTitle: string
  backTo?: string
  children: (context: ResourcePageContext) => ReactNode
}

export function ResourcePageShell({
  notFoundTitle,
  backTo = '/resources',
  children,
}: ResourcePageShellProps) {
  const { resourceId } = useParams()
  const { resource, loading, error, setResource, refresh } = useResource(resourceId)

  if (loading) {
    return <Loader />
  }

  if (error || !resource) {
    return (
      <div>
        <PageHeader title={notFoundTitle} backTo={backTo} />
        <ErrorMessage message={error ?? 'Resource not found'} />
      </div>
    )
  }

  return <>{children({ resource, setResource, refresh })}</>
}
