export class Particles implements Drawable {
    private _particles : Point[] = []
    private _source : Point;

    constructor(x : number, y : number) {
        this._source = new Point(x, y);

        for ( let i = 0; i < 10; i++) {
            let particleX : number 
                = Math.floor(Math.random() * (40 - -40)) - 40 + x;
            let particleY : number 
                = Math.floor(Math.random() * (40 - -40)) - 40 + y;
            
            this._particles.push(new Point(particleX, particleY));
        }
    }

    /** Draw all particles in this system */
    draw(canvas : HTMLCanvasElement, ctx : CanvasRenderingContext2D) : void {
        // tell each particle in this particle array to draw itself
        for ( let i = 0; i < this._particles.length; i++) {
            this._particles[i]!.draw(canvas, ctx);
        }
    }

}