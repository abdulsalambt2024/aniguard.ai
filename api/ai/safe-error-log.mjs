export function logAssistantFailure(error, logger = console.error) {
  // Provider exceptions may contain request metadata or user-controlled details.
  // Keep server logs useful for triage without serializing those values.
  void error;
  logger('AniGuard AI route failed');
}
