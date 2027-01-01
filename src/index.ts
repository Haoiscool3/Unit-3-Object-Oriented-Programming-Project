import { Drawable } from './drawable.js';
import { Point } from './Point.js';
import { GameCharacter } from './GameCharacter.js';

// grab the canvas and rendering context from the view
let canvas : HTMLCanvasElement = document.getElementById(`game-canvas`) as HTMLCanvasElement;

canvas.width = canvas.clientWidth;
canvas.height = canvas.clientHeight;

let ctx : CanvasRenderingContext2D  = canvas.getContext('2d') as CanvasRenderingContext2D;

let drawables : Drawable[] = [];