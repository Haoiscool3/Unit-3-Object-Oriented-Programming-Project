/** A point in 2D space. */
export interface IPoint {
    /** x-value */
    x : number;

    /** y-value */
    y : number;

    /** A straight line distance calculation between 2 points. */
    calculateDistance(p2 : IPoint) : number;
}