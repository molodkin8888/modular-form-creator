import styled from 'styled-components'

interface DetailItemProps {
  label: string
  value: string
  fullWidth?: boolean
}

export function DetailItem({ label, value, fullWidth = false }: DetailItemProps) {
  return (
    <DetailRow $fullWidth={fullWidth}>
      <DetailLabel>{label}</DetailLabel>
      <DetailValue>{value || '—'}</DetailValue>
    </DetailRow>
  )
}

const DetailRow = styled.div<{ $fullWidth?: boolean }>`
  display: grid;
  grid-template-columns: ${({ $fullWidth }) => ($fullWidth ? '1fr' : '140px 1fr')};
  gap: ${({ theme }) => theme.spacing.sm};
`

const DetailLabel = styled.dt`
  margin: 0;
  color: ${({ theme }) => theme.colors.inkMuted};
  font-size: 0.875rem;
`

const DetailValue = styled.dd`
  margin: 0;
  color: ${({ theme }) => theme.colors.inkStrong};
  word-break: break-word;
`
