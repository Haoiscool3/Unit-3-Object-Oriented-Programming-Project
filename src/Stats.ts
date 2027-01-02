import { Drawable } from "./Drawable.js";
import { Particles } from "./Particles.js";

export class Stats implements Drawable {
    private _total : number = 0;

    public count(controllers : Particles[]) : void {
        this._total = 0;
        for (let i = 0; i < controllers.length; i++) {
            this._total += controllers[i]!.getParticleCount();
        }
    }

    public draw(canvas : HTMLCanvasElement, ctx : CanvasRenderingContext2D) : void {
        ctx.fillStyle = 'black';
        ctx.font = '14px sans-serif';
        ctx.fillText(`Total amount of Particles: ${this._total}`, canvas.width - 120, 20);
    }
}