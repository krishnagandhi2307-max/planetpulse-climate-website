import Globe from '../components/Globe'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div style={{ position:'relative', width:'100%', height:'100vh', background:'#0a0a1a' }}>
      <Globe />
      <div style={{ position:'absolute', inset:0, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', pointerEvents:'none' }}>
        <motion.h1
          style={{ fontSize:'clamp(2rem,6vw,4rem)', fontWeight:'bold', color:'white', textAlign:'center' }}
          initial={{ opacity:0, y:-50 }}
          animate={{ opacity:1, y:0 }}
          transition={{ duration:1.2 }}
        >
          🌍 Our Planet Is <br />
          <span style={{ color:'#f87171' }}>Warming</span>
        </motion.h1>
        <motion.p
          style={{ marginTop:'24px', fontSize:'18px', color:'#d1d5db', textAlign:'center', maxWidth:'560px', padding:'0 16px' }}
          initial={{ opacity:0 }}
          animate={{ opacity:1 }}
          transition={{ delay:0.8, duration:1 }}
        >
          Climate change is the defining crisis of our time. Explore real data,
          understand the impact, and discover solutions.
        </motion.p>
        <motion.div
          style={{ marginTop:'32px', display:'flex', gap:'16px', pointerEvents:'auto' }}
          initial={{ opacity:0, y:30 }}
          animate={{ opacity:1, y:0 }}
          transition={{ delay:1.2, duration:0.8 }}
        >
          <Link to="/stats" style={{ padding:'12px 24px', background:'#ef4444', borderRadius:'9999px', color:'white', fontWeight:'600', textDecoration:'none' }}>
            View Stats
          </Link>
          <Link to="/solutions" style={{ padding:'12px 24px', border:'2px solid white', borderRadius:'9999px', color:'white', fontWeight:'600', textDecoration:'none' }}>
            Solutions
          </Link>
        </motion.div>
      </div>
    </div>
  )
}