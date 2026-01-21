import type { Developer, TechNode } from "../constants/types";

export const techNodes: TechNode[] = [
  { id: 1, label: "React" },
  { id: 2, label: "Node.js" },
  { id: 3, label: "TypeScript" },
  { id: 4, label: "Docker" },
  { id: 5, label: "Three.js" },
  { id: 6, label: "Next.js" },
  { id: 7, label: "GraphQL" },
  { id: 8, label: "AWS" },
];

export const sampleDevelopers: Developer[] = [
  { id: "TS_1", name: "Vishal Shah", techNodeIds: [1, 2, 3] }, // React, TypeScript
  { id: "TS_2", name: "Chintan Patel", techNodeIds: [2, 4] }, // Node.js, Docker
  { id: "TS_3", name: "Jigar Prajapati", techNodeIds: [5, 6] }, // Three.js, Next.js
  { id: "TS_4", name: "Suraj Rathod", techNodeIds: [7, 3] }, // GraphQL, TypeScript
  { id: "TS_5", name: "Jay Vadgama", techNodeIds: [8, 4] }, // AWS, Docker
  { id: "TS_6", name: "Pritesh Makasana", techNodeIds: [1, 8] }, // React, AWS
  { id: "TS_7", name: "Raviraj Solanki", techNodeIds: [1, 7] }, // React, GraphQL
  { id: "TS_8", name: "Sachin Yadav", techNodeIds: [3, 5] }, // TypeScript, Three.js
  { id: "TS_9", name: "Hemal Parmar", techNodeIds: [8, 7] }, // AWS, GraphQL
  { id: "TS_10", name: "Kishan Pitroda", techNodeIds: [1] }, // React
];

// 8 distinct vertex colors
export const vertexColors = [
  "#FF0000", // red
  "#FFA500", // orange
  "#FFFF00", // yellow
  "#008000", // green
  "#00FFFF", // cyan
  "#0000FF", // blue
  "#800080", // purple
  "#ff00dd", // pink
];

export const TRANSPARENT_COLOR = "rgba(255, 255, 255, 0.1)";
