// src/models/Vector.js
var e = class {
	constructor(e, t) {
		this.x = e, this.y = t;
	}
	add({ x: e, y: t }, n = 1) {
		return this.x += e * n, this.y += t * n, this;
	}
	multiply(e) {
		return this.x *= e, this.y *= e, this;
	}
	asArray() {
		return [this.x, this.y];
	}
}, 
// src/utils/colors.js
t = [
	"#fce18a",
	"#ff726d",
	"#b48def",
	"#f4306d",
	"#3aaab8",
	"#38ba9e",
	"#bb3d72",
	"#006ded"
];
function n() {
	return Math.random() * Math.PI * 2;
}
function r(e = 1) {
	return Math.round(Math.random() * e);
}
// src/ConfettiParticle.js
var i = class {
	constructor(r, i = 0, a = 0) {
		this.sqWidth = 20, this.sqHeight = 20, this.rotationDegree = 0, this.substractWidth = !0, this.deltaTime = .016, this.color = t[Math.floor(Math.random() * t.length)], this.gravity = new e(0, 9.8), this.ctx = r, this.position = new e(i, a), this.velocity = new e(Math.sin(n()) * Math.random() * 500, Math.cos(n()) * Math.random() * 500);
	}
	get inViewport() {
		return this.position.y < this.ctx.canvas.scrollHeight;
	}
	draw(e = 1) {
		if (this.inViewport) {
			this.updateParticle(e);
			let t = this.position.x + this.sqWidth / 2, n = this.position.y + this.sqHeight / 2;
			this.ctx.save(), this.ctx.translate(t, n), this.ctx.rotate(this.rotationDegree * Math.PI / 180), this.ctx.translate(-t, -n), this.ctx.fillStyle = this.color, this.ctx.fillRect(this.position.x, this.position.y, this.sqWidth, this.sqHeight), this.ctx.restore();
		}
	}
	updateParticle(e = 1) {
		this.updateRotation(r(15) * e), this.updateSubtractWidth(), this.updateSqWidth(e), this.updatePosition(e);
	}
	updatePosition(e = 1) {
		this.position.add(this.velocity, this.deltaTime * e), this.velocity.add(this.gravity, e).multiply(.99 ** e);
	}
	updateRotation(e) {
		this.rotationDegree += e;
	}
	updateSubtractWidth() {
		this.sqWidth <= -20 && (this.substractWidth = !1), this.sqWidth >= 20 && (this.substractWidth = !0);
	}
	updateSqWidth(e = 1) {
		let t = r(5) * e;
		this.sqWidth += this.substractWidth ? -t : t;
	}
}, 
// src/emitters/BaseEmitter.js
a = class {
	particlesArray = [];
	particlesAmount = 200;
	shouldRender = !0;
	get isDoneRendering() {
		return this.particlesArray.length === 0;
	}
	stopDrawing() {
		this.shouldRender = !1;
	}
	startDrawing() {
		this.shouldRender = !0;
	}
	drawConfetti(e = 1) {
		let t = 0;
		this.particlesArray.forEach((n) => {
			n.inViewport && (n.draw(e), this.particlesArray[t] = n, t += 1);
		}), this.particlesArray.length = t;
	}
}, 
// src/emitters/BurstEmitter.js
o = class extends a {
	constructor(e, t, n) {
		super();
		for (let r = 0; r < this.particlesAmount; r += 1) this.particlesArray.push(new i(e, t, n));
	}
}, 
// src/emitters/StreamEmitter.js
s = 4, c = class e extends a {
	pendingParticles = 0;
	constructor(e) {
		super(), this.ctx = e, this.addParticles(this.particlesAmount / 2);
	}
	get isDoneRendering() {
		return !this.shouldRender && super.isDoneRendering;
	}
	static get randomX() {
		return Math.floor(Math.random() * window.innerWidth);
	}
	drawConfetti(e = 1) {
		this.shouldRender && this.addNewParticlesToStream(e), super.drawConfetti(e);
	}
	addNewParticlesToStream(e = 1) {
		this.pendingParticles += s * e;
		let t = Math.floor(this.pendingParticles);
		this.pendingParticles -= t, this.addParticles(t);
	}
	addParticles(t) {
		for (let n = 0; n < t; n += 1) this.particlesArray.push(new i(this.ctx, e.randomX, -10));
	}
}, 
// src/Canfetti.js
l = 1e3 / 60, u = 3, d = class {
	constructor({ canvasId: e = "canfetti" } = {}) {
		if (this.canvas = document.getElementById(e), !this.canvas) throw Error(`Canfetti: no canvas found with id "${e}"`);
		this.canvasSize = {
			width: 0,
			height: 0
		}, this.ctx = this.canvas.getContext("2d"), this.emitters = [], this.isStreaming = !1, this.frameId = null, this.lastFrameTime = null, this.setCanvasSize(), window.addEventListener("resize", this.setCanvasSize);
	}
	setCanvasSize = () => {
		let e = window.devicePixelRatio, t = window.innerWidth * e, n = window.innerHeight * e;
		this.canvasSize = {
			width: t,
			height: n
		}, this.canvas.setAttribute("width", `${t}`), this.canvas.setAttribute("height", `${n}`), this.ctx.scale(e, e);
	};
	toggleStream = () => this.isStreaming ? this.stopStream() : this.startStream();
	startStream = () => (this.isStreaming = !0, this.addEmitter(new c(this.ctx)), this);
	stopStream = () => (this.emitters.forEach((e) => e.stopDrawing()), this.isStreaming = !1, this);
	startBurst = () => (window.addEventListener("click", this.addBurstEmitter), this);
	stopBurst = () => (window.removeEventListener("click", this.addBurstEmitter), this);
	destroy = () => {
		this.stopStream(), this.stopBurst(), window.removeEventListener("resize", this.setCanvasSize), window.cancelAnimationFrame(this.frameId), this.emitters = [], this.frameId = null, this.lastFrameTime = null, this.clearCanvas();
	};
	addBurstEmitter = ({ clientX: e, clientY: t }) => {
		this.addEmitter(new o(this.ctx, e, t));
	};
	addEmitter(e) {
		this.emitters.push(e), this.frameId === null && (this.frameId = window.requestAnimationFrame(this.render));
	}
	render = (e) => {
		let t = this.lastFrameTime === null ? 1 : Math.min((e - this.lastFrameTime) / l, u);
		this.clearCanvas(), this.emitters.forEach((e) => e.drawConfetti(t)), this.emitters = this.emitters.filter((e) => !e.isDoneRendering), this.emitters.length ? (this.lastFrameTime = e, this.frameId = window.requestAnimationFrame(this.render)) : (this.lastFrameTime = null, this.frameId = null);
	};
	clearCanvas() {
		let { width: e, height: t } = this.canvasSize;
		this.ctx.clearRect(0, 0, e, t);
	}
};
export { d as default };
