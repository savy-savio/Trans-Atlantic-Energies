/** Typed start and end states for the "draw the line" SVG animations.
 *  Cast because some framer-motion and React type combinations reject `pathLength`. */
export const drawStart = { pathLength: 0 } as never
export const drawEnd = { pathLength: 1 } as never