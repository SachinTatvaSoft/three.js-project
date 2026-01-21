import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { PolyhedronStructure } from "../components/PolyhedronStructure";
import { DevelopersPanel } from "../components/DevelopersPanel";
import { useState } from "react";
import { sampleDevelopers } from "../constants";
import ColorTechMapping from "../components/ColorTechMapping";

export default function Home() {
  const [selectedDev, setSelectedDev] = useState<string | null>(null);

  const selectedDeveloper =
    sampleDevelopers.find((d) => d.id === selectedDev) ?? null;

  const highlightedNodes = selectedDeveloper
    ? selectedDeveloper.techNodeIds.map((id) => id - 1) // remove `-1` if already 0-based
    : undefined;

  return (
    <div style={{ height: "100vh", position: "relative" }}>
      <Canvas camera={{ position: [-3, -2, 6], fov: 60 }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 5, 5]} intensity={1} />

        <PolyhedronStructure highlightedNodes={highlightedNodes} />

        <OrbitControls />
      </Canvas>

      <DevelopersPanel
        developers={sampleDevelopers}
        selectedId={selectedDev}
        onSelect={setSelectedDev}
      />

      <ColorTechMapping />
    </div>
  );
}
