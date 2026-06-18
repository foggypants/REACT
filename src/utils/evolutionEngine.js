import { ROWS, COLS, CELL_ALIVE, CELL_FOOD, CELL_EMPTY } from "./constants";
import { cloneGrid, getMooreNeighbors, createEmptyGrid } from "./gridUtils";

export function applyEvolutionRules(currentGrid, speciesParams) {
  const nextGrid = cloneGrid(currentGrid);
  let totalOrganisms = 0;
  let totalEnergy = 0;
  let mutationEvents = 0;

  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const cell = currentGrid[r][c];

      if (cell.type !== CELL_ALIVE) continue;

      totalOrganisms++;
      const neighbors = getMooreNeighbors(currentGrid, r, c);
      const aliveNeighbors = neighbors.filter(n => n.cell.type === CELL_ALIVE);
      const foodNeighbors = neighbors.filter(n => n.cell.type === CELL_FOOD);

      const energyGain = foodNeighbors.length * 15;
      const energyCost = 1 + aliveNeighbors.length * cell.attackRating * 0.1;
      const newEnergy = cell.energy + energyGain - energyCost;
      const newAge = cell.age + 1;

      if (newEnergy <= 0 || newAge > speciesParams.maxLifespanTicks) {
        nextGrid[r][c] = { ...createEmptyGrid()[0][0], type: CELL_EMPTY };
        continue;
      }

      nextGrid[r][c] = { ...cell, energy: Math.min(newEnergy, 200), age: newAge };
      totalEnergy += newEnergy;

      if (newEnergy >= speciesParams.replicationCost) {
        const emptySlots = neighbors.filter(n => n.cell.type === CELL_EMPTY);
        if (emptySlots.length > 0) {
          const slot = emptySlots[Math.floor(Math.random() * emptySlots.length)];
          const mutated = Math.random() < cell.mutationRate;
          if (mutated) mutationEvents++;

          nextGrid[slot.row][slot.col] = {
            type: CELL_ALIVE,
            energy: speciesParams.initialEnergy,
            age: 0,
            mutationRate: mutated
              ? Math.max(0.01, cell.mutationRate + (Math.random() - 0.5) * 0.02)
              : cell.mutationRate,
            speed: mutated
              ? Math.max(0.1, cell.speed + (Math.random() - 0.5) * 0.1)
              : cell.speed,
            attackRating: mutated
              ? Math.max(0, Math.min(1, cell.attackRating + (Math.random() - 0.5) * 0.05))
              : cell.attackRating,
            hue: mutated
              ? (cell.hue + Math.floor((Math.random() - 0.5) * 30) + 360) % 360
              : cell.hue,
          };
          nextGrid[r][c].energy -= speciesParams.replicationCost * 0.5;
        }
      }
    }
  }

  return {
    grid: nextGrid,
    stats: {
      totalOrganisms,
      avgEnergy: totalOrganisms > 0 ? Math.round(totalEnergy / totalOrganisms) : 0,
      mutationSpreads: mutationEvents,
    },
  };
}
