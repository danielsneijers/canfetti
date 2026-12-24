import Vector from './models/Vector';
import { randomColor } from './utils/colors';
import {
  degreeToRadian,
  randomCircumference,
  randomNumberBetween0andX,
} from './utils/math';

export default class ConfettiParticle {
  constructor(ctx, x = 0, y = 0) {
    this.sqWidth = 20;
    this.sqHeight = 20;
    this.rotationDegree = 0;
    this.substractWidth = true;
    this.deltaTime = 0.016;
    this.color = randomColor();
    this.gravity = new Vector(0, 9.8);

    this.ctx = ctx;
    this.position = new Vector(x, y);
    this.velocity = new Vector(
      Math.sin(randomCircumference()) * Math.random() * 500,
      Math.cos(randomCircumference()) * Math.random() * 500,
    );
  }

  get inViewport() {
    return this.position.y < this.ctx.canvas.scrollHeight;
  }

  draw(frames = 1) {
    if (this.inViewport) {
      this.updateParticle(frames);

      const centerX = this.position.x + this.sqWidth / 2;
      const centerY = this.position.y + this.sqHeight / 2;

      this.ctx.save();

      this.ctx.translate(centerX, centerY);
      this.ctx.rotate(degreeToRadian(this.rotationDegree));
      this.ctx.translate(-centerX, -centerY);

      this.ctx.fillStyle = this.color;
      this.ctx.fillRect(
        this.position.x,
        this.position.y,
        this.sqWidth,
        this.sqHeight,
      );

      this.ctx.restore();
    }
  }

  updateParticle(frames = 1) {
    this.updateRotation(randomNumberBetween0andX(15) * frames);
    this.updateSubtractWidth();
    this.updateSqWidth(frames);
    this.updatePosition(frames);
  }

  // Runs for every particle on every frame, so avoid allocating objects here
  updatePosition(frames = 1) {
    this.position.add(this.velocity, this.deltaTime * frames);
    this.velocity.add(this.gravity, frames).multiply(0.99 ** frames);
  }

  updateRotation(increment) {
    this.rotationDegree += increment;
  }

  updateSubtractWidth() {
    if (this.sqWidth <= -20) {
      this.substractWidth = false;
    }

    if (this.sqWidth >= 20) {
      this.substractWidth = true;
    }
  }

  updateSqWidth(frames = 1) {
    const change = randomNumberBetween0andX(5) * frames;

    this.sqWidth += this.substractWidth ? -change : change;
  }
}
