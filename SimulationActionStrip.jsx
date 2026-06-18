import { styles } from "./styles";

export function SimulationActionStrip({
  isRunning, onStart, onStop, onStep,
  onInjectSpecies, onPurge, speed, onSpeedChange,
}) {
  return (
    <div style={styles.actionStrip}>
      <button style={styles.btn} onClick={isRunning ? onStop : onStart}>
        {isRunning ? "Pause Evolution" : "Begin Evolution Loop"}
      </button>
      <button style={styles.btn} onClick={onStep} disabled={isRunning}>
        Advance Single Generation
      </button>
      <button style={styles.btn} onClick={onInjectSpecies}>
        Inject Random Species
      </button>
      <button style={{ ...styles.btn, ...styles.btnDanger }} onClick={onPurge}>
        Purge Ecosystem Canvas
      </button>
      <div style={styles.sliderRow}>
        <label style={styles.label}>Simulation Speed: {speed} Hz</label>
        <input
          type="range"
          min={1}
          max={30}
          value={speed}
          onChange={e => onSpeedChange(Number(e.target.value))}
          style={styles.slider}
        />
      </div>
    </div>
  );
}
