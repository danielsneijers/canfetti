import { beforeEach, describe, expect, it, vi } from 'vitest';
import StreamEmitter from '../StreamEmitter';

const mockCtx = {
  save: vi.fn(),
  translate: vi.fn(),
  rotate: vi.fn(),
  fillStyle: '#fff',
  fillRect: vi.fn(),
  restore: vi.fn(),
  canvas: {
    scrollHeight: 100,
    width: 100,
  },
};

describe('StreamEmitter', () => {
  let streamEmitter;

  beforeEach(() => {
    streamEmitter = new StreamEmitter(mockCtx);
    streamEmitter.addNewParticlesToStream = vi.fn();
  });

  it('adds an initial stream of particles on init', () => {
    expect(streamEmitter.particlesArray.length).toBe(100);
  });

  describe('drawConfetti', () => {
    it('adds new particles as long as it should render', () => {
      expect(streamEmitter.addNewParticlesToStream).not.toHaveBeenCalled();

      streamEmitter.drawConfetti();
      streamEmitter.drawConfetti();
      streamEmitter.drawConfetti();
      streamEmitter.drawConfetti();

      expect(streamEmitter.addNewParticlesToStream).toHaveBeenCalledTimes(4);
    });

    it('stops adding new particles after stopDrawing', () => {
      expect(streamEmitter.addNewParticlesToStream).not.toHaveBeenCalled();

      streamEmitter.drawConfetti();
      streamEmitter.drawConfetti();

      expect(streamEmitter.addNewParticlesToStream).toHaveBeenCalledTimes(2);

      streamEmitter.stopDrawing();
      streamEmitter.drawConfetti();
      streamEmitter.drawConfetti();
      streamEmitter.drawConfetti();

      expect(streamEmitter.addNewParticlesToStream).toHaveBeenCalledTimes(2);
    });
  });

  it('spawns particles within the visible width on high density screens', () => {
    const ctx = { canvas: { ...mockCtx.canvas, width: window.innerWidth * 3 } };
    const { particlesArray } = new StreamEmitter(ctx);

    particlesArray.forEach(({ position }) => {
      expect(position.x).toBeLessThan(window.innerWidth);
    });
  });

  it('adds the same amount of particles on every refresh rate', () => {
    const at60fps = new StreamEmitter(mockCtx);
    const at240fps = new StreamEmitter(mockCtx);

    for (let i = 0; i < 10; i += 1) at60fps.addNewParticlesToStream(1);
    for (let i = 0; i < 40; i += 1) at240fps.addNewParticlesToStream(0.25);

    expect(at60fps.particlesArray).toHaveLength(140);
    expect(at240fps.particlesArray).toHaveLength(140);
  });
});
