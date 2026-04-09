import { SHA256 } from 'crypto-js';

export const generateSignature = (
  timestamp: string,
  accessToken: string,
  apiKey: string = import.meta.env.VITE_APP_KEY ?? '',
  secretKey: string = import.meta.env.VITE_APP_SECRETKEY ?? '',
): string => {
  return SHA256(`${apiKey}${secretKey}${accessToken}${timestamp}`).toString();
};
