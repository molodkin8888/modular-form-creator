import styled from 'styled-components'

interface SuccessMessageProps {
  message: string
}

export function SuccessMessage({ message }: SuccessMessageProps) {
  return (
    <Wrapper role="status">
      <Text>{message}</Text>
    </Wrapper>
  )
}

const Wrapper = styled.div`
  padding: ${({ theme }) => theme.spacing.md};
  border-radius: ${({ theme }) => theme.radii.sm};
  background: rgba(46, 139, 87, 0.12);
  border: 1px solid ${({ theme }) => theme.colors.success};
`

const Text = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.colors.success};
`
