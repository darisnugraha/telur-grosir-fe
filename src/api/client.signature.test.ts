import { describe, expect, it, vi } from 'vitest';
import type { InternalAxiosRequestConfig } from 'axios';

vi.mock('../lib/signature', () => ({
  generateSignature: vi.fn(() => 'mocked-signature'),
}));

import { generateSignature } from '../lib/signature';
import { applySignatureHeaders } from './client';

describe('applySignatureHeaders', () => {
  it('menambahkan timestamp, signature, dan authorization saat token tersedia', () => {
    const config = { headers: {} } as InternalAxiosRequestConfig;
    const timestamp = '2026-04-08T12:00:00.000Z';

    const result = applySignatureHeaders(config, 'abc-token', timestamp);

    expect(vi.mocked(generateSignature)).toHaveBeenCalledWith(timestamp, 'abc-token');
    expect(result.headers.get('timestamp')).toBe(timestamp);
    expect(result.headers.get('signature')).toBe('mocked-signature');
    expect(result.headers.get('authorization')).toBe('Bearer abc-token');
  });

  it('tetap menambahkan timestamp+signature untuk request login (token kosong)', () => {
    const config = { headers: {} } as InternalAxiosRequestConfig;
    const timestamp = '2026-04-08T12:30:00.000Z';

    const result = applySignatureHeaders(config, '', timestamp);

    expect(vi.mocked(generateSignature)).toHaveBeenCalledWith(timestamp, '');
    expect(result.headers.get('timestamp')).toBe(timestamp);
    expect(result.headers.get('signature')).toBe('mocked-signature');
    expect(result.headers.get('authorization')).toBeUndefined();
  });
});
