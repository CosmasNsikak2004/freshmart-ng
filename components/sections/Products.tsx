'use client'
import { useState } from 'react'
import { PRODUCTS } from '../../data/products'
import { useCart } from '../../hooks/useCart'

const TABS = ['All', 'Fruits', 'Vegetables', 'Drinks', 'Snacks']

export default function Products() {
  const [activeTab, setActiveTab] = useState('All')
  const [favorites, setFavorites] = useState<number[]>([])
  const { addItem, items } = useCart()

  const filtered = activeTab === 'All' ? PRODUCTS : PRODUCTS.filter(p => p.category === activeTab.toLowerCase())
  const toggleFav = (id: number) => setFavorites(prev => prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id])
  const isInCart = (id: number) => items.some(i => i.id === id)

  return (
    <section id="products" style={{ padding: '96px 5%', background: 'var(--bg)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'var(--green-pale)', color: '#1B6B3A', fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', padding: '5px 12px', borderRadius: '99px', marginBottom: '16px' }}>
          🛍️ Our Products
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '32px', gap: '20px', flexWrap: 'wrap' }}>
          <div>
            <h2 style={{ fontFamily: 'Georgia, serif', fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)', fontWeight: 800, lineHeight: 1.15, letterSpacing: '-0.03em', color: 'var(--text)', marginBottom: '12px' }}>Fresh Picks of the Week</h2>
            <p style={{ fontSize: '1rem', color: 'var(--text2)', maxWidth: 480 }}>Sourced fresh daily from local farms and trusted suppliers.</p>
          </div>
          <a href="#" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#1B6B3A', fontSize: '0.875rem', fontWeight: 600, padding: '8px 16px', borderRadius: '99px', border: '1px solid rgba(27,107,58,0.2)', textDecoration: 'none', whiteSpace: 'nowrap' }}
            onMouseEnter={e => (e.currentTarget.style.background = 'var(--green-pale)')}
            onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
          >View All Products →</a>
        </div>

        <div style={{ display: 'flex', gap: '4px', marginBottom: '36px', background: 'var(--bg2)', padding: '4px', borderRadius: '99px', width: 'fit-content', flexWrap: 'wrap' }}>
          {TABS.map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)} style={{ padding: '8px 20px', borderRadius: '99px', fontSize: '0.85rem', fontWeight: activeTab === tab ? 600 : 500, color: activeTab === tab ? '#1B6B3A' : 'var(--text3)', background: activeTab === tab ? 'var(--card)' : 'transparent', border: 'none', cursor: 'pointer', boxShadow: activeTab === tab ? '0 1px 3px rgba(0,0,0,0.08)' : 'none', transition: 'all 0.2s', fontFamily: 'inherit' }}>
              {tab}
            </button>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px' }}>
          {filtered.map(product => (
            <div key={product.id} style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: '20px', overflow: 'hidden', transition: 'transform 0.22s, box-shadow 0.22s', cursor: 'pointer' }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.09)' }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none' }}
            >
              <div style={{ width: '100%', aspectRatio: '4/3', background: 'var(--bg2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '56px', position: 'relative' }}>
                {product.emoji}
                {product.badge && (
                  <div style={{ position: 'absolute', top: 10, left: 10, padding: '3px 8px', borderRadius: '6px', fontSize: '0.68rem', fontWeight: 700, background: product.badge === 'sale' ? '#E84040' : product.badge === 'new' ? '#F5A623' : '#FF5722', color: '#fff' }}>
                    {product.badgeLabel}
                  </div>
                )}
                <button onClick={e => { e.stopPropagation(); toggleFav(product.id) }} style={{ position: 'absolute', top: 10, right: 10, width: 32, height: 32, borderRadius: '50%', background: 'var(--card)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '15px', cursor: 'pointer' }}>
                  {favorites.includes(product.id) ? '❤️' : '🤍'}
                </button>
              </div>
              <div style={{ padding: '16px' }}>
                <div style={{ fontSize: '0.7rem', color: '#1B6B3A', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '4px' }}>{product.category}</div>
                <div style={{ fontSize: '0.92rem', fontWeight: 600, color: 'var(--text)', marginBottom: '8px', lineHeight: 1.3 }}>{product.name}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginBottom: '12px' }}>
                  <span style={{ color: '#F5A623', fontSize: '12px' }}>★★★★★</span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text3)' }}>{product.rating} ({product.reviews})</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div>
                    <div style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text)' }}>₦{product.price.toLocaleString()}</div>
                    {product.oldPrice && <div style={{ fontSize: '0.75rem', color: 'var(--text3)', textDecoration: 'line-through' }}>₦{product.oldPrice.toLocaleString()}</div>}
                  </div>
                  <button onClick={() => addItem(product)} style={{ width: 36, height: 36, borderRadius: '50%', background: isInCart(product.id) ? '#F5A623' : '#1B6B3A', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px', cursor: 'pointer', border: 'none', boxShadow: '0 3px 10px rgba(27,107,58,0.3)', transition: 'transform 0.2s, background 0.2s', fontFamily: 'inherit' }}
                    onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.1)')}
                    onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
                  >
                    {isInCart(product.id) ? '✓' : '+'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
