import { type FC } from "react";

interface NodeSphereProps {
  position: [number, number, number];
  color?: string;
  radius?: number;
}

export const NodeSphere: FC<NodeSphereProps> = ({
  position,
  color = "white",
  radius = 0.12,
}) => {
  return (
    <mesh position={position}>
      <sphereGeometry args={[radius, 16, 16]} />
      <meshStandardMaterial color={color} />
    </mesh>
  );
};
