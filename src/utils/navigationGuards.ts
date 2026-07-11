export function shouldBlockResourceNavigation(
  enabled: boolean,
  resourceBasePath: string | null,
  currentPathname: string,
  nextPathname: string,
): boolean {
  if (!enabled || !resourceBasePath) {
    return false
  }

  if (currentPathname === nextPathname) {
    return false
  }

  return !nextPathname.startsWith(resourceBasePath)
}
