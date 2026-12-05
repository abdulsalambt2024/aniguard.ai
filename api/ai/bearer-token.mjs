export function extractBearerToken(value) {
  let rawValue = value;

  // HTTP header names are case-insensitive. Treat multiple case variants as
  // ambiguous instead of silently selecting one value.
  if (value && typeof value === 'object' && !Array.isArray(value)) {
    const authorizationEntries = Object.entries(value).filter(
      ([key, headerValue]) => key.toLowerCase() === 'authorization' && headerValue !== undefined
    );
    if (authorizationEntries.length !== 1) return '';
    rawValue = authorizationEntries[0][1];
  }

  // Authorization is a single-valued header. Reject duplicates rather than
  // trusting whichever value a proxy or framework happens to select.
  const candidate = Array.isArray(rawValue)
    ? (rawValue.length === 1 ? rawValue[0] : undefined)
    : rawValue;
  if (typeof candidate !== 'string') return '';

  const match = /^Bearer\s+([^\s]+)$/i.exec(candidate.trim());
  return match ? match[1] : '';
}
