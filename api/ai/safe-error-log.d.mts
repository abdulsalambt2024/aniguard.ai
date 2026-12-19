export type AssistantFailureLogger = (message: string) => void;

export function logAssistantFailure(error: unknown, logger?: AssistantFailureLogger): void;
