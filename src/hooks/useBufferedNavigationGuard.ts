import { useCallback, useEffect } from 'react'
import { useBlocker, useParams } from 'react-router-dom'
import { shouldBlockResourceNavigation } from '../utils/navigationGuards'

const CONFIRM_MESSAGE =
  'You have unsaved local changes. Leave this resource and discard buffered edits?'

export function useBufferedNavigationGuard(enabled: boolean) {
  const { resourceId } = useParams()
  const resourceBasePath = resourceId ? `/resources/${resourceId}` : null

  const shouldBlock = useCallback(
    ({
      currentLocation,
      nextLocation,
    }: {
      currentLocation: { pathname: string }
      nextLocation: { pathname: string }
    }) =>
      shouldBlockResourceNavigation(
        enabled,
        resourceBasePath,
        currentLocation.pathname,
        nextLocation.pathname,
      ),
    [enabled, resourceBasePath],
  )

  const blocker = useBlocker(shouldBlock)

  useEffect(() => {
    if (blocker.state !== 'blocked') {
      return
    }

    if (window.confirm(CONFIRM_MESSAGE)) {
      blocker.proceed()
      return
    }

    blocker.reset()
  }, [blocker])
}
