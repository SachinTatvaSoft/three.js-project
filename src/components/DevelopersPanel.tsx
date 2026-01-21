import { type FC } from "react";
import type { DevelopersPanelProps } from "../constants/types";

export const DevelopersPanel: FC<DevelopersPanelProps> = ({
  developers,
  selectedId,
  onSelect,
}) => {
  return (
    <div
      style={{
        position: "absolute",
        left: 12,
        top: 12,
        padding: 12,
        background: "rgba(0,0,0,0.6)",
        color: "white",
        borderRadius: 8,
        width: 200,
      }}
    >
      <div style={{ marginBottom: 8, fontWeight: 700 }}>Developers</div>

      <label
        style={{
          display: "flex",
          alignItems: "center",
          marginBottom: 6,
          cursor: "pointer",
        }}
      >
        <input
          type="radio"
          name="developer"
          checked={selectedId === null}
          onChange={() => onSelect(null)}
          style={{ marginRight: 8 }}
        />
        <span>None</span>
      </label>

      {developers.map((d) => (
        <label
          key={d.id}
          style={{
            display: "flex",
            alignItems: "flex-start",
            marginBottom: 6,
            cursor: "pointer",
          }}
        >
          <input
            type="radio"
            name="developer"
            checked={selectedId === d.id}
            onChange={() => onSelect(d.id)}
            style={{ marginRight: 8, marginTop: 3 }}
          />
          <div style={{ fontWeight: 600 }}>{d.name}</div>
        </label>
      ))}
    </div>
  );
};
