import { type FC } from "react";
import { NodeSphere } from "./NodeSphere";
import { StrutCylinder } from "./StrutCylinder";

type Link = [number, number];

const points: [number, number, number][] = [
  [-1, -1, -1], // 0
  [1, -1, -1], // 1
  [1, 1, -1], // 2
  [-1, 1, -1], // 3
  [-1, -1, 1], // 4
  [1, -1, 1], // 5
  [1, 1, 1], // 6
  [-1, 1, 1], // 7
];

// 8 distinct vertex colors
const vertexColors = [
  "red",
  "orange",
  "yellow",
  "green",
  "cyan",
  "blue",
  "purple",
  "white",
];

// Cube edges
const edges: Link[] = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 0],
  [4, 5],
  [5, 6],
  [6, 7],
  [7, 4],
  [0, 4],
  [1, 5],
  [2, 6],
  [3, 7],
];

// Face diagonals
const faceDiagonals: Link[] = [
  [0, 2],
  [1, 3],
  [4, 6],
  [5, 7],
  [0, 5],
  [1, 4],
  [3, 6],
  [2, 7],
  [0, 7],
  [3, 4],
  [1, 6],
  [2, 5],
];

const midpoint = (
  a: [number, number, number],
  b: [number, number, number],
): [number, number, number] => [
  (a[0] + b[0]) / 2,
  (a[1] + b[1]) / 2,
  (a[2] + b[2]) / 2,
];

export const PolyhedronStructure: FC = () => {
  const links = [...edges, ...faceDiagonals];

  return (
    <>
      {/* Vertices */}
      {points.map((point, i) => (
        <NodeSphere key={i} position={point} color={vertexColors[i]} />
      ))}

      {/* Half–Half Colored Struts */}
      {links.flatMap(([a, b], i) => {
        const mid = midpoint(points[a], points[b]);

        return [
          <StrutCylinder
            key={`${i}-a`}
            start={points[a]}
            end={mid}
            color={vertexColors[a]}
          />,
          <StrutCylinder
            key={`${i}-b`}
            start={mid}
            end={points[b]}
            color={vertexColors[b]}
          />,
        ];
      })}
    </>
  );
};
