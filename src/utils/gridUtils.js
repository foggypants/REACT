import {
  ROWS, COLS, CELL_EMPTY, CELL_ALIVE,
  CELL_COLORS, DEFAULT_SPECIES,
} from "./constants";

export function createEmptyGrid() {
  return new Array(ROWS).fill(null).map(() =>
    new Array(COLS).fill(null).map(() => ({
      type: CELL_EMPTY,
      energy: 0,
      age: 0,
      mutationRate: DEFAULT_SPECIES.mutationRate,
      speed: DEFAULT_SPECIES.speed,
      attackRating: DEFAULT_SPECIES.attackRating,
      hue: 200,
    }))
  );
}

export function cloneGrid(grid) {
  return grid.map(row => row.map(cell => ({ ...cell })));
}

export function getMooreNeighbors(grid, row, col) {
  const neighbors = [];
  for (let dr = -1; dr <= 1; dr++) {
    for (let dc = -1; dc <= 1; dc++) {
      if (dr === 0 && dc === 0) continue;
      const nr = row + dr;
      const nc = col + dc;
      if (nr >= 0 && nr < ROWS && nc >= 0 && nc < COLS) {
        neighbors.push({ cell: grid[nr][nc], row: nr, col: nc });
      }
    }
  }
  return neighbors;
}

export function getCellColor(cell) {
  if (cell.type !== CELL_ALIVE) return CELL_COLORS[cell.type];
  return `hsl(${cell.hue}, 80%, ${40 + cell.energy * 0.15}%)`;
}

export function drawGrid(canvas, grid) {
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      ctx.fillStyle = getCellColor(grid[r][c]);
      ctx.fillRect(c * 8, r * 8, 7, 7);
    }
  }
}
