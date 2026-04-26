import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Stars, OrbitControls } from '@react-three/drei'
import * as THREE from 'three'

function RotatingEarth() {
  const meshRef = useRef()
  useFrame(() => { meshRef.current.rotation.y += 0.003 })
  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[2, 64, 64]} />
      <meshStandardMaterial color="#1a6b3c" emissive="#0a3d1f" roughness={0.8} />
    </mesh>
  )
}

function AtmosphereGlow() {
  return (
    <mesh>
      <sphereGeometry args={[2.15, 64, 64]} />
      <meshStandardMaterial color="#4fc3f7" transparent={true} opacity={0.12} side={THREE.BackSide} />
    </mesh>
  )
}

export default function Globe() {
  return (
    <div style={{ width:'100%', height:'100vh' }}>
      <Canvas camera={{ position:[0, 0, 6], fov:50 }}>
        <ambientLight intensity={0.3} />
        <pointLight position={[10, 10, 10]} intensity={1.5} />
        <Stars radius={100} depth={50} count={5000} factor={4} fade />
        <RotatingEarth />
        <AtmosphereGlow />
        <OrbitControls enableZoom={true} enablePan={false} />
      </Canvas>
    </div>
  )
}