import { vertexColors, techNodes } from "../constants";

function ColorTechMapping() {
  return (
    <div
      style={{
        position: "absolute",
        right: 12,
        top: 12,
        padding: 12,
        background: "rgba(0,0,0,0.6)",
        color: "white",
        borderRadius: 8,
        maxWidth: 260,
      }}
    >
      <div style={{ marginBottom: 8, fontWeight: 700 }}>
        Color to Technology Mapping
      </div>

      {techNodes.map((tech, index) => (
        <div
          key={tech.id}
          style={{
            display: "flex",
            alignItems: "center",
            marginBottom: 6,
          }}
        >
          <div
            style={{
              width: 16,
              height: 16,
              backgroundColor: vertexColors[index],
              marginRight: 8,
              border: "1px solid #fff",
            }}
          />
          <div>{tech.label}</div>
        </div>
      ))}
    </div>
  );
}

export default ColorTechMapping;
