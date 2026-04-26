export default function Solutions() {
  const solutions = [
    { icon:'☀️', title:'Solar Energy', desc:'Replace fossil fuels with clean solar power', color:'#fbbf24' },
    { icon:'💨', title:'Wind Power', desc:'Harness wind turbines for clean electricity', color:'#60a5fa' },
    { icon:'🌳', title:'Reforestation', desc:'Plant trees to absorb CO₂ from the air', color:'#34d399' },
    { icon:'🚗', title:'Electric Vehicles', desc:'Reduce transport emissions with EVs', color:'#a78bfa' },
    { icon:'🏭', title:'Carbon Capture', desc:'Remove CO₂ directly from the atmosphere', color:'#f87171' },
    { icon:'♻️', title:'Circular Economy', desc:'Reduce waste and reuse all materials', color:'#fb923c' },
  ]

  return (
    <div style={{ minHeight:'100vh', background:'#0a0a1a', paddingTop:'80px', paddingBottom:'40px', paddingLeft:'24px', paddingRight:'24px' }}>
      <h2 style={{ fontSize:'36px', fontWeight:'bold', textAlign:'center', color:'white', marginBottom:'8px' }}>
        💡 Climate Solutions
      </h2>
      <p style={{ textAlign:'center', color:'#9ca3af', marginBottom:'40px' }}>
        Actions we can take to fight climate change
      </p>
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(280px,1fr))', gap:'24px', maxWidth:'1000px', margin:'0 auto' }}>
        {solutions.map(function(s, i) {
          return (
            <div key={i}
              style={{ background:'#111827', borderRadius:'16px', padding:'24px', border:'1px solid #1f2937', cursor:'pointer', transition:'transform 0.2s' }}
              onMouseEnter={function(e){ e.currentTarget.style.transform='scale(1.03)' }}
              onMouseLeave={function(e){ e.currentTarget.style.transform='scale(1)' }}
            >
              <div style={{ fontSize:'40px', marginBottom:'12px' }}>{s.icon}</div>
              <h3 style={{ fontSize:'20px', fontWeight:'bold', marginBottom:'8px', color:s.color }}>{s.title}</h3>
              <p style={{ color:'#9ca3af' }}>{s.desc}</p>
            </div>
          )
        })}
      </div>
    </div>
  )
}