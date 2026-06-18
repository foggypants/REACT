import { SimulationActionStrip } from "./SimulationActionStrip";
import { GeneSpliceForm } from "./GeneSpliceForm";
import { styles } from "./styles";

const TOOLS = ["organism", "food", "barrier", "erase"];

export function EcosystemArchitect({
  params, onParamChange,
  isRunning, onStart, onStop, onStep,
  onInjectSpecies, onPurge,
  speed, onSpeedChange,
  activeTool, onToolChange,
  onExport,
}) {
  return (
    <div style={styles.sidebar}>
      <div style={styles.sidebarTitle}>Genetic Architect</div>

      <SimulationActionStrip
        isRunning={isRunning}
        onStart={onStart}
        onStop={onStop}
        onStep={onStep}
        onInjectSpecies={onInjectSpecies}
        onPurge={onPurge}
        speed={speed}
        onSpeedChange={onSpeedChange}
      />

      <GeneSpliceForm params={params} onChange={onParamChange} />

      <div style={styles.section}>
        <div style={styles.sectionTitle}>Brush Tool</div>
        {TOOLS.map(tool => (
          <button
            key={tool}
            style={{ ...styles.btn, ...(activeTool === tool ? styles.btnActive : {}) }}
            onClick={() => onToolChange(tool)}
          >
            {tool.charAt(0).toUpperCase() + tool.slice(1)}
          </button>
        ))}
      </div>

      <div style={styles.section}>
        <button style={styles.btn} onClick={onExport}>
          Export Generation Log (CSV)
        </button>
      </div>
    </div>
  );
}
