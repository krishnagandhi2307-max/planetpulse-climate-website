import { Link, useLocation } from 'react-router-dom'

const links = [
  { to: '/', label: '🏠 Home' },
  { to: '/stats', label: '📊 Stats' },
  { to: '/solutions', label: '💡 Solutions' },
  { to: '/contact', label: '🤝 Pledge' },
]

export default function Navbar() {
  const { pathname } = useLocation()
  return (
    <nav style={{ position:'fixed', top:0, width:'100%', zIndex:50, background:'rgba(0,0,0,0.7)', borderBottom:'1px solid #333' }}>
      <div style={{ maxWidth:'1200px', margin:'0 auto', padding:'16px 24px', display:'flex', alignItems:'center', justifyContent:'space-between' }}>
        <span style={{ color:'white', fontWeight:'bold', fontSize:'20px' }}>🌍 ClimateAware</span>
        <div style={{ display:'flex', gap:'24px' }}>
          {links.map(link => (
            <Link key={link.to} to={link.to} style={{ color: pathname === link.to ? '#4ade80' : '#d1d5db', textDecoration:'none', fontSize:'14px' }}>
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  )
}