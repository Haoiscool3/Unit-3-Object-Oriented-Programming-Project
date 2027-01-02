import { IPoint } from "./IPoint.js";
import { Drawable } from "./Drawable.js";

// A point in 2D space.
export class Point implements IPoint {
    x: number;
    y: number;
    radius : number;
    colour : string;
 
    public constructor (x : number, y : number) {
        // Initializes a new instance of the Point class.
        this.x = x;
        this.y = y;
        this.radius = 2;
        this.colour = 'black';  
    }

    // A straight line distance calculation between 2 points.
    calculateDistance(p2: IPoint): number {
        return ((this.x - p2.x) ** 2 + (this.y - p2.y) ** 2) ** (0.5);
    }

    // Draws the point on the canvas.
    draw(canvas : HTMLCanvasElement, ctx : CanvasRenderingContext2D) : void {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, 2 * Math.PI);
        ctx.fillStyle = this.colour;
        ctx.fill();
    }

}