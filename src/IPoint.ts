/** A point in 2D space. */
export interface IPoint {
    /** x-value */
    x : number;

    /** y-value */
    y : number;

    /** Calculates the distance to another point. */
    calculateDistance(p2 : IPoint) : number;
}