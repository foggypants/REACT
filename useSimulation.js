import { useState, useEffect, useRef, useCallback } from "react";
import { DEFAULT_SPECIES, CELL_ALIVE, CELL_FOOD, CELL_BARRIER, CELL_EMPTY } from "../utils/constants";
import { createEmptyGrid, cloneGrid, drawGrid } from "../utils/gridUtils";
import { applyEvolutionRules } from "../utils/evolutionEngine";

export function useSimulation(canvasRef) {
  const [grid, setGrid] = useState(createEmptyGrid);
  const [isRunning, setIsRunning] = useState(false);
  const [generation, setGeneration] = useState(0);
  const [stats, setStats] = useState({ totalOrganisms: 0, avgEnergy: 0, mutationSpreads: 0 });
  const [historyLog, setHistoryLog] = useState([]);
  const [speciesParams, setSpeciesParams] = useState({ ...DEFAULT_SPECIES });
  const [speed, setSpeed] = useState(10);
  const [activeTool, setActiveTool] = useState("organism");
  const [showChart, setShowChart] = useState(false);

  const animFrameRef = useRef(null);
  const lastTickRef = useRef(0);
  const speciesParamsRef = useRef(speciesParams);
  speciesParamsRef.current = speciesParams;

  useEffect(() => {
    drawGrid(canvasRef.current, grid);
  }, [grid, canvasRef]);

  const stepGeneration = useCallback(() => {
    setGrid(prev => {
      const { grid: nextGrid, stats: newStats } = applyEvolutionRules(prev, speciesParamsRef.current);
      setStats(newStats);
      setGeneration(g => {
        const nextGen = g + 1;
        setHistoryLog(log => [
          ...log.slice(-200),
          { generation: nextGen, ...newStats },
        ]);
        return nextGen;
      });
      return nextGrid;
    });
  }, []);

  useEffect(() => {
    if (!isRunning) {
      cancelAnimationFrame(animFrameRef.current);
      return;
    }
    const interval = 1000 / speed;
    function tick(timestamp) {
      if (timestamp - lastTickRef.current >= interval) {
        lastTickRef.current = timestamp;
        stepGeneration();
      }
      animFrameRef.current = requestAnimationFrame(tick);
    }
    animFrameRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animFrameRef.current);
  }, [isRunning, speed, stepGeneration]);

  const handleInjectSpecies = useCallback(() => {
    setGrid(prev => {
      const next = cloneGrid(prev);
      const count = 80 + Math.floor(Math.random() * 60);
      for (let i = 0; i < count; i++) {
        const r = Math.floor(Math.random() * 60);
        const c = Math.floor(Math.random() * 80);
        next[r][c] = {
          type: CELL_ALIVE,
          energy: speciesParamsRef.current.initialEnergy,
          age: 0,
          mutationRate: DEFAULT_SPECIES.mutationRate,
          speed: DEFAULT_SPECIES.speed,
          attackRating: DEFAULT_SPECIES.attackRating,
          hue: Math.floor(Math.random() * 360),
        };
      }
      for (let i = 0; i < 200; i++) {
        const r = Math.floor(Math.random() * 60);
        const c = Math.floor(Math.random() * 80);
        if (next[r][c].type === CELL_EMPTY) {
          next[r][c] = { ...createEmptyGrid()[0][0], type: CELL_FOOD };
        }
      }
      return next;
    });
  }, []);

  const handlePurge = useCallback(() => {
    setGrid(createEmptyGrid());
    setGeneration(0);
    setStats({ totalOrganisms: 0, avgEnergy: 0, mutationSpreads: 0 });
    setHistoryLog([]);
    setIsRunning(false);
  }, []);

  const handleCanvasInteract = useCallback((e) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const col = Math.floor((e.clientX - rect.left) / 8);
    const row = Math.floor((e.clientY - rect.top) / 8);
    if (row < 0 || row >= 60 || col < 0 || col >= 80) return;

    setGrid(prev => {
      const next = cloneGrid(prev);
      const tool = activeTool;
      if (tool === "organism") {
        next[row][col] = {
          type: CELL_ALIVE,
          energy: speciesParamsRef.current.initialEnergy,
          age: 0,
          mutationRate: DEFAULT_SPECIES.mutationRate,
          speed: DEFAULT_SPECIES.speed,
          attackRating: DEFAULT_SPECIES.attackRating,
          hue: 200,
        };
      } else if (tool === "food") {
        next[row][col] = { ...createEmptyGrid()[0][0], type: CELL_FOOD };
      } else if (tool === "barrier") {
        next[row][col] = { ...createEmptyGrid()[0][0], type: CELL_BARRIER };
      } else if (tool === "erase") {
        next[row][col] = { ...createEmptyGrid()[0][0], type: CELL_EMPTY };
      }
      return next;
    });
  }, [activeTool, canvasRef]);

  const handleExportCSV = useCallback(() => {
    const header = "generation,totalOrganisms,avgEnergy,mutationSpreads\n";
    const rows = historyLog
      .map(e => `${e.generation},${e.totalOrganisms},${e.avgEnergy},${e.mutationSpreads}`)
      .join("\n");
    const blob = new Blob([header + rows], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "evolution_log.csv";
    a.click();
    URL.revokeObjectURL(url);
  }, [historyLog]);

  return {
    grid,
    isRunning,
    generation,
    stats,
    historyLog,
    speciesParams,
    speed,
    activeTool,
    showChart,
    setIsRunning,
    setSpeciesParams,
    setSpeed,
    setActiveTool,
    setShowChart,
    stepGeneration,
    handleInjectSpecies,
    handlePurge,
    handleCanvasInteract,
    handleExportCSV,
  };
}
