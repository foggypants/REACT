import { styles } from "./styles";

export function EcosystemTelemetryHUD({
  generation, stats, historyLog, showChart, onToggleChart,
}) {
  return (
    <div style={styles.hud}>
      <div style={styles.hudGrid}>
        <div style={styles.hudStat}>
          <span style={styles.hudLabel}>Generation</span>
          <span style={styles.hudValue}>{generation}</span>
        </div>
        <div style={styles.hudStat}>
          <span style={styles.hudLabel}>Total Organisms</span>
          <span style={styles.hudValue}>{stats.totalOrganisms}</span>
        </div>
        <div style={styles.hudStat}>
          <span style={styles.hudLabel}>Avg Energy</span>
          <span style={styles.hudValue}>{stats.avgEnergy}</span>
        </div>
        <div style={styles.hudStat}>
          <span style={styles.hudLabel}>Active Mutation Spreads</span>
          <span style={styles.hudValue}>{stats.mutationSpreads}</span>
        </div>
      </div>

      <button style={{ ...styles.btn, marginTop: 8 }} onClick={onToggleChart}>
        {showChart ? "Hide" : "Show"} Real-Time Selection Chart
      </button>

      {showChart && (
        <div style={styles.chartArea}>
          {historyLog.slice(-40).map((entry, i) => (
            <div
              key={i}
              title={`Gen ${entry.generation}: ${entry.totalOrganisms} organisms`}
              style={{
                display: "inline-block",
                width: 6,
                height: Math.max(2, Math.min(60, entry.totalOrganisms / 5)),
                background: `hsl(${120 + i * 3}, 70%, 50%)`,
                marginRight: 1,
                verticalAlign: "bottom",
              }}
            />
          ))}
        </div>
      )}

      <div style={styles.logArea}>
        {historyLog.slice(-6).reverse().map((entry, i) => (
          <div key={i} style={styles.logEntry}>
            Gen {entry.generation} — Organisms: {entry.totalOrganisms} | Mutations: {entry.mutationSpreads} | Avg Energy: {entry.avgEnergy}
          </div>
        ))}
      </div>
    </div>
  );
}
