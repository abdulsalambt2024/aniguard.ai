export type AuthorizationHeaders = Record<string, string | string[] | undefined>;

export function extractBearerToken(
  value: string | string[] | undefined | AuthorizationHeaders
): string;
