import { useRef } from "react";
import { useSimulation } from "./hooks/useSimulation";
import { EcosystemArchitect } from "./components/EcosystemArchitect";
import { SimulationStage } from "./components/SimulationStage";
import { EcosystemTelemetryHUD } from "./components/EcosystemTelemetryHUD";
import { styles } from "./components/styles";

export default function App() {
  const canvasRef = useRef(null);

  const {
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
  } = useSimulation(canvasRef);

  return (
    <div style={styles.app}>
      <div style={styles.header}>
        <div style={styles.headerTitle}>EVOLUTION SIMULATOR</div>
        <div style={styles.headerSub}>
          Cellular Automata Sandbox — ITM Skills University B.Tech CSE 2025-29
        </div>
      </div>

      <div style={styles.body}>
        <EcosystemArchitect
          params={speciesParams}
          onParamChange={setSpeciesParams}
          isRunning={isRunning}
          onStart={() => setIsRunning(true)}
          onStop={() => setIsRunning(false)}
          onStep={stepGeneration}
          onInjectSpecies={handleInjectSpecies}
          onPurge={handlePurge}
          speed={speed}
          onSpeedChange={setSpeed}
          activeTool={activeTool}
          onToolChange={setActiveTool}
          onExport={handleExportCSV}
        />

        <div style={styles.main}>
          <SimulationStage
            canvasRef={canvasRef}
            onCanvasInteract={handleCanvasInteract}
          />
          <EcosystemTelemetryHUD
            generation={generation}
            stats={stats}
            historyLog={historyLog}
            showChart={showChart}
            onToggleChart={() => setShowChart(v => !v)}
          />
        </div>
      </div>
    </div>
  );
}
