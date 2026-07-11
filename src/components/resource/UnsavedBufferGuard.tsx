import { useEditBuffer } from '../../hooks/useEditBuffer'
import { useBufferedNavigationGuard } from '../../hooks/useBufferedNavigationGuard'
import { useUnsavedBufferWarning } from '../../hooks/useUnsavedBufferWarning'

export function UnsavedBufferGuard() {
  const { hasChanges } = useEditBuffer()

  useUnsavedBufferWarning(hasChanges)
  useBufferedNavigationGuard(hasChanges)

  return null
}
