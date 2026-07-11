import styled, { keyframes } from 'styled-components'

export function Loader() {
  return (
    <Wrapper>
      <Spinner aria-label="Loading" role="status" />
    </Wrapper>
  )
}

const spin = keyframes`
  to {
    transform: rotate(360deg);
  }
`

const Wrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: ${({ theme }) => theme.spacing.xxl};
`

const Spinner = styled.div`
  width: 32px;
  height: 32px;
  border: 3px solid ${({ theme }) => theme.colors.border};
  border-top-color: ${({ theme }) => theme.colors.primary};
  border-radius: 50%;
  animation: ${spin} 0.6s linear infinite;
`
