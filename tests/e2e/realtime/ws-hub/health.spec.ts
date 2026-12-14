import { describe, expect, it } from 'vitest';
import { REALTIME_URL, PATHS } from './contract';

/** Scenario 17: liveness. No credentials needed. */
describe('S17 health', () => {
  it('GET /healthz answers 200 {"status":"ok","service":"realtime"}', async () => {
    const res = await fetch(`${REALTIME_URL}${PATHS.health}`);
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ status: 'ok', service: 'realtime' });
  });
});
