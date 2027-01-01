import { Drawable } from "./Drawable.js";
import { GameImage } from "./GameImage.js";
import { ImageLoader } from "./ImageLoader.js";
import { Point } from "./Point.js";



export class Floor implements Drawable {
    public static readonly BACKGROUNDNAME = './assets/bg.loop.png';
    private _y : number;
    private _view : GameImage;
    
    public constructor(imageLoader : ImageLoader, canvas : HTMLCanvasElement){
        this._view = new GameImage(Floor.BACKGROUNDNAME, imageLoader, new Point(0, 0), canvas.width, canvas.height);

        // The floor aka the dark strip on the floor starts at 438 pixels down the 488 pxiel tall picture
        this._y = canvas.height * 438 / 488
    }

    public getY() : number { return this._y; }

    public draw(canvas : HTMLCanvasElement, ctx : CanvasRenderingContext2D) : void {
        this._view.draw(canvas, ctx);
    }
}