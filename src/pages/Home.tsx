import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { useState } from "react";

import { PolyhedronStructure } from "../components/PolyhedronStructure";
import { DevelopersPanel } from "../components/DevelopersPanel";
import { JsonStructureInput } from "../components/JsonStructureInput";
import ColorTechMapping from "../components/ColorTechMapping";

import { sampleDevelopers } from "../constants";
import type { Points } from "../constants/types";

export default function Home() {
  const [selectedDev, setSelectedDev] = useState<string | null>(null);
  const [points, setPoints] = useState<Points>();
  const [links, setLinks] = useState<[number, number][]>();

  const selectedDeveloper =
    sampleDevelopers.find((d) => d.id === selectedDev) ?? null;

  const highlightedNodes = selectedDeveloper
    ? selectedDeveloper.techNodeIds.map((id) => id - 1)
    : undefined;

  return (
    <div style={{ height: "100vh", position: "relative" }}>
      <Canvas camera={{ position: [-3, -2, 6], fov: 60 }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 5, 5]} intensity={1} />

        <PolyhedronStructure
          highlightedNodes={highlightedNodes}
          points={points}
          links={links}
        />

        <OrbitControls />
      </Canvas>

      <JsonStructureInput
        onLoad={({ points, links }) => {
          if (points) setPoints(points);
          if (links) setLinks(links);
        }}
        onReset={() => {
          setPoints(undefined);
          setLinks(undefined);
        }}
      />

      <DevelopersPanel
        developers={sampleDevelopers}
        selectedId={selectedDev}
        onSelect={setSelectedDev}
      />

      <ColorTechMapping />
    </div>
  );
}
