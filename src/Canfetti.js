import BurstEmitter from './emitters/BurstEmitter';
import StreamEmitter from './emitters/StreamEmitter';

// The animation is tuned for 60fps, `frames` expresses elapsed time in 60fps frames
const FRAME_DURATION = 1000 / 60;
// Prevents confetti from jumping after a long pause, like a tab in the background
const MAX_FRAMES = 3;

class Canfetti {
  constructor({ canvasId = 'canfetti' } = {}) {
    this.canvas = document.getElementById(canvasId);

    if (!this.canvas) {
      throw new Error(`Canfetti: no canvas found with id "${canvasId}"`);
    }

    this.canvasSize = { width: 0, height: 0 };
    this.ctx = this.canvas.getContext('2d');
    this.emitters = [];
    this.isStreaming = false;
    this.frameId = null;
    this.lastFrameTime = null;

    this.setCanvasSize();
    window.addEventListener('resize', this.setCanvasSize);
  }

  setCanvasSize = () => {
    const pixelRatio = window.devicePixelRatio;
    const width = window.innerWidth * pixelRatio;
    const height = window.innerHeight * pixelRatio;

    this.canvasSize = { width, height };
    this.canvas.setAttribute('width', `${width}`);
    this.canvas.setAttribute('height', `${height}`);
    this.ctx.scale(pixelRatio, pixelRatio);
  };

  toggleStream = () =>
    this.isStreaming ? this.stopStream() : this.startStream();

  startStream = () => {
    this.isStreaming = true;
    this.addEmitter(new StreamEmitter(this.ctx));

    return this;
  };

  stopStream = () => {
    this.emitters.forEach((emitter) => emitter.stopDrawing());
    this.isStreaming = false;

    return this;
  };

  startBurst = () => {
    window.addEventListener('click', this.addBurstEmitter);

    return this;
  };

  stopBurst = () => {
    window.removeEventListener('click', this.addBurstEmitter);

    return this;
  };

  destroy = () => {
    this.stopStream();
    this.stopBurst();
    window.removeEventListener('resize', this.setCanvasSize);
    window.cancelAnimationFrame(this.frameId);

    this.emitters = [];
    this.frameId = null;
    this.lastFrameTime = null;
    this.clearCanvas();
  };

  addBurstEmitter = ({ clientX, clientY }) => {
    this.addEmitter(new BurstEmitter(this.ctx, clientX, clientY));
  };

  addEmitter(emitter) {
    this.emitters.push(emitter);

    if (this.frameId === null) {
      this.frameId = window.requestAnimationFrame(this.render);
    }
  }

  render = (now) => {
    const frames =
      this.lastFrameTime === null
        ? 1
        : Math.min((now - this.lastFrameTime) / FRAME_DURATION, MAX_FRAMES);

    this.clearCanvas();
    this.emitters.forEach((emitter) => emitter.drawConfetti(frames));
    this.emitters = this.emitters.filter((emitter) => !emitter.isDoneRendering);

    if (this.emitters.length) {
      this.lastFrameTime = now;
      this.frameId = window.requestAnimationFrame(this.render);
    } else {
      this.lastFrameTime = null;
      this.frameId = null;
    }
  };

  clearCanvas() {
    const { width, height } = this.canvasSize;

    this.ctx.clearRect(0, 0, width, height);
  }
}

export default Canfetti;
