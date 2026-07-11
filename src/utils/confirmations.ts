export function confirmDiscardBufferedChanges(): boolean {
  return window.confirm(
    'Discard buffered changes? They will not be saved to the server.',
  )
}
