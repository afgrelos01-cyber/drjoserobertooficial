/** Reads the site origin the root route loader resolved, from a head() `matches` list. */
export function originFromMatches(
  matches: ReadonlyArray<{ loaderData?: unknown }>,
): string | undefined {
  const data = matches[0]?.loaderData;
  if (data && typeof data === "object" && "origin" in data && typeof data.origin === "string") {
    return data.origin;
  }
  return undefined;
}
