export default class BaseEmitter {
  particlesArray = [];

  particlesAmount = 200;

  shouldRender = true;

  get isDoneRendering() {
    return this.particlesArray.length === 0;
  }

  stopDrawing() {
    this.shouldRender = false;
  }

  startDrawing() {
    this.shouldRender = true;
  }

  drawConfetti(frames = 1) {
    let visible = 0;

    // Drop particles that left the viewport, in place to avoid a new array every frame
    this.particlesArray.forEach((particle) => {
      if (particle.inViewport) {
        particle.draw(frames);
        this.particlesArray[visible] = particle;
        visible += 1;
      }
    });

    this.particlesArray.length = visible;
  }
}
