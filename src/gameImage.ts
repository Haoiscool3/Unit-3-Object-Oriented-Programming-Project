import { Drawable } from "./Drawable.js";
import { ImageLoader } from "./ImageLoader.js";
import { IPoint } from "./IPoint.js";

export class GameImage implements Drawable {
    private _img : HTMLImageElement;
    private _filename : string;
    private _xy : IPoint;
    private _width : number;
    private _height : number;

    public constructor(filename : string, imageLoader : ImageLoader, xy : IPoint, 
        width : number, height : number) {
        
        // see if the image is already loaded
        let imageLoaded : HTMLImageElement | null = imageLoader.getImage(filename);
        
        // if image was not loaded try to load it here -- should not happen ideally
        if ( imageLoaded == null) {
            this._img = new Image();
            this._img.src = filename;
        }
        // assign this game image as the one from the image loader
        else {
            this._img = imageLoaded;
        }

        this._filename = filename;
        this._width = width;
        this._height = height;
        this._xy = xy;
    }

    public get img() : HTMLImageElement {
        return this._img;
    }

    public get filename() : string {
        return this._filename;
    }

    public get width() : number {
        return this._width;
    }

    public get height() : number {
        return this._height;
    }

    /** Get the top-left corner of this GameImage. */
    public get xy() : IPoint {
        return this._xy;
    }

    public draw(canvas : HTMLCanvasElement, ctx : CanvasRenderingContext2D) : void {

        if ( this._img.complete ) {
            ctx.drawImage(this._img, this._xy.x, this._xy.y, this._width, this._height);
        }
    }
}