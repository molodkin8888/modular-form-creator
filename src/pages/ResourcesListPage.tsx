import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { createResource, deleteResource } from '../api/resources'
import { ApiError } from '../api/client'
import { Button, Drawer, Input, Select } from '../design-system'
import {
  EmptyState,
  ErrorMessage,
  Loader,
  PageHeader,
  ResourceStatusBadge,
} from '../components'
import { useResources } from '../hooks/useResources'
import {
  DrawerContent,
  ErrorBanner,
  FilterItem,
  Filters,
  MetaRow,
  MetaText,
  PageInfo,
  Pagination,
  ResourceInfo,
  ResourceList,
  ResourceName,
  ResourceRow,
  RowActions,
} from './ResourcesListPage.styles'

export function ResourcesListPage() {
  const navigate = useNavigate()
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [newResourceName, setNewResourceName] = useState('')
  const [createError, setCreateError] = useState<string | null>(null)
  const [creating, setCreating] = useState(false)
  const [deleteError, setDeleteError] = useState<string | null>(null)
  const [deletingId, setDeletingId] = useState<number | null>(null)
  const [statusFilter, setStatusFilter] = useState('')
  const [searchName, setSearchName] = useState('')
  const [currentPage, setCurrentPage] = useState(1)

  const { resources, loading, error, pagination, refetch, setParams } = useResources({
    sortOrder: 'desc',
    page: 1,
    pageSize: 10,
  })

  const applyFilters = (next: {
    status?: string
    name?: string
    page?: number
  }) => {
    const status = next.status ?? statusFilter
    const name = next.name ?? searchName
    const page = next.page ?? currentPage

    setStatusFilter(status)
    setSearchName(name)
    setCurrentPage(page)
    setParams({
      sortOrder: 'desc',
      page,
      pageSize: 10,
      status: status ? (status as 'draft' | 'completed') : undefined,
      name: name.trim() || undefined,
    })
  }

  const handleCreate = async () => {
    const trimmed = newResourceName.trim()
    if (!trimmed) {
      setCreateError('Resource name is required')
      return
    }

    setCreating(true)
    setCreateError(null)

    try {
      const resource = await createResource(trimmed)
      setNewResourceName('')
      setDrawerOpen(false)
      refetch()
      navigate(`/resources/${resource.resourceId}`)
    } catch (err) {
      setCreateError(err instanceof ApiError ? err.message : 'Failed to create resource')
    } finally {
      setCreating(false)
    }
  }

  const handleDelete = async (event: React.MouseEvent, resourceId: number) => {
    event.stopPropagation()

    const confirmed = window.confirm('Delete this resource? This action cannot be undone.')
    if (!confirmed) return

    setDeletingId(resourceId)
    setDeleteError(null)

    try {
      await deleteResource(resourceId)
      refetch()
    } catch (err) {
      setDeleteError(err instanceof ApiError ? err.message : 'Failed to delete resource')
    } finally {
      setDeletingId(null)
    }
  }

  const closeDrawer = () => {
    setDrawerOpen(false)
    setNewResourceName('')
    setCreateError(null)
  }

  return (
    <div>
      <PageHeader
        title="Resources"
        subtitle="Create, track, and complete resources through the module workflow."
        actions={
          <Button onClick={() => setDrawerOpen(true)}>+ New resource</Button>
        }
      />

      <Filters>
        <FilterItem>
          <Input
            label="Search"
            placeholder="Search by name..."
            value={searchName}
            onChange={(event) => applyFilters({ name: event.target.value, page: 1 })}
          />
        </FilterItem>
        <FilterItem>
          <Select
            label="Status"
            value={statusFilter}
            onChange={(event) => applyFilters({ status: event.target.value, page: 1 })}
            options={[
              { value: '', label: 'All statuses' },
              { value: 'draft', label: 'Draft' },
              { value: 'completed', label: 'Completed' },
            ]}
          />
        </FilterItem>
      </Filters>

      {deleteError ? <ErrorBanner>{deleteError}</ErrorBanner> : null}

      {loading ? (
        <Loader />
      ) : error ? (
        <ErrorMessage message={error} />
      ) : resources.length === 0 ? (
        <EmptyState message="No resources found. Create your first resource to get started." />
      ) : (
        <>
          <ResourceList>
            {resources.map((resource) => (
              <ResourceRow
                key={resource._id}
                variant="outline"
                onClick={() => navigate(`/resources/${resource.resourceId}`)}
              >
                <ResourceInfo>
                  <ResourceName>{resource.name}</ResourceName>
                  <MetaRow>
                    <ResourceStatusBadge status={resource.status} />
                    <MetaText>ID: {resource.resourceId}</MetaText>
                    <MetaText>
                      Created: {new Date(resource.createdAt).toLocaleDateString()}
                    </MetaText>
                  </MetaRow>
                </ResourceInfo>
                <RowActions>
                  <Button
                    variant="secondary"
                    size="small"
                    onClick={(event) => {
                      event.stopPropagation()
                      navigate(`/resources/${resource.resourceId}`)
                    }}
                  >
                    Open
                  </Button>
                  <Button
                    variant="ghost"
                    size="small"
                    state={deletingId === resource.resourceId ? 'disabled' : 'normal'}
                    onClick={(event) => void handleDelete(event, resource.resourceId)}
                  >
                    Delete
                  </Button>
                </RowActions>
              </ResourceRow>
            ))}
          </ResourceList>

          {pagination.totalPages > 1 ? (
            <Pagination>
              <Button
                variant="secondary"
                size="small"
                state={currentPage <= 1 ? 'disabled' : 'normal'}
                onClick={() => applyFilters({ page: currentPage - 1 })}
              >
                Previous
              </Button>
              <PageInfo>
                Page {pagination.page} of {pagination.totalPages}
              </PageInfo>
              <Button
                variant="secondary"
                size="small"
                state={currentPage >= pagination.totalPages ? 'disabled' : 'normal'}
                onClick={() => applyFilters({ page: currentPage + 1 })}
              >
                Next
              </Button>
            </Pagination>
          ) : null}
        </>
      )}

      <Drawer title="Create resource" isOpen={drawerOpen} onClose={closeDrawer}>
        <DrawerContent>
          <Input
            label="Resource name"
            placeholder="Enter a unique resource name"
            value={newResourceName}
            onChange={(event) => {
              setNewResourceName(event.target.value)
              setCreateError(null)
            }}
            error={createError ?? undefined}
            helperText="Letters, numbers, spaces, and hyphens only."
          />
          <Button
            fullWidth
            onClick={() => void handleCreate()}
            state={creating ? 'disabled' : 'normal'}
          >
            {creating ? 'Creating...' : 'Create resource'}
          </Button>
        </DrawerContent>
      </Drawer>
    </div>
  )
}
