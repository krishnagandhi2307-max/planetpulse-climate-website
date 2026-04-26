import { useEffect, useState, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import axios from 'axios'
import { motion } from 'framer-motion'

function Bar({ position, height, color }) {
  const meshRef = useRef()
  const h = Math.max(height, 0.1)
  useFrame(() => {
    if (meshRef.current.scale.y < h) meshRef.current.scale.y += 0.05
  })
  return (
    <mesh ref={meshRef} position={[position[0], h/2, position[2]]} scale={[1, 0, 1]}>
      <boxGeometry args={[0.8, h, 0.8]} />
      <meshStandardMaterial color={color} />
    </mesh>
  )
}

export default function Stats() {
  const [data, setData] = useState([])
  useEffect(() => {
    axios.get('http://localhost:5000/api/climate')
      .then(res => setData(res.data))
      .catch(() => setData([
        { year:2000, co2:369 }, { year:2005, co2:380 },
        { year:2010, co2:390 }, { year:2015, co2:401 },
        { year:2020, co2:413 }, { year:2024, co2:422 },
      ]))
  }, [])

  const colors = ['#4fc3f7','#29b6f6','#0288d1','#ef5350','#e53935','#b71c1c']

  return (
    <div style={{ minHeight:'100vh', background:'#0a0a1a', paddingTop:'80px' }}>
      <motion.h2 style={{ fontSize:'36px', fontWeight:'bold', textAlign:'center', color:'white', marginBottom:'8px' }}
        initial={{ opacity:0 }} animate={{ opacity:1 }}>
        📈 CO₂ Levels Over Time
      </motion.h2>
      <p style={{ textAlign:'center', color:'#9ca3af', marginBottom:'32px' }}>Atmospheric CO₂ in parts per million</p>
      <div style={{ width:'100%', height:'400px' }}>
        <Canvas camera={{ position:[0, 5, 12], fov:50 }}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10,10,10]} />
          <OrbitControls />
          {data.map((item, i) => (
            <Bar key={i} position={[i*2 - data.length, 0, 0]} height={(item.co2-360)/20} color={colors[i % colors.length]} />
          ))}
        </Canvas>
      </div>
      <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'16px', maxWidth:'700px', margin:'0 auto', padding:'0 16px' }}>
        {data.map((item, i) => (
          <motion.div key={i} style={{ background:'#111827', borderRadius:'12px', padding:'16px', border:'1px solid #374151' }}
            initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:i*0.1 }}>
            <p style={{ color:'#9ca3af', fontSize:'14px' }}>Year {item.year}</p>
            <p style={{ color:'#f87171', fontSize:'24px', fontWeight:'bold' }}>{item.co2} ppm</p>
          </motion.div>
        ))}
      </div>
    </div>
  )
}