import type { ResourceStatus } from '../../types/resource'
import { Badge } from '../../design-system'

interface ResourceStatusBadgeProps {
  status: ResourceStatus
}

export function ResourceStatusBadge({ status }: ResourceStatusBadgeProps) {
  const variant = status === 'completed' ? 'success' : 'warning'
  const label = status === 'completed' ? 'Completed' : 'Draft'

  return <Badge variant={variant}>{label}</Badge>
}
