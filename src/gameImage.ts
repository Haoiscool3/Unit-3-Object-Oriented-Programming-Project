import { Drawable } from "./Drawable.js";
import { ImageLoader } from "./ImageLoader.js";
import { Point } from "./Point.js";

export class GameImage implements Drawable {
    private _filename: string;
    private _imageLoader: ImageLoader;
    private _position: Point;
    private _width: number;
    private _height: number;

    public constructor(
        filename: string,
        imageLoader: ImageLoader,
        position: Point,
        width: number,
        height: number
    ) {
        this._filename = filename;
        this._imageLoader = imageLoader;
        this._position = position;
        this._width = width;
        this._height = height;
    }

    public getXY() : Point { return this._position; }
    public getWidth() : number { return this._width; }
    public getHeight() : number { return this._height; }

    public draw(canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D): void {
        const image = this._imageLoader.getImage(this._filename);

        if (image !== null) {
            ctx.drawImage(
                image,
                this._position.x,
                this._position.y,
                this._width,
                this._height
            );
        }
    }
}
