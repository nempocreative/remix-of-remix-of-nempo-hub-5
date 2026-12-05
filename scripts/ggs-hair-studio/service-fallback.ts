// An empty saved list is intentional; only unavailable data uses bundled services.
export function servicesForDisplay<T>(live: T[] | null | undefined, bundled: T[]): T[] {
  return live ?? bundled;
}