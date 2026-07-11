import { useCallback, useEffect, useState } from 'react'
import { listResources, type ListResourcesParams } from '../api/resources'
import { ApiError } from '../api/client'
import type { Resource } from '../types/resource'

interface UseResourcesResult {
  resources: Resource[]
  loading: boolean
  error: string | null
  pagination: {
    page: number
    pageSize: number
    totalItems: number
    totalPages: number
  }
  refetch: () => void
  setParams: (params: ListResourcesParams) => void
}

export function useResources(initialParams: ListResourcesParams = {}): UseResourcesResult {
  const [params, setParams] = useState<ListResourcesParams>(initialParams)
  const [resources, setResources] = useState<Resource[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [pagination, setPagination] = useState({
    page: 1,
    pageSize: 10,
    totalItems: 0,
    totalPages: 1,
  })
  const [fetchKey, setFetchKey] = useState(0)

  useEffect(() => {
    let cancelled = false

    const fetchResources = async () => {
      setLoading(true)
      setError(null)

      try {
        const data = await listResources(params)
        if (!cancelled) {
          setResources(data.items)
          setPagination(data.pagination)
        }
      } catch (err) {
        if (cancelled) return
        setError(err instanceof ApiError ? err.message : 'Failed to load resources')
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    void fetchResources()

    return () => {
      cancelled = true
    }
  }, [params, fetchKey])

  const refetch = useCallback(() => {
    setFetchKey((current) => current + 1)
  }, [])

  return {
    resources,
    loading,
    error,
    pagination,
    refetch,
    setParams,
  }
}
