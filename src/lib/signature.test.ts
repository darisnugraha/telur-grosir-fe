import { describe, expect, it } from 'vitest';
import { generateSignature } from './signature';

describe('generateSignature', () => {
  it('menghasilkan hash deterministik', () => {
    const timestamp = '2026-04-08T11:11:11.000Z';
    const token = 'sample-token';

    const hashA = generateSignature(timestamp, token, 'k1', 's1');
    const hashB = generateSignature(timestamp, token, 'k1', 's1');

    expect(hashA).toBe(hashB);
    expect(hashA).toHaveLength(64);
  });
});
