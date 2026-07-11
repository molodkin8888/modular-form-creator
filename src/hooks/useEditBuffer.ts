import { useContext } from 'react'
import { EditBufferContext } from '../context/editBufferContext'

export function useEditBuffer() {
  const context = useContext(EditBufferContext)
  if (!context) {
    throw new Error('useEditBuffer must be used within EditBufferProvider')
  }
  return context
}
