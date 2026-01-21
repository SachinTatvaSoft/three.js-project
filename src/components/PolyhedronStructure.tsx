import { type FC } from "react";
import { NodeSphere } from "./NodeSphere";
import { StrutCylinder } from "./StrutCylinder";
import { TRANSPARENT_COLOR, vertexColors } from "../constants";
import type { Link, Points } from "../constants/types";

const defaultPoints: Points = [
  [-1, -1, -1], // 0
  [1, -1, -1], // 1
  [1, 1, -1], // 2
  [-1, 1, -1], // 3
  [-1, -1, 1], // 4
  [1, -1, 1], // 5
  [1, 1, 1], // 6
  [-1, 1, 1], // 7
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

export const PolyhedronStructure: FC<{
  highlightedNodes?: number[];
  points?: Points;
  links?: Link[];
}> = ({ highlightedNodes, points: propsPoints, links: propsLinks }) => {
  const points = propsPoints ?? defaultPoints;
  const links = propsLinks ?? [...edges, ...faceDiagonals];

  const isHighlighted = (i: number) => {
    if (!highlightedNodes || highlightedNodes.length === 0) return false;
    return highlightedNodes.includes(i);
  };

  return (
    <>
      {/* Vertices */}
      {points.map((point, i) => (
        <NodeSphere
          key={i}
          position={point}
          color={
            isHighlighted(i)
              ? vertexColors[i % vertexColors.length]
              : TRANSPARENT_COLOR
          }
        />
      ))}

      {/* Half–Half Colored Struts */}
      {links.flatMap(([a, b], i) => {
        const mid = midpoint(points[a], points[b]);
        const aActive = isHighlighted(a);
        const bActive = isHighlighted(b);

        return [
          <StrutCylinder
            key={`${i}-a`}
            start={points[a]}
            end={mid}
            color={
              aActive
                ? vertexColors[a % vertexColors.length]
                : TRANSPARENT_COLOR
            }
          />,
          <StrutCylinder
            key={`${i}-b`}
            start={mid}
            end={points[b]}
            color={
              bActive
                ? vertexColors[b % vertexColors.length]
                : TRANSPARENT_COLOR
            }
          />,
        ];
      })}
    </>
  );
};
