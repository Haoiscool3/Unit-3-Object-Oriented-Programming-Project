<<<<<<< HEAD
export interface Drawable {
=======
/**
 * Interface for all game objects that can be drawn on the HTML Canvas.
 * Part of the Controller for the HTML web browser view/user interface.
 */
export interface Drawable {
    /**
     * Use to draw a game object on an HTMLCanvas
     */
>>>>>>> 3bcde516e936ef4aec1fe59baf795eced10917b8
    draw ( canvas : HTMLCanvasElement, ctx : CanvasRenderingContext2D) : void;
}