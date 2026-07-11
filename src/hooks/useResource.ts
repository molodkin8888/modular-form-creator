import { useCallback, useEffect, useState } from 'react'
import { getResource } from '../api/resources'
import type { Resource } from '../types/resource'
import { ApiError } from '../api/client'

interface UseResourceResult {
  resource: Resource | null
  loading: boolean
  error: string | null
  refresh: () => void
  setResource: (resource: Resource) => void
}

export function useResource(resourceId: string | undefined): UseResourceResult {
  const [resource, setResource] = useState<Resource | null>(null)
  const [loading, setLoading] = useState(Boolean(resourceId))
  const [error, setError] = useState<string | null>(null)
  const [reloadToken, setReloadToken] = useState(0)

  const refresh = useCallback(() => {
    setLoading(true)
    setReloadToken((current) => current + 1)
  }, [])

  useEffect(() => {
    if (!resourceId) {
      return
    }

    let cancelled = false

    getResource(resourceId)
      .then((data) => {
        if (!cancelled) {
          setResource(data)
          setError(null)
        }
      })
      .catch((err) => {
        if (!cancelled) {
          const message =
            err instanceof ApiError ? err.message : 'Failed to load resource'
          setError(message)
          setResource(null)
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false)
        }
      })

    return () => {
      cancelled = true
    }
  }, [resourceId, reloadToken])

  return { resource, loading, error, refresh, setResource }
}
