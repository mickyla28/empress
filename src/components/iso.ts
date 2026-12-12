// Isometric helpers (30°). A block is described by the centre of its top face (cx, cy),
// edge length s and height t. Returns SVG point strings for the three visible faces.
export function block(cx: number, cy: number, s: number, t: number) {
  const w = 0.866 * s, h = 0.5 * s;
  const pts = (a: number[][]) => a.map((p) => p.join(",")).join(" ");
  return {
    top: pts([[cx, cy - h], [cx + w, cy], [cx, cy + h], [cx - w, cy]]),
    left: pts([[cx - w, cy], [cx, cy + h], [cx, cy + h + t], [cx - w, cy + t]]),
    right: pts([[cx, cy + h], [cx + w, cy], [cx + w, cy + t], [cx, cy + h + t]]),
  };
}

// Maps flat drawing onto the top face of a block (for text or marks lying on it).
export const ON_TOP = (x: number, y: number) => `matrix(0.866 0.5 -0.866 0.5 ${x} ${y})`;
// Maps flat drawing onto a vertical plane running along the iso x-axis.
export const ON_WALL = (x: number, y: number) => `matrix(0.866 0.5 0 1 ${x} ${y})`;
