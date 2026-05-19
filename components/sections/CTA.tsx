'use client'
import { useState } from 'react'

export default function CTA() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setEmail('')
    setTimeout(() => setSubmitted(false), 4000)
  }

  return (
    <section id="contact" style={{ padding: '80px 5%', background: '#1B6B3A', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 10% 50%, rgba(255,255,255,0.06) 0%, transparent 50%), radial-gradient(circle at 90% 50%, rgba(245,166,35,0.15) 0%, transparent 50%)', pointerEvents: 'none' }} />
      <div style={{ maxWidth: 700, margin: '0 auto', textAlign: 'center', position: 'relative' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(255,255,255,0.15)', color: 'white', fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', padding: '5px 12px', borderRadius: '99px', border: '1px solid rgba(255,255,255,0.2)', marginBottom: '16px' }}>
          📬 Stay Connected
        </div>
        <h2 style={{ fontFamily: 'Georgia, serif', fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)', fontWeight: 800, color: 'white', lineHeight: 1.15, marginBottom: 16 }}>Get Exclusive Deals in Your Inbox</h2>
        <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '1.02rem', marginBottom: 36 }}>Be the first to know about flash sales, new arrivals and seasonal offers. No spam, ever.</p>

        {submitted ? (
          <div style={{ background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.3)', borderRadius: '99px', padding: '14px 28px', color: 'white', fontSize: '0.95rem', fontWeight: 600, marginBottom: 28, display: 'inline-block' }}>
            🎉 Subscribed! Welcome to FreshMart NG.
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: 'flex', gap: 10, maxWidth: 480, margin: '0 auto 28px', flexWrap: 'wrap' }}>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Enter your email address" required style={{ flex: 1, padding: '14px 20px', borderRadius: '99px', border: '1px solid rgba(255,255,255,0.25)', fontSize: '0.9rem', fontFamily: 'inherit', outline: 'none', background: 'rgba(255,255,255,0.15)', color: 'white', minWidth: 200 }} />
            <button type="submit" style={{ padding: '14px 24px', borderRadius: '99px', background: 'white', color: '#1B6B3A', fontSize: '0.9rem', fontWeight: 700, cursor: 'pointer', border: 'none', fontFamily: 'inherit', whiteSpace: 'nowrap' }}>Subscribe</button>
          </form>
        )}

        <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.8rem', marginBottom: 24 }}>Or order directly on WhatsApp — no app needed</p>
        <a href="https://wa.me/2348000000000?text=Hi%20FreshMart!%20I%20want%20to%20order%20groceries" target="_blank" style={{ display: 'inline-flex', alignItems: 'center', gap: 10, background: '#25D366', color: 'white', padding: '14px 28px', borderRadius: '99px', fontSize: '0.95rem', fontWeight: 600, textDecoration: 'none', boxShadow: '0 6px 24px rgba(37,211,102,0.3)', transition: 'all 0.2s' }}
          onMouseEnter={e => { e.currentTarget.style.background = '#1ebe5e'; e.currentTarget.style.transform = 'translateY(-2px)' }}
          onMouseLeave={e => { e.currentTarget.style.background = '#25D366'; e.currentTarget.style.transform = 'translateY(0)' }}
        >💬 Chat & Order on WhatsApp</a>
      </div>
    </section>
  )
}
