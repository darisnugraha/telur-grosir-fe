import axios, { AxiosHeaders } from 'axios';
import type { InternalAxiosRequestConfig } from 'axios';
import { getAccessToken } from '../lib/auth-storage';
import { generateSignature } from '../lib/signature';

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? 'http://localhost:3000',
});

export const applySignatureHeaders = (
  config: InternalAxiosRequestConfig,
  accessToken: string,
  timestamp: string = new Date().toISOString(),
): InternalAxiosRequestConfig => {
  const headers =
    config.headers instanceof AxiosHeaders
      ? config.headers
      : new AxiosHeaders(config.headers as Record<string, string>);

  headers.set('timestamp', timestamp);
  headers.set('signature', generateSignature(timestamp, accessToken));

  if (accessToken) {
    headers.set('Authorization', `Bearer ${accessToken}`);
  } else {
    headers.delete('Authorization');
  }

  config.headers = headers;
  return config;
};

api.interceptors.request.use((config) => {
  const accessToken = getAccessToken() ?? '';
  return applySignatureHeaders(config, accessToken);
});
