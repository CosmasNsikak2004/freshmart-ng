'use client'
import { useState } from 'react'
import { TESTIMONIALS } from '../../data/products'

export default function Testimonials() {
  const [current, setCurrent] = useState(0)
  const total = TESTIMONIALS.length

  return (
    <section id="reviews" style={{ padding: '96px 5%', background: 'var(--bg)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'var(--green-pale)', color: '#1B6B3A', fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', padding: '5px 12px', borderRadius: '99px', marginBottom: '16px' }}>
          ⭐ Customer Reviews
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '48px', gap: 20, flexWrap: 'wrap' }}>
          <div>
            <h2 style={{ fontFamily: 'Georgia, serif', fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)', fontWeight: 800, lineHeight: 1.15, letterSpacing: '-0.03em', color: 'var(--text)', marginBottom: 8 }}>Real People, Real Stories</h2>
            <p style={{ fontSize: '1rem', color: 'var(--text2)' }}>Join thousands of Nigerians already enjoying FreshMart.</p>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button onClick={() => setCurrent(c => Math.max(0, c - 1))} style={{ width: 42, height: 42, borderRadius: '50%', border: '1px solid var(--border)', background: 'var(--card)', cursor: 'pointer', fontSize: 16, transition: 'background 0.2s' }}
              onMouseEnter={e => (e.currentTarget.style.background = 'var(--green-pale)')}
              onMouseLeave={e => (e.currentTarget.style.background = 'var(--card)')}
            >←</button>
            <button onClick={() => setCurrent(c => Math.min(total - 1, c + 1))} style={{ width: 42, height: 42, borderRadius: '50%', border: '1px solid var(--border)', background: 'var(--card)', cursor: 'pointer', fontSize: 16, transition: 'background 0.2s' }}
              onMouseEnter={e => (e.currentTarget.style.background = 'var(--green-pale)')}
              onMouseLeave={e => (e.currentTarget.style.background = 'var(--card)')}
            >→</button>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
          {TESTIMONIALS.map((t, i) => (
            <div key={i} style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: '20px', padding: '28px', transition: 'transform 0.22s, box-shadow 0.22s' }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.09)' }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none' }}
            >
              <div style={{ fontSize: '2.5rem', lineHeight: 1, color: '#1B6B3A', marginBottom: 12, fontFamily: 'Georgia, serif' }}>"</div>
              <p style={{ fontSize: '0.9rem', color: 'var(--text2)', lineHeight: 1.7, marginBottom: 20 }}>{t.text}</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 42, height: 42, borderRadius: '50%', background: t.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', fontWeight: 700, color: '#fff', flexShrink: 0 }}>{t.avatar}</div>
                <div>
                  <div style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--text)' }}>{t.name}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text3)' }}>{t.role}</div>
                  <div style={{ color: '#F5A623', fontSize: 13, marginTop: 2 }}>{'★'.repeat(t.stars)}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginTop: 32 }}>
          {TESTIMONIALS.map((_, i) => (
            <button key={i} onClick={() => setCurrent(i)} style={{ height: 8, width: current === i ? 24 : 8, borderRadius: 4, background: current === i ? '#1B6B3A' : 'var(--border)', border: 'none', cursor: 'pointer', transition: 'all 0.2s' }} />
          ))}
        </div>
      </div>
    </section>
  )
}
