import { type FC } from "react";
import type { DevelopersPanelProps } from "../constants/types";
import { techNodes, vertexColors } from "../constants";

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
        width: 300,
      }}
    >
      <div style={{ marginBottom: 8, fontWeight: 700 }}>Developers</div>

      {/* <label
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
      </label> */}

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
          <div style={{ display: "flex", gap: 6 }}>
            <div>
              <div
                key={d.id}
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(4, 16px)", // adjust columns if needed
                  gap: 6,
                  marginBottom: 6,
                }}
              >
                {d.techNodeIds.map((techId) => {
                  const techIndex = techNodes.findIndex((t) => t.id === techId);

                  if (techIndex === -1) return null;

                  return (
                    <div
                      key={techId}
                      style={{
                        width: 16,
                        height: 16,
                        backgroundColor:
                          vertexColors[techIndex % vertexColors.length],
                        borderRadius: 4,
                      }}
                    />
                  );
                })}
              </div>
            </div>
            <div style={{ fontWeight: 600 }}>{d.name}</div>
          </div>
        </label>
      ))}
    </div>
  );
};
