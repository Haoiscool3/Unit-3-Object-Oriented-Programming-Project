export class Stats {
    _total = 0;
    count(controllers) {
        this._total = 0;
        for (let i = 0; i < controllers.length; i++) {
            this._total += controllers[i].getParticleCount();
        }
    }
    draw(canvas, ctx) {
        ctx.fillStyle = 'black';
        ctx.font = '14px sans-serif';
        ctx.fillText(`Total amount of Particles: ${this._total}`, canvas.width - 120, 20);
    }
}
//# sourceMappingURL=Stats.js.map