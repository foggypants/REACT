export const COLS = 80;
export const ROWS = 60;
export const CELL_SIZE = 8;

export const CELL_EMPTY = 0;
export const CELL_ALIVE = 1;
export const CELL_FOOD = 2;
export const CELL_BARRIER = 3;

export const DEFAULT_SPECIES = {
  initialEnergy: 100,
  replicationCost: 60,
  maxLifespanTicks: 200,
  mutationRate: 0.05,
  speed: 1,
  attackRating: 0.3,
};

export const CELL_COLORS = {
  [CELL_EMPTY]: "#0a0a0f",
  [CELL_ALIVE]: null,
  [CELL_FOOD]: "#1a6b2a",
  [CELL_BARRIER]: "#3a2a1a",
};
