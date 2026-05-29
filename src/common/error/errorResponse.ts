import { getReasonPhrase, getStatusCode } from 'http-status-codes';

export function customErrorResponse(code: number, message: string) {
  const statusCode = getReasonPhrase(code);
  return {
    code: getStatusCode(statusCode),
    status: statusCode.toUpperCase(),
    message,
  };
}
