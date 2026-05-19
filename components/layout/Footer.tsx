'use client'

export default function Footer() {
  return (
    <footer style={{ background: '#0C1A10', color: 'rgba(255,255,255,0.7)', padding: '72px 5% 32px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '48px', paddingBottom: '48px', borderBottom: '1px solid rgba(255,255,255,0.08)', marginBottom: '32px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontWeight: 700, fontSize: '1.25rem', marginBottom: 16 }}>
              <div style={{ width: 36, height: 36, background: 'linear-gradient(135deg, #1B6B3A, #2A8A4F)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>🛒</div>
              <span style={{ color: 'white' }}>Fresh<span style={{ color: '#F5A623' }}>Mart</span></span>
              <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.75rem', fontWeight: 500 }}>NG</span>
            </div>
            <p style={{ fontSize: '0.875rem', lineHeight: 1.7, marginBottom: 20 }}>Nigeria's most loved premium grocery delivery service. Fresh products, fast delivery, unbeatable prices.</p>
            <div style={{ display: 'flex', gap: 10 }}>
              {['📸', '𝕏', '📘', '🎵'].map((icon, i) => (
                <a key={i} href="#" style={{ width: 36, height: 36, borderRadius: '50%', border: '1px solid rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, transition: 'background 0.2s', textDecoration: 'none' }}
                  onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.1)')}
                  onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                >{icon}</a>
              ))}
            </div>
          </div>

          <div>
            <h4 style={{ color: 'white', fontSize: '0.9rem', fontWeight: 700, marginBottom: 20, fontFamily: 'inherit' }}>Quick Links</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
              {['Categories', 'Products', 'Special Offers', 'Track My Order', 'Bulk Orders'].map(link => (
                <li key={link}><a href="#" style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.55)', textDecoration: 'none', transition: 'color 0.2s' }}
                  onMouseEnter={e => (e.currentTarget.style.color = '#4CAF73')}
                  onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.55)')}
                >{link}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 style={{ color: 'white', fontSize: '0.9rem', fontWeight: 700, marginBottom: 20, fontFamily: 'inherit' }}>Company</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
              {['About Us', 'Careers', 'Blog', 'Privacy Policy', 'Terms of Service'].map(link => (
                <li key={link}><a href="#" style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.55)', textDecoration: 'none', transition: 'color 0.2s' }}
                  onMouseEnter={e => (e.currentTarget.style.color = '#4CAF73')}
                  onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.55)')}
                >{link}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 style={{ color: 'white', fontSize: '0.9rem', fontWeight: 700, marginBottom: 20, fontFamily: 'inherit' }}>Contact Us</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {[
                { icon: '📍', text: '14 Rumuola Road, Port Harcourt, Rivers State' },
                { icon: '📞', text: '+234 800 FRESH MART' },
                { icon: '✉️', text: 'hello@freshmart.ng' },
                { icon: '🕐', text: 'Mon – Sun, 7AM – 10PM' },
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontSize: '0.85rem' }}>
                  <span style={{ fontSize: 16, marginTop: 1, flexShrink: 0 }}>{item.icon}</span>
                  <span>{item.text}</span>
                </div>
              ))}
            </div>
            <div style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 14, height: 80, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', color: 'rgba(255,255,255,0.35)', gap: 8, marginTop: 16, cursor: 'pointer' }}>
              🗺️ View on Google Maps
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
          <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.35)' }}>© 2026 FreshMart NG. All rights reserved.</p>
          <div style={{ display: 'flex', gap: 16 }}>
            {['Privacy', 'Terms', 'Cookies'].map(link => (
              <a key={link} href="#" style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.35)', textDecoration: 'none', transition: 'color 0.2s' }}
                onMouseEnter={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.7)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.35)')}
              >{link}</a>
            ))}
          </div>
          <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.35)' }}>Made with 🇳🇬 in Nigeria</p>
        </div>
      </div>
    </footer>
  )
}
