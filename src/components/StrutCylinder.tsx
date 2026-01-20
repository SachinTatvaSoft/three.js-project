import * as THREE from "three";
import { type FC, useMemo } from "react";

interface StrutCylinderProps {
  start: [number, number, number];
  end: [number, number, number];
  color?: string;
  radius?: number;
}

export const StrutCylinder: FC<StrutCylinderProps> = ({
  start,
  end,
  color = "white",
  radius = 0.05,
}) => {
  const { midpoint, quaternion, length } = useMemo(() => {
    const startVec = new THREE.Vector3(...start);
    const endVec = new THREE.Vector3(...end);

    const direction = new THREE.Vector3().subVectors(endVec, startVec);
    const length = direction.length();

    const midpoint = new THREE.Vector3()
      .addVectors(startVec, endVec)
      .multiplyScalar(0.5);

    const quaternion = new THREE.Quaternion();
    quaternion.setFromUnitVectors(
      new THREE.Vector3(0, 1, 0),
      direction.normalize(),
    );

    return { midpoint, quaternion, length };
  }, [start, end]);

  return (
    <mesh position={midpoint} quaternion={quaternion}>
      <cylinderGeometry args={[radius, radius, length, 16]} />
      <meshStandardMaterial color={color} />
    </mesh>
  );
};
