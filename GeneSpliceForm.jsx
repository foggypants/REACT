import { styles } from "./styles";

const FIELDS = [
  { key: "initialEnergy",     label: "Initial Energy Pool",          min: 10,  max: 300  },
  { key: "replicationCost",   label: "Replication Cost Threshold",   min: 10,  max: 200  },
  { key: "maxLifespanTicks",  label: "Max Lifespan Ticks",           min: 10,  max: 1000 },
];

export function GeneSpliceForm({ params, onChange }) {
  return (
    <div style={styles.section}>
      <div style={styles.sectionTitle}>Gene Splice Parameters</div>
      {FIELDS.map(f => (
        <div key={f.key} style={styles.fieldRow}>
          <label style={styles.label}>{f.label}</label>
          <input
            type="number"
            min={f.min}
            max={f.max}
            value={params[f.key]}
            onChange={e => onChange({ ...params, [f.key]: Number(e.target.value) })}
            style={styles.input}
          />
        </div>
      ))}
    </div>
  );
}
