import { describe, expect, it, vi } from 'vitest';
import BurstEmitter from '../BurstEmitter';

const mockCtx = {
  save: vi.fn(),
  translate: vi.fn(),
  rotate: vi.fn(),
  fillStyle: '#fff',
  fillRect: vi.fn(),
  restore: vi.fn(),
  canvas: {
    scrollHeight: 100,
  },
};

describe('BurstEmitter', () => {
  it('instantly adds 200 particles', () => {
    const emitter = new BurstEmitter(mockCtx, 100, 100);

    expect(emitter.particlesArray.length).toBe(200);
  });
});
