'use client'
import { useCart } from '../../hooks/useCart'

export default function CartDrawer() {
  const { items, isOpen, closeCart, updateQty, getTotal } = useCart()
  const total = getTotal()

  return (
    <>
      {isOpen && <div onClick={closeCart} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', zIndex: 1040, backdropFilter: 'blur(2px)' }} />}
      <div style={{ position: 'fixed', top: 0, right: isOpen ? 0 : '-440px', width: 'min(440px, 95vw)', height: '100vh', background: 'var(--card)', zIndex: 1050, boxShadow: '-8px 0 32px rgba(0,0,0,0.15)', transition: 'right 0.4s cubic-bezier(0.4,0,0.2,1)', display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '20px 24px', borderBottom: '1px solid var(--border)' }}>
          <h3 style={{ fontWeight: 700, fontSize: '1.1rem', fontFamily: 'inherit' }}>🛒 My Cart <span style={{ color: 'var(--text3)', fontWeight: 400, fontSize: '0.85rem' }}>({items.length} items)</span></h3>
          <button onClick={closeCart} style={{ width: 36, height: 36, borderRadius: '50%', background: 'var(--bg2)', border: '1px solid var(--border)', cursor: 'pointer', fontSize: 16 }}>✕</button>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: '20px 24px' }}>
          {items.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 20px' }}>
              <div style={{ fontSize: 56, marginBottom: 16 }}>🛒</div>
              <h4 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: 8 }}>Your cart is empty</h4>
              <p style={{ fontSize: '0.875rem', color: 'var(--text3)' }}>Add some fresh groceries to get started!</p>
            </div>
          ) : (
            items.map(item => (
              <div key={item.id} style={{ display: 'flex', gap: 14, alignItems: 'center', padding: '14px 0', borderBottom: '1px solid var(--border)' }}>
                <div style={{ fontSize: 32, width: 52, height: 52, background: 'var(--bg2)', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{item.emoji}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '0.875rem', fontWeight: 600, marginBottom: 2 }}>{item.name.split('—')[0].trim()}</div>
                  <div style={{ fontSize: '0.85rem', color: '#1B6B3A', fontWeight: 700 }}>₦{item.price.toLocaleString()}</div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
                  <button onClick={() => updateQty(item.id, item.qty - 1)} style={{ width: 28, height: 28, borderRadius: '50%', border: '1px solid var(--border)', background: 'var(--bg2)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontSize: 16, fontWeight: 700 }}>−</button>
                  <span style={{ fontSize: '0.875rem', fontWeight: 700, minWidth: 18, textAlign: 'center' }}>{item.qty}</span>
                  <button onClick={() => updateQty(item.id, item.qty + 1)} style={{ width: 28, height: 28, borderRadius: '50%', border: '1px solid var(--border)', background: 'var(--bg2)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', fontSize: 16, fontWeight: 700 }}>+</button>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div style={{ padding: '20px 24px', borderTop: '1px solid var(--border)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <span style={{ fontSize: '0.875rem', color: 'var(--text2)' }}>Total</span>
              <span style={{ fontSize: '1.3rem', fontWeight: 800, color: '#1B6B3A' }}>₦{total.toLocaleString()}</span>
            </div>
            <button style={{ width: '100%', padding: 14, background: '#1B6B3A', color: 'white', borderRadius: '99px', fontSize: '0.95rem', fontWeight: 700, cursor: 'pointer', border: 'none', fontFamily: 'inherit' }}
              onClick={() => alert('Checkout coming soon! Order via WhatsApp for now.')}
            >Proceed to Checkout →</button>
            <a href="https://wa.me/2348000000000" target="_blank" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, marginTop: 12, padding: '12px', background: '#25D366', color: 'white', borderRadius: '99px', fontSize: '0.875rem', fontWeight: 600, textDecoration: 'none' }}>
              💬 Order via WhatsApp
            </a>
          </div>
        )}
      </div>
    </>
  )
}
