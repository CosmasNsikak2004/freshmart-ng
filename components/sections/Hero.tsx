'use client'
import Link from 'next/link'

export default function Hero() {
  return (
    <section style={{ minHeight: '100svh', display: 'grid', gridTemplateColumns: '1fr 1fr', alignItems: 'center', padding: '100px 5% 60px', gap: '40px', position: 'relative', overflow: 'hidden', background: 'var(--bg)' }}>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse 60% 60% at 70% 50%, rgba(27,107,58,0.07) 0%, transparent 70%), radial-gradient(ellipse 40% 40% at 20% 80%, rgba(245,166,35,0.06) 0%, transparent 60%)', pointerEvents: 'none' }} />

      <div style={{ maxWidth: 580, position: 'relative' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'var(--green-pale)', color: '#1B6B3A', fontSize: '0.8rem', fontWeight: 600, padding: '6px 14px', borderRadius: '99px', border: '1px solid rgba(27,107,58,0.15)', marginBottom: '24px' }}>
          <span style={{ width: 8, height: 8, background: '#4CAF73', borderRadius: '50%', display: 'inline-block' }}></span>
          🚀 Now delivering in Port Harcourt, Lagos & Abuja
        </div>

        <h1 style={{ fontFamily: 'Georgia, serif', fontSize: 'clamp(2.6rem, 5vw, 4rem)', fontWeight: 800, lineHeight: 1.1, letterSpacing: '-0.03em', color: 'var(--text)', marginBottom: '20px' }}>
          Fresh Groceries{' '}
          <span style={{ color: '#1B6B3A' }}>Delivered</span>{' '}
          <span style={{ position: 'relative', display: 'inline-block' }}>
            Fast
            <span style={{ position: 'absolute', bottom: '-2px', left: 0, right: 0, height: '4px', background: 'linear-gradient(90deg, #F5A623, #D4861A)', borderRadius: '2px' }} />
          </span>{' '}
          to Your Door
        </h1>

        <p style={{ fontSize: '1.05rem', color: 'var(--text2)', marginBottom: '36px', lineHeight: 1.7, maxWidth: 480 }}>
          Shop premium fresh produce, household essentials, drinks and more. We deliver in under 2 hours right to your doorstep, every day.
        </p>

        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '44px' }}>
          <Link href="#products" style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', background: '#1B6B3A', color: '#fff', padding: '14px 28px', borderRadius: '99px', fontSize: '0.95rem', fontWeight: 600, textDecoration: 'none', boxShadow: '0 6px 24px rgba(27,107,58,0.3)', transition: 'all 0.2s' }}
            onMouseEnter={e => { e.currentTarget.style.background = '#2A8A4F'; e.currentTarget.style.transform = 'translateY(-2px)' }}
            onMouseLeave={e => { e.currentTarget.style.background = '#1B6B3A'; e.currentTarget.style.transform = 'translateY(0)' }}
          >🛒 Shop Now</Link>

          <Link href="https://wa.me/2348000000000" target="_blank" style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', background: '#25D366', color: '#fff', padding: '14px 28px', borderRadius: '99px', fontSize: '0.95rem', fontWeight: 600, textDecoration: 'none', boxShadow: '0 6px 24px rgba(37,211,102,0.3)', transition: 'all 0.2s' }}
            onMouseEnter={e => { e.currentTarget.style.background = '#1ebe5e'; e.currentTarget.style.transform = 'translateY(-2px)' }}
            onMouseLeave={e => { e.currentTarget.style.background = '#25D366'; e.currentTarget.style.transform = 'translateY(0)' }}
          >💬 Order via WhatsApp</Link>
        </div>

        <div style={{ display: 'flex', gap: '32px', flexWrap: 'wrap' }}>
          {[{ num: '15k+', label: 'Happy Customers' }, { num: '500+', label: 'Products' }, { num: '<2hr', label: 'Delivery Time' }].map((stat, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: i > 0 ? '32px' : '0' }}>
              {i > 0 && <div style={{ width: 1, height: 40, background: 'var(--border)', marginRight: '-16px' }} />}
              <div>
                <div style={{ fontFamily: 'Georgia, serif', fontSize: '1.8rem', fontWeight: 700, color: 'var(--text)', lineHeight: 1 }}>{stat.num}</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text3)', marginTop: 4 }}>{stat.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <div style={{ width: '100%', maxWidth: 480, aspectRatio: '1', borderRadius: '50%', background: 'radial-gradient(circle at 40% 60%, #E8F5EE, #C8E6D4)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap', gap: '16px', padding: '60px', fontSize: '52px', position: 'relative', overflow: 'hidden' }}>
          🍎🥦🥕🍌🍅🥑🫐🌽🥝🍓
        </div>

        {[
          { style: { top: '10%', left: '-5%', animation: 'float1 4s ease-in-out infinite' }, icon: '🚚', bg: '#E8F5EE', title: 'Fast Delivery', sub: 'Arrives in 90 mins', subColor: 'var(--text3)' },
          { style: { bottom: '20%', left: '-8%', animation: 'float2 4s ease-in-out infinite 0.5s' }, icon: '🧾', bg: '#FFF3E0', title: 'Order #4821', sub: 'On its way ✓', subColor: '#4CAF73' },
          { style: { top: '20%', right: '-2%', animation: 'float1 4s ease-in-out infinite 1s' }, icon: '⭐', bg: '#FFF8E1', title: '4.9 Rating', sub: '2,400 reviews', subColor: 'var(--text3)' },
        ].map((card, i) => (
          <div key={i} style={{ position: 'absolute', ...card.style, background: 'var(--card)', border: '1px solid var(--border)', borderRadius: '14px', padding: '12px 16px', boxShadow: '0 16px 48px rgba(0,0,0,0.12)', display: 'flex', alignItems: 'center', gap: '10px', whiteSpace: 'nowrap' }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: card.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>{card.icon}</div>
            <div>
              <div style={{ fontWeight: 600, color: 'var(--text)', fontSize: '0.85rem' }}>{card.title}</div>
              <div style={{ fontSize: '0.7rem', color: card.subColor, fontWeight: card.subColor === '#4CAF73' ? 600 : 400 }}>{card.sub}</div>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        @keyframes float1 { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-10px); } }
        @keyframes float2 { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(8px); } }
        @media (max-width: 900px) {
          section { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
