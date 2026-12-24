import { beforeEach, describe, expect, it, vi } from 'vitest';
import BaseEmitter from '../BaseEmitter';

const createParticle = (inViewport) => ({ inViewport, draw: vi.fn() });

describe('BaseEmitter', () => {
  let visible;
  let hidden;
  let baseEmitter;

  beforeEach(() => {
    visible = [createParticle(true), createParticle(true)];
    hidden = [createParticle(false), createParticle(false)];

    baseEmitter = new BaseEmitter();
    baseEmitter.particlesArray = [hidden[0], visible[0], hidden[1], visible[1]];
  });

  describe('drawConfetti', () => {
    it('only draws particles in the viewport', () => {
      baseEmitter.drawConfetti(2);

      visible.forEach(({ draw }) => {
        expect(draw).toHaveBeenCalledWith(2);
      });
      hidden.forEach(({ draw }) => {
        expect(draw).not.toHaveBeenCalled();
      });
    });

    it('removes particles that left the viewport', () => {
      baseEmitter.drawConfetti();

      expect(baseEmitter.particlesArray).toEqual(visible);
    });
  });

  describe('isDoneRendering', () => {
    it('is false while there are particles left', () => {
      baseEmitter.drawConfetti();

      expect(baseEmitter.isDoneRendering).toBe(false);
    });

    it('is true when all particles left the viewport', () => {
      baseEmitter.particlesArray = hidden;
      baseEmitter.drawConfetti();

      expect(baseEmitter.isDoneRendering).toBe(true);
    });
  });
});
