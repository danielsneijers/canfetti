import ConfettiParticle from '../ConfettiParticle';
import BaseEmitter from './BaseEmitter';

const PARTICLES_PER_FRAME = 4;

export default class StreamEmitter extends BaseEmitter {
  pendingParticles = 0;

  constructor(ctx) {
    super();

    this.ctx = ctx;
    this.addParticles(this.particlesAmount / 2);
  }

  get isDoneRendering() {
    return !this.shouldRender && super.isDoneRendering;
  }

  // Particles are positioned in CSS pixels, canvas.width is in device pixels
  static get randomX() {
    return Math.floor(Math.random() * window.innerWidth);
  }

  drawConfetti(frames = 1) {
    if (this.shouldRender) {
      this.addNewParticlesToStream(frames);
    }

    super.drawConfetti(frames);
  }

  addNewParticlesToStream(frames = 1) {
    // Carry over fractions, so the stream is as dense on every refresh rate
    this.pendingParticles += PARTICLES_PER_FRAME * frames;
    const amount = Math.floor(this.pendingParticles);

    this.pendingParticles -= amount;
    this.addParticles(amount);
  }

  addParticles(amount) {
    for (let i = 0; i < amount; i += 1) {
      this.particlesArray.push(
        new ConfettiParticle(this.ctx, StreamEmitter.randomX, -10),
      );
    }
  }
}
