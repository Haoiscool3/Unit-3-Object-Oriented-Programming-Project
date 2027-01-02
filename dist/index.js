import { Floor } from './Floor.js';
import { ImageLoader } from './ImageLoader.js';
import { FireController } from './FireController.js';
import { SmokeController } from './SmokeController.js';
import { Point } from './Point.js';
// grab the canvas and rendering context from the view
let canvas = document.getElementById('game-canvas');
canvas.width = canvas.clientWidth;
canvas.height = canvas.clientHeight;
let ctx = canvas.getContext('2d');
let drawables = [];
const imageLoader = new ImageLoader([
    Floor.BACKGROUNDNAME
]);
const floor = new Floor(imageLoader, canvas);
drawables.push(floor);
// Place the fire in the horizontal center of the canvas, resting on floor.getY()
const fireOrigin = new Point(canvas.width / 2, floor.getY());
const smokeController = new SmokeController(fireOrigin);
const fireController = new FireController(fireOrigin);
// Draw smoke behind the fire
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
//# sourceMappingURL=index.js.map