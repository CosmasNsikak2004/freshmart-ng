'use client'

const WHY = [
  { icon: '⚡', bg: '#E8F5EE', title: 'Lightning Fast Delivery', desc: 'Get your groceries delivered in under 2 hours. We operate 7 days a week including public holidays.' },
  { icon: '🌿', bg: '#FFF3E0', title: 'Always Fresh Products', desc: 'We source directly from local farms every morning. If it is not fresh, we do not stock it.' },
  { icon: '💰', bg: '#E3F2FD', title: 'Best Market Prices', desc: 'We match or beat market rates on all products. Plus weekly discounts and member-exclusive deals.' },
  { icon: '🛡️', bg: '#F3E5F5', title: '100% Trusted & Secure', desc: 'Over 15,000 customers trust us. Secure checkout, easy returns, and dedicated customer support.' },
]

export default function WhyUs() {
  return (
    <section id="why-us" style={{ padding: '96px 5%', background: 'var(--bg)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'var(--green-pale)', color: '#1B6B3A', fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', padding: '5px 12px', borderRadius: '99px', marginBottom: '16px' }}>
          💎 Why FreshMart NG
        </div>
        <h2 style={{ fontFamily: 'Georgia, serif', fontSize: 'clamp(1.8rem, 3.5vw, 2.6rem)', fontWeight: 800, lineHeight: 1.15, letterSpacing: '-0.03em', color: 'var(--text)', marginBottom: '12px' }}>
          The Smarter Way to Shop Groceries
        </h2>
        <p style={{ fontSize: '1rem', color: 'var(--text2)', maxWidth: 480, marginBottom: '52px' }}>
          We are not just a grocery store. We are your kitchen partner.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px' }}>
          {WHY.map((item, i) => (
            <div key={i} style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: '20px', padding: '32px 24px', transition: 'transform 0.22s, box-shadow 0.22s' }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.09)' }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none' }}
            >
              <div style={{ width: 56, height: 56, borderRadius: '14px', background: item.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '26px', marginBottom: '20px' }}>{item.icon}</div>
              <div style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text)', marginBottom: '8px' }}>{item.title}</div>
              <div style={{ fontSize: '0.875rem', color: 'var(--text2)', lineHeight: 1.65 }}>{item.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
