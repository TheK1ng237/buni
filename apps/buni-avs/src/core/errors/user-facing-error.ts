export const USER_FACING_ERROR_KEYS = [
  'general',
  'network',
  'timeout',
  'sessionExpired',
  'forbidden',
  'notFound',
  'conflict',
  'invalidRequest',
  'uploadTooLarge',
  'rateLimited',
  'server',
] as const;

export type UserFacingErrorKey = (typeof USER_FACING_ERROR_KEYS)[number];

interface ErrorDetails {
  code?: unknown;
  name?: unknown;
  status?: unknown;
  response?: {
    status?: unknown;
  };
}

export function getUserFacingErrorKey(error: unknown): UserFacingErrorKey {
  if (!error || typeof error !== 'object') return 'general';

  const details = error as ErrorDetails;
  const status =
    typeof details.response?.status === 'number'
      ? details.response.status
      : typeof details.status === 'number'
        ? details.status
        : undefined;

  if (details.code === 'ECONNABORTED' || details.code === 'ETIMEDOUT' || status === 408) {
    return 'timeout';
  }

  if (status === 401) return 'sessionExpired';
  if (status === 403) return 'forbidden';
  if (status === 404) return 'notFound';
  if (status === 409) return 'conflict';
  if (status === 413) return 'uploadTooLarge';
  if (status === 422 || status === 400) return 'invalidRequest';
  if (status === 429) return 'rateLimited';
  if (status !== undefined && status >= 500) return 'server';
  if (details.code === 'ERR_NETWORK' || details.name === 'AxiosError') return 'network';

  return 'general';
}
