import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { PolyhedronStructure } from "./components/PolyhedronStructure";

export default function App() {
  return (
    <Canvas
      camera={{ position: [4, 4, 4], fov: 60 }}
    >
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 5, 5]} intensity={1} />

      <PolyhedronStructure />

      <OrbitControls />
    </Canvas>
  );
}
