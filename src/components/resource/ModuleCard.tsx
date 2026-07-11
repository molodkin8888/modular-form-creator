import styled from 'styled-components'
import { Badge, Button, Card } from '../../design-system'
import { ButtonLink } from './ButtonLink'

interface ModuleCardProps {
  title: string
  description: string
  complete: boolean
  locked?: boolean
  lockedReason?: string
  to: string
}

export function ModuleCard({
  title,
  description,
  complete,
  locked = false,
  lockedReason,
  to,
}: ModuleCardProps) {
  return (
    <Card variant="outline">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <Badge variant={complete ? 'success' : 'neutral'}>
          {complete ? 'Complete' : 'Incomplete'}
        </Badge>
      </CardHeader>
      <CardDescription>{description}</CardDescription>
      {locked && lockedReason ? <LockedNote>{lockedReason}</LockedNote> : null}
      <CardActions>
        {locked ? (
          <Button variant="secondary" state="disabled" fullWidth>
            Locked
          </Button>
        ) : (
          <ButtonLink to={to} $fullWidth>
            {complete ? 'Review module' : 'Continue module'}
          </ButtonLink>
        )}
      </CardActions>
    </Card>
  )
}

const CardHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({ theme }) => theme.spacing.md};
  margin-bottom: ${({ theme }) => theme.spacing.sm};
`

const CardTitle = styled.h3`
  margin: 0;
  font-family: ${({ theme }) => theme.typography.heading};
  font-size: 1.125rem;
  color: ${({ theme }) => theme.colors.inkStrong};
`

const CardDescription = styled.p`
  margin: 0 0 ${({ theme }) => theme.spacing.md};
  color: ${({ theme }) => theme.colors.inkMuted};
  line-height: 1.5;
`

const LockedNote = styled.p`
  margin: 0 0 ${({ theme }) => theme.spacing.md};
  color: ${({ theme }) => theme.colors.warning};
  font-size: 0.875rem;
`

const CardActions = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.sm};
`
