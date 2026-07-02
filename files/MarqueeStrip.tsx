const ITEMS = [
  'Paneer Butter Masala', 'Cold Coffee', 'Cheese Burger', 'Dal Tadka',
  'Veg Chowmein', 'Matka Kulfi', 'Butter Naan', 'Paneer Chilli',
  'Mango Shake', 'Handi Paneer', 'Chole Bhature', 'Veg Roll',
];

export default function MarqueeStrip() {
  return (
    <div style={{
      width: '100%', overflow: 'hidden',
      background: 'var(--ember)', color: 'var(--bg)',
      padding: '10px 0',
      borderTop: '1px solid rgba(0,0,0,0.10)',
      borderBottom: '1px solid rgba(0,0,0,0.10)',
    }}>
      <div className="marquee-track" style={{
        display: 'flex', whiteSpace: 'nowrap', gap: '0px',
      }}>
        {/* four passes ensures seamless loop at any screen width */}
        {Array.from({ length: 4 }).map((_, pass) => (
          <div key={pass} style={{ display: 'flex', alignItems: 'center', gap: '0px' }}>
            {ITEMS.map((item, j) => (
              <span key={j} style={{ display: 'inline-flex', alignItems: 'center' }}>
                <span style={{
                  fontFamily: 'var(--font-display)', fontWeight: 800,
                  fontSize: 'clamp(13px, 1.4vw, 17px)',
                  textTransform: 'uppercase', letterSpacing: '0.05em',
                  padding: '0 22px',
                }}>{item}</span>
                <span style={{ fontSize: 10, opacity: 0.55, marginRight: 4 }}>✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
