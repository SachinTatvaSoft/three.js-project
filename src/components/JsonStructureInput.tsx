import { useState } from "react";
import type { JsonStructureInputProps, Points } from "../constants/types";

export function JsonStructureInput({
  onLoad,
  onReset,
}: JsonStructureInputProps) {
  const [jsonText, setJsonText] = useState("");

  const handleLoad = () => {
    try {
      const data = JSON.parse(jsonText);

      const points: Points | undefined = Array.isArray(data.points)
        ? data.points.map((pt: any) => [
            Number(pt[0]) || 0,
            Number(pt[1]) || 0,
            Number(pt[2]) || 0,
          ])
        : undefined;

      let links: [number, number][] | undefined = Array.isArray(data.links)
        ? data.links.map((ln: any) => [Number(ln[0]) || 0, Number(ln[1]) || 0])
        : undefined;

      // Auto-convert 1-based indices → 0-based if needed
      if (points && links && links.length > 0) {
        const maxIdx = Math.max(...links.flat());
        if (
          maxIdx >= points.length &&
          links.every(([a, b]) => a >= 1 && b >= 1)
        ) {
          links = links.map(([a, b]) => [a - 1, b - 1]);
        }
      }

      onLoad({ points, links });
    } catch {
      // Optional: show toast or error UI
      alert("Invalid JSON input");
    }
  };

  const handleReset = () => {
    setJsonText("");
    onReset();
  };

  return (
    <div
      style={{
        position: "absolute",
        right: 12,
        top: "50%",
        zIndex: 10,
        width: 320,
      }}
    >
      <textarea
        aria-label="Structure JSON"
        placeholder='Paste JSON like { "points": [[x,y,z]], "links": [[a,b]] }'
        value={jsonText}
        onChange={(e) => setJsonText(e.target.value)}
        style={{ width: "100%", height: 120, resize: "vertical" }}
      />

      <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
        <button onClick={handleLoad}>Load JSON</button>
        <button onClick={handleReset}>Reset</button>
      </div>
    </div>
  );
}

// Example JSON structure:
// {
//   "points": [
//     [1, 0, 0],
//     [-1, 0, 0],
//     [0, 1, 0],
//     [0, -1, 0],
//     [0, 0, 1],
//     [0, 0, -1]
//   ],
//   "links": [
//     [5, 1],
//     [5, 3],
//     [5, 2],
//     [5, 4],
//     [6, 1],
//     [6, 4],
//     [6, 2],
//     [6, 3],
//     [1, 3],
//     [3, 2],
//     [2, 4],
//     [4, 1]
//   ]
// }