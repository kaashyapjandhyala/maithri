import { Float } from "@react-three/drei";

export default function Service3DAccent({ position }) {
  return (
    <Float speed={1.5} floatIntensity={0.8}>
      <mesh position={position}>
        <boxGeometry args={[1.2, 1.2, 0.2]} />
        <meshStandardMaterial
          color="#020617"
          emissive="#4fc3f7"
          emissiveIntensity={0.8}
          metalness={0.7}
          roughness={0.2}
        />
      </mesh>
    </Float>
  );
}
