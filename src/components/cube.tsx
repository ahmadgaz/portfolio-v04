import { Canvas } from "@react-three/fiber"

export const Cube = (props: {}) => {
  return (
    <div className="w-dvw h-dvh">
      <Canvas>
        <mesh>
          <boxGeometry />
          <meshStandardMaterial />
        </mesh>
      </Canvas>
    </div>
  )
}
