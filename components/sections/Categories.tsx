'use client'
import { CATEGORIES } from '../../data/products'

export default function Categories() {
  return (
    <section id="categories" style={{ padding: '96px 5%', background: 'var(--bg2)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'var(--green-pale)', color: '#1B6B3A', fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', padding: '5px 12px', borderRadius: '99px', marginBottom: '16px' }}>
          🥗 Browse by Category
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '48px', gap: '20px', flexWrap: 'wrap' }}>
          <h2 style={{ fontFamily: 'Georgia, serif', fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)', fontWeight: 800, lineHeight: 1.15, letterSpacing: '-0.03em', color: 'var(--text)' }}>
            Everything You Need,<br />All in One Place
          </h2>
          <a href="#" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#1B6B3A', fontSize: '0.875rem', fontWeight: 600, padding: '8px 16px', borderRadius: '99px', border: '1px solid rgba(27,107,58,0.2)', textDecoration: 'none', whiteSpace: 'nowrap' }}
            onMouseEnter={e => (e.currentTarget.style.background = 'var(--green-pale)')}
            onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
          >View All →</a>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '16px' }}>
          {CATEGORIES.map((cat, i) => (
            <div key={i} style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: '20px', padding: '28px 16px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px', textAlign: 'center', cursor: 'pointer', transition: 'transform 0.22s, box-shadow 0.22s, border-color 0.22s' }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-5px)'; e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.09)'; e.currentTarget.style.borderColor = 'rgba(27,107,58,0.2)' }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.borderColor = 'var(--border)' }}
            >
              <div style={{ fontSize: '36px' }}>{cat.emoji}</div>
              <div style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text)' }}>{cat.name}</div>
              <div style={{ fontSize: '0.72rem', color: 'var(--text3)' }}>{cat.count}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
