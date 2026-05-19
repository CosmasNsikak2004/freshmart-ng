'use client'
import { useState, useEffect } from 'react'
import { DEALS } from '../../data/products'

export default function Offers() {
  const [time, setTime] = useState({ h: 7, m: 23, s: 30 })

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(prev => {
        let { h, m, s } = prev
        s--
        if (s < 0) { s = 59; m-- }
        if (m < 0) { m = 59; h-- }
        if (h < 0) { h = 0; m = 0; s = 0 }
        return { h, m, s }
      })
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  const pad = (n: number) => String(n).padStart(2, '0')

  return (
    <section id="offers" style={{ padding: '96px 5%', background: 'var(--bg2)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'var(--green-pale)', color: '#1B6B3A', fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', padding: '5px 12px', borderRadius: '99px', marginBottom: '16px' }}>
          🏷️ Special Offers
        </div>
        <h2 style={{ fontFamily: 'Georgia, serif', fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)', fontWeight: 800, lineHeight: 1.15, letterSpacing: '-0.03em', color: 'var(--text)', marginBottom: '8px' }}>Deals You Cannot Miss</h2>
        <p style={{ fontSize: '1rem', color: 'var(--text2)', marginBottom: '48px' }}>Flash sales, bundle deals and weekly specials updated every Monday.</p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px', marginBottom: '24px' }}>
          <div style={{ borderRadius: '28px', padding: '36px', position: 'relative', overflow: 'hidden', minHeight: '220px', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', background: 'linear-gradient(135deg, #1B6B3A 0%, #2A8A4F 50%, #3DA864 100%)', cursor: 'pointer', transition: 'transform 0.22s' }}
            onMouseEnter={e => (e.currentTarget.style.transform = 'translateY(-3px)')}
            onMouseLeave={e => (e.currentTarget.style.transform = 'translateY(0)')}
          >
            <div style={{ position: 'absolute', top: 24, right: 24, fontSize: 72, opacity: 0.2 }}>🥬</div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'rgba(255,255,255,0.2)', color: 'white', fontSize: '0.75rem', fontWeight: 700, padding: '5px 12px', borderRadius: '99px', width: 'fit-content', marginBottom: 12 }}>⚡ Flash Sale</div>
            <div style={{ fontFamily: 'Georgia, serif', fontSize: '1.7rem', fontWeight: 800, color: 'white', lineHeight: 1.15, marginBottom: 8 }}>Fresh Veggies Bundle — 40% OFF</div>
            <div style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.85)', marginBottom: 16 }}>Ends in:</div>
            <div style={{ display: 'flex', gap: 10, marginBottom: 20 }}>
              {[{ val: pad(time.h), label: 'Hours' }, { val: pad(time.m), label: 'Mins' }, { val: pad(time.s), label: 'Secs' }].map((t, i) => (
                <div key={i} style={{ background: 'rgba(255,255,255,0.15)', borderRadius: 8, padding: '8px 12px', textAlign: 'center', minWidth: 52 }}>
                  <div style={{ fontFamily: 'Georgia, serif', fontSize: '1.4rem', fontWeight: 700, color: 'white', lineHeight: 1 }}>{t.val}</div>
                  <div style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.7)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{t.label}</div>
                </div>
              ))}
            </div>
            <a href="#" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(255,255,255,0.2)', color: 'white', border: '1px solid rgba(255,255,255,0.3)', padding: '10px 20px', borderRadius: '99px', fontSize: '0.85rem', fontWeight: 600, width: 'fit-content', textDecoration: 'none' }}>Shop Bundle →</a>
          </div>

          <div style={{ borderRadius: '28px', padding: '36px', position: 'relative', overflow: 'hidden', minHeight: '220px', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', background: 'linear-gradient(135deg, #D4861A 0%, #F5A623 50%, #F9C158 100%)', cursor: 'pointer', transition: 'transform 0.22s' }}
            onMouseEnter={e => (e.currentTarget.style.transform = 'translateY(-3px)')}
            onMouseLeave={e => (e.currentTarget.style.transform = 'translateY(0)')}
          >
            <div style={{ position: 'absolute', top: 24, right: 24, fontSize: 72, opacity: 0.2 }}>🍹</div>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'rgba(255,255,255,0.2)', color: 'white', fontSize: '0.75rem', fontWeight: 700, padding: '5px 12px', borderRadius: '99px', width: 'fit-content', marginBottom: 12 }}>🎉 Weekend Deal</div>
            <div style={{ fontFamily: 'Georgia, serif', fontSize: '1.7rem', fontWeight: 800, color: 'white', lineHeight: 1.15, marginBottom: 8 }}>Drinks Combo — Buy 2 Get 1 Free</div>
            <div style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.85)', marginBottom: 32 }}>Valid this weekend only. While stocks last.</div>
            <a href="#" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(255,255,255,0.2)', color: 'white', border: '1px solid rgba(255,255,255,0.3)', padding: '10px 20px', borderRadius: '99px', fontSize: '0.85rem', fontWeight: 600, width: 'fit-content', textDecoration: 'none' }}>Claim Deal →</a>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '16px' }}>
          {DEALS.map((deal, i) => (
            <div key={i} style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: '14px', padding: '20px 16px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', textAlign: 'center', cursor: 'pointer', transition: 'transform 0.22s, box-shadow 0.22s' }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.09)' }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none' }}
            >
              <div style={{ fontSize: 32 }}>{deal.emoji}</div>
              <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text)' }}>{deal.name}</div>
              <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#E84040' }}>{deal.off}</div>
              <div style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text)' }}>{deal.price}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
