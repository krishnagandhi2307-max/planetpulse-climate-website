import { useState } from 'react'
import axios from 'axios'

export default function Contact() {
  const [form, setForm] = useState({ name:'', email:'', pledge:'' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async function(e) {
    e.preventDefault()
    setLoading(true)
    try {
      await axios.post('http://localhost:5000/api/pledge', form)
      setSubmitted(true)
    } catch {
      alert('Could not submit. Make sure backend is running.')
    }
    setLoading(false)
  }

  return (
    <div style={{ minHeight:'100vh', background:'#0a0a1a', display:'flex', alignItems:'center', justifyContent:'center', padding:'80px 16px' }}>
      <div style={{ width:'100%', maxWidth:'440px', background:'#111827', borderRadius:'16px', padding:'32px', border:'1px solid #374151' }}>
        {submitted ? (
          <div style={{ textAlign:'center' }}>
            <div style={{ fontSize:'64px', marginBottom:'16px' }}>🌿</div>
            <h2 style={{ fontSize:'24px', fontWeight:'bold', color:'#4ade80', marginBottom:'8px' }}>Thank you, {form.name}!</h2>
            <p style={{ color:'#9ca3af' }}>Your pledge has been recorded. Every action counts.</p>
          </div>
        ) : (
          <div>
            <h2 style={{ fontSize:'28px', fontWeight:'bold', color:'white', marginBottom:'8px' }}>Take a Pledge 🤝</h2>
            <p style={{ color:'#9ca3af', marginBottom:'24px' }}>Commit to one action for the planet</p>
            <form onSubmit={handleSubmit}>
              <input
                type="text" placeholder="Your Name" required value={form.name}
                onChange={function(e){ setForm({...form, name:e.target.value}) }}
                style={{ width:'100%', background:'#1f2937', color:'white', borderRadius:'8px', padding:'12px 16px', border:'1px solid #374151', marginBottom:'12px', fontSize:'16px', boxSizing:'border-box' }}
              />
              <input
                type="email" placeholder="Your Email" required value={form.email}
                onChange={function(e){ setForm({...form, email:e.target.value}) }}
                style={{ width:'100%', background:'#1f2937', color:'white', borderRadius:'8px', padding:'12px 16px', border:'1px solid #374151', marginBottom:'12px', fontSize:'16px', boxSizing:'border-box' }}
              />
              <select
                required value={form.pledge}
                onChange={function(e){ setForm({...form, pledge:e.target.value}) }}
                style={{ width:'100%', background:'#1f2937', color:'white', borderRadius:'8px', padding:'12px 16px', border:'1px solid #374151', marginBottom:'16px', fontSize:'16px', boxSizing:'border-box' }}
              >
                <option value="">Select your pledge...</option>
                <option>I will use public transport or cycle more</option>
                <option>I will reduce meat consumption</option>
                <option>I will switch to renewable energy</option>
                <option>I will plant at least 10 trees this year</option>
                <option>I will reduce plastic use</option>
              </select>
              <button
                type="submit" disabled={loading}
                style={{ width:'100%', background:'#22c55e', color:'white', fontWeight:'bold', padding:'12px', borderRadius:'8px', border:'none', fontSize:'16px', cursor:'pointer' }}
              >
                {loading ? 'Submitting...' : 'Submit My Pledge 🌱'}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  )
}