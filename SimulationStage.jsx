import { useCallback } from "react";
import { COLS, ROWS, CELL_SIZE } from "../utils/constants";
import { styles } from "./styles";

export function SimulationStage({ canvasRef, onCanvasInteract }) {
  const handleMouseDown = useCallback((e) => {
    onCanvasInteract(e);
  }, [onCanvasInteract]);

  const handleMouseMove = useCallback((e) => {
    if (e.buttons === 1) onCanvasInteract(e);
  }, [onCanvasInteract]);

  return (
    <div style={styles.stageWrapper}>
      <canvas
        ref={canvasRef}
        width={COLS * CELL_SIZE}
        height={ROWS * CELL_SIZE}
        style={styles.canvas}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
      />
    </div>
  );
}
