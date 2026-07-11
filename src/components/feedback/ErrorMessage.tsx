import styled from 'styled-components'

interface ErrorMessageProps {
  message: string
}

export function ErrorMessage({ message }: ErrorMessageProps) {
  return (
    <Wrapper role="alert">
      <Text>{message}</Text>
    </Wrapper>
  )
}

const Wrapper = styled.div`
  padding: ${({ theme }) => theme.spacing.md};
  border-radius: ${({ theme }) => theme.radii.sm};
  background: ${({ theme }) => theme.colors.accentSoft};
  border: 1px solid ${({ theme }) => theme.colors.warning};
`

const Text = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.colors.warning};
`
