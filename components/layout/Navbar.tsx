'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useCart } from '../../hooks/useCart'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const { getCount, openCart } = useCart()
  const [count, setCount] = useState(0)

  useEffect(() => {
    setCount(getCount())
  }, [getCount])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
        padding: '0 5%', height: scrolled ? '62px' : '68px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '24px',
        background: scrolled ? 'rgba(250,250,248,0.92)' : 'transparent',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        boxShadow: scrolled ? '0 1px 0 rgba(0,0,0,0.08), 0 4px 24px rgba(0,0,0,0.06)' : 'none',
        transition: 'all 0.22s cubic-bezier(0.4,0,0.2,1)',
      }}>
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', fontWeight: 700, fontSize: '1.25rem', letterSpacing: '-0.02em', textDecoration: 'none', color: 'inherit' }}>
          <div style={{ width: 36, height: 36, background: 'linear-gradient(135deg, #1B6B3A, #2A8A4F)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>🛒</div>
          <span style={{ color: '#1B6B3A' }}>Fresh<span style={{ color: '#F5A623' }}>Mart</span></span>
          <span style={{ color: '#8A8A8A', fontSize: '0.75rem', fontWeight: 500 }}>NG</span>
        </Link>

        <ul style={{ display: 'flex', alignItems: 'center', gap: '2px', listStyle: 'none', margin: 0, padding: 0 }} className="nav-desktop">
          {['Categories', 'Products', 'Offers', 'Reviews', 'Contact'].map(link => (
            <li key={link}>
              <Link href={`#${link.toLowerCase()}`} style={{ padding: '7px 13px', borderRadius: 8, fontSize: '0.875rem', fontWeight: 500, color: 'var(--text2)', textDecoration: 'none', display: 'block' }}
                onMouseEnter={e => (e.currentTarget.style.background = 'var(--bg2)')}
                onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
              >{link}</Link>
            </li>
          ))}
        </ul>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button onClick={() => setSearchOpen(true)} style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: '99px', padding: '7px 14px', fontSize: '0.85rem', color: 'var(--text3)', cursor: 'pointer' }}>
            🔍 <span className="nav-desktop">Search…</span>
          </button>

          <button onClick={openCart} style={{ width: 38, height: 38, borderRadius: '50%', background: 'var(--bg2)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', position: 'relative', fontSize: '16px' }}>
            🛒
            {count > 0 && (
              <span style={{ position: 'absolute', top: -3, right: -3, background: '#E84040', color: '#fff', fontSize: 10, fontWeight: 700, width: 16, height: 16, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{count}</span>
            )}
          </button>

          <Link href="#contact" className="nav-desktop" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: '#1B6B3A', color: '#fff', padding: '9px 20px', borderRadius: '99px', fontSize: '0.875rem', fontWeight: 600, textDecoration: 'none' }}
            onMouseEnter={e => (e.currentTarget.style.background = '#2A8A4F')}
            onMouseLeave={e => (e.currentTarget.style.background = '#1B6B3A')}
          >Order Now</Link>

          <button onClick={() => setMobileOpen(!mobileOpen)} className="nav-mobile" style={{ display: 'none', flexDirection: 'column', gap: '5px', padding: '8px', cursor: 'pointer', background: 'none', border: 'none' }}>
            <span style={{ display: 'block', width: 22, height: 2, background: 'var(--text)', borderRadius: 2, transition: 'all 0.2s', transform: mobileOpen ? 'translateY(7px) rotate(45deg)' : 'none' }}></span>
            <span style={{ display: 'block', width: 22, height: 2, background: 'var(--text)', borderRadius: 2, opacity: mobileOpen ? 0 : 1 }}></span>
            <span style={{ display: 'block', width: 22, height: 2, background: 'var(--text)', borderRadius: 2, transition: 'all 0.2s', transform: mobileOpen ? 'translateY(-7px) rotate(-45deg)' : 'none' }}></span>
          </button>
        </div>
      </nav>

      <div style={{ position: 'fixed', top: 0, right: mobileOpen ? 0 : '-100%', width: 'min(320px, 85vw)', height: '100vh', background: 'var(--card)', zIndex: 999, padding: '80px 24px 32px', display: 'flex', flexDirection: 'column', gap: '8px', boxShadow: '-8px 0 32px rgba(0,0,0,0.15)', transition: 'right 0.35s cubic-bezier(0.4,0,0.2,1)' }}>
        {['Categories', 'Products', 'Offers', 'Reviews', 'Contact'].map(link => (
          <Link key={link} href={`#${link.toLowerCase()}`} onClick={() => setMobileOpen(false)} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '13px 16px', borderRadius: '14px', fontWeight: 500, color: 'var(--text2)', textDecoration: 'none' }}
            onMouseEnter={e => (e.currentTarget.style.background = 'var(--green-pale)')}
            onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
          >{link}</Link>
        ))}
        <Link href="https://wa.me/2348000000000" style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', gap: '12px', padding: '13px 16px', borderRadius: '14px', background: 'var(--green-pale)', color: '#1B6B3A', fontWeight: 600, textDecoration: 'none' }}>
          💬 Order on WhatsApp
        </Link>
      </div>

      {mobileOpen && <div onClick={() => setMobileOpen(false)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', zIndex: 998, backdropFilter: 'blur(2px)' }} />}

      {searchOpen && (
        <div onClick={() => setSearchOpen(false)} style={{ position: 'fixed', inset: 0, zIndex: 1100, display: 'flex', alignItems: 'flex-start', justifyContent: 'center', paddingTop: '80px', background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(6px)' }}>
          <div onClick={e => e.stopPropagation()} style={{ width: '100%', maxWidth: 600, background: 'var(--card)', borderRadius: 28, border: '1px solid var(--border)', boxShadow: '0 16px 48px rgba(0,0,0,0.12)', overflow: 'hidden' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '16px 20px', borderBottom: '1px solid var(--border)' }}>
              <span>🔍</span>
              <input autoFocus placeholder="Search for tomatoes, rice, drinks…" style={{ flex: 1, fontSize: '1rem', fontFamily: 'inherit', color: 'var(--text)', background: 'none', border: 'none', outline: 'none' }} />
              <button onClick={() => setSearchOpen(false)} style={{ color: 'var(--text3)', fontSize: 20, background: 'none', border: 'none', cursor: 'pointer' }}>✕</button>
            </div>
            <div style={{ padding: '16px 20px' }}>
              <p style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text3)', fontWeight: 600, marginBottom: 10 }}>Popular searches</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {['🍅 Tomatoes', '🍚 Rice', '🫙 Palm Oil', '🍗 Chicken', '🍜 Indomie', '🥤 Zobo', '🍌 Plantain', '🥚 Eggs'].map(tag => (
                  <button key={tag} onClick={() => setSearchOpen(false)} style={{ padding: '6px 14px', borderRadius: '99px', background: 'var(--bg2)', border: '1px solid var(--border)', fontSize: '0.82rem', cursor: 'pointer', fontFamily: 'inherit' }}>{tag}</button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .nav-desktop { display: none !important; }
          .nav-mobile { display: flex !important; }
        }
      `}</style>
    </>
  )
}
