'use client'
import { useState } from 'react'

export default function WhatsAppFloat() {
  const [hovered, setHovered] = useState(false)

  return (
    <a href="https://wa.me/2348000000000?text=Hi%20FreshMart!%20I%20want%20to%20order%20groceries" target="_blank"
      style={{ position: 'fixed', bottom: 28, right: 28, zIndex: 900, display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 10, textDecoration: 'none' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {hovered && (
        <div style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 14, padding: '10px 14px', fontSize: '0.8rem', fontWeight: 600, color: 'var(--text)', boxShadow: '0 4px 16px rgba(0,0,0,0.09)', whiteSpace: 'nowrap' }}>
          💬 Quick Order on WhatsApp
        </div>
      )}
      <div style={{ width: 56, height: 56, borderRadius: '50%', background: '#25D366', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26, boxShadow: '0 6px 24px rgba(37,211,102,0.4)', transition: 'transform 0.2s', transform: hovered ? 'scale(1.1)' : 'scale(1)', animation: 'waFloat 3s ease-in-out infinite' }}>
        💬
      </div>
      <style>{`@keyframes waFloat { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }`}</style>
    </a>
  )
}
