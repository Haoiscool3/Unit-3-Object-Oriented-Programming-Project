import { Drawable } from './Drawable.js';
import { Floor } from './Floor.js';
import { ImageLoader } from './ImageLoader.js';
import { FireController } from './FireController.js';
import { SmokeController } from './SmokeController.js';
import { Point } from './Point.js';

// grab the canvas and rendering context from the view
let canvas : HTMLCanvasElement = document.getElementById(`game-canvas`) as HTMLCanvasElement;

canvas.width = canvas.clientWidth;
canvas.height = canvas.clientHeight;

let ctx : CanvasRenderingContext2D  = canvas.getContext('2d') as CanvasRenderingContext2D;

let drawables : Drawable[] = [];

const imageLoader = new ImageLoader([
    Floor.BACKGROUNDNAME
]);

const floor = new Floor(imageLoader, canvas);
drawables.push(floor);

const fireOrigin = new Point(canvas.width / 2, floor.getY());
const smokeController = new SmokeController(fireOrigin);
const fireController = new FireController(fireOrigin);
drawables.push(smokeController);
drawables.push(fireController);

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (imageLoader.complete) {
        for (const drawable of drawables) {
            drawable.draw(canvas, ctx);
        }
    }

    requestAnimationFrame(draw);
}

requestAnimationFrame(draw);
