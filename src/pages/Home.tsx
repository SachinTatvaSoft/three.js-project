import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { PolyhedronStructure } from "../components/PolyhedronStructure";

export default function Home() {
  return (
    <div style={{ width: '100%', height: 'calc(100vh - 64px)' }}>
      <Canvas
        camera={{ position: [4, 4, 4], fov: 60 }}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 5, 5]} intensity={1} />

        <PolyhedronStructure />

        <OrbitControls />
      </Canvas>
    </div>
  );
}
