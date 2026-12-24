import {
  afterAll,
  afterEach,
  beforeAll,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from 'vitest';
import Canfetti from '../Canfetti';

const mockCtx = {
  save: vi.fn(),
  scale: vi.fn(),
  clearRect: vi.fn(),
  translate: vi.fn(),
  rotate: vi.fn(),
  fillStyle: '#fff',
  fillRect: vi.fn(),
  restore: vi.fn(),
  canvas: {
    scrollHeight: 100,
  },
};

const mockCanvas = {
  getContext: vi.fn(() => mockCtx),
  setAttribute: vi.fn(),
};

describe('Canfetti', () => {
  let confetti;
  let getElementSpy;
  let eventListenerSpy;
  let frameCallbacks;
  let now;

  const nextFrame = (elapsed = 1000 / 60) => {
    const callbacks = frameCallbacks;

    now += elapsed;
    frameCallbacks = [];
    callbacks.forEach((callback) => callback(now));
  };

  const click = () => {
    window.dispatchEvent(new MouseEvent('click', { clientX: 10, clientY: 10 }));
  };

  const moveOutOfViewport = (emitter) => {
    emitter.particlesArray.forEach((particle) => {
      particle.position.y = 9999;
    });
  };

  beforeAll(() => {
    getElementSpy = vi
      .spyOn(document, 'getElementById')
      .mockImplementation(() => mockCanvas);

    eventListenerSpy = vi.spyOn(window, 'addEventListener');
  });

  beforeEach(() => {
    eventListenerSpy.mockClear();
    mockCanvas.setAttribute.mockClear();

    now = 0;
    frameCallbacks = [];
    window.requestAnimationFrame = vi.fn((callback) => {
      frameCallbacks.push(callback);
      return frameCallbacks.length;
    });
    window.cancelAnimationFrame = vi.fn(() => {
      frameCallbacks = [];
    });

    confetti = new Canfetti();
  });

  afterEach(() => {
    confetti.destroy();
  });

  afterAll(() => {
    getElementSpy.mockRestore();
    eventListenerSpy.mockRestore();
  });

  it('sets canvas size and resolution on init', () => {
    expect(mockCanvas.setAttribute).toHaveBeenCalledTimes(2);
    expect(mockCtx.scale).toHaveBeenCalled();
  });

  it('resizes on window resizes', () => {
    expect(eventListenerSpy).toHaveBeenCalledWith(
      'resize',
      confetti.setCanvasSize,
    );
  });

  describe('setCanvasSize', () => {
    it('sets canvas size and resolution', () => {
      mockCanvas.setAttribute.mockClear();
      mockCtx.scale.mockClear();

      expect(mockCanvas.setAttribute).not.toHaveBeenCalled();
      expect(mockCtx.scale).not.toHaveBeenCalled();

      confetti.setCanvasSize();

      expect(mockCanvas.setAttribute).toHaveBeenCalledTimes(2);
      expect(mockCtx.scale).toHaveBeenCalled();
    });
  });

  it('throws a helpful error if the canvas does not exist', () => {
    getElementSpy.mockImplementationOnce(() => null);

    expect(() => new Canfetti({ canvasId: 'nope' })).toThrow(
      'no canvas found with id "nope"',
    );
  });

  it('allows chaining of all methods', () => {
    expect(confetti.startStream()).toBe(confetti);
    expect(confetti.stopStream()).toBe(confetti);
    expect(confetti.toggleStream()).toBe(confetti);
    expect(confetti.toggleStream()).toBe(confetti);
    expect(confetti.startBurst()).toBe(confetti);
    expect(confetti.stopBurst()).toBe(confetti);
  });

  describe('stream', () => {
    it('keeps animating until stopped and all confetti is gone', () => {
      confetti.startStream();
      nextFrame();
      moveOutOfViewport(confetti.emitters[0]);
      nextFrame();
      expect(confetti.emitters).toHaveLength(1);

      confetti.stopStream();
      moveOutOfViewport(confetti.emitters[0]);
      nextFrame();
      expect(confetti.emitters).toHaveLength(0);
      expect(frameCallbacks).toHaveLength(0);
    });

    it('can be restarted after the animation has ended', () => {
      confetti.startStream().stopStream();
      moveOutOfViewport(confetti.emitters[0]);
      nextFrame();
      expect(frameCallbacks).toHaveLength(0);

      confetti.startStream();
      expect(frameCallbacks).toHaveLength(1);
    });
  });

  describe('burst', () => {
    it('only adds bursts on click while enabled', () => {
      click();
      expect(confetti.emitters).toHaveLength(0);

      confetti.startBurst();
      click();
      expect(confetti.emitters).toHaveLength(1);

      confetti.stopBurst();
      click();
      expect(confetti.emitters).toHaveLength(1);
    });

    it('draws the other emitters when one is removed', () => {
      confetti.startBurst();
      click();
      click();

      const [first, second] = confetti.emitters;
      const drawSpy = vi.spyOn(second, 'drawConfetti');

      nextFrame();
      moveOutOfViewport(first);
      nextFrame();
      nextFrame();

      expect(confetti.emitters).toEqual([second]);
      expect(drawSpy).toHaveBeenCalledTimes(3);
    });

    it('never runs more than one animation loop', () => {
      confetti.startBurst();
      click();
      nextFrame();
      moveOutOfViewport(confetti.emitters[0]);
      click();
      nextFrame();
      click();

      expect(frameCallbacks).toHaveLength(1);
    });
  });

  describe('timing', () => {
    it('passes elapsed time in 60fps frames, capped after a pause', () => {
      confetti.startStream();
      const drawSpy = vi.spyOn(confetti.emitters[0], 'drawConfetti');

      nextFrame();
      nextFrame(1000 / 120);
      nextFrame(5000);

      const frames = drawSpy.mock.calls.map(([arg]) => arg);
      expect(frames[0]).toBe(1);
      expect(frames[1]).toBeCloseTo(0.5);
      expect(frames[2]).toBe(3);
    });
  });

  describe('destroy', () => {
    it('stops the animation and removes all listeners', () => {
      confetti.startBurst().startStream();
      confetti.destroy();
      mockCanvas.setAttribute.mockClear();

      click();
      window.dispatchEvent(new Event('resize'));

      expect(confetti.emitters).toHaveLength(0);
      expect(frameCallbacks).toHaveLength(0);
      expect(mockCanvas.setAttribute).not.toHaveBeenCalled();
    });
  });
});
