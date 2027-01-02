import { Drawable } from './Drawable.ts';
import { Floor } from './Floor.ts';
import { ImageLoader } from './ImageLoader.ts';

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
