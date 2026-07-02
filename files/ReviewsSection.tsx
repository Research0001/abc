import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ParticleCard from './ui/ParticleCard';
import { Star } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const REVIEWS = [
  { text: 'The Paneer Butter Masala tastes like it was simmering all morning. Best vegetarian curry in town, full stop.', author: 'Aarav M.', role: 'Regular · Dine-in', avatar: 'https://i.pravatar.cc/150?u=aarav' },
  { text: 'Ordered the Handi Paneer combo for the family — naan was hot, curry was rich, nothing was soggy by the time we got home.', author: 'Priya S.', role: 'Family Order · Takeaway', avatar: 'https://i.pravatar.cc/150?u=priya' },
  { text: 'Came for the Chinese section out of curiosity and stayed for the Hakka Noodles. Wok flavour was spot on, not oily at all.', author: 'Rohit V.', role: 'First Visit', avatar: 'https://i.pravatar.cc/150?u=rohit' },
  { text: 'Their Mango Shake in summer is unmatched. I come just for that and end up ordering the Malai Kofta every single time.', author: 'Sneha K.', role: 'Weekly Regular', avatar: 'https://i.pravatar.cc/150?u=sneha2' },
  { text: 'Dal Tadka was perfectly balanced — not too heavy, not too thin. Roti kept arriving hot even with a big group.', author: 'Vikram J.', role: 'Group of 6 · Dine-in', avatar: 'https://i.pravatar.cc/150?u=vikram2' },
  { text: 'Office orders their Veg Burger + Fries combo almost weekly now. Consistent quality, never disappoints.', author: 'Ananya R.', role: 'Office Order · Weekly', avatar: 'https://i.pravatar.cc/150?u=ananya' },
];

export default function ReviewsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (rm) return;
    const ctx = gsap.context(() => {
      gsap.from('.reviews-heading', {
        opacity: 0, y: 36, duration: 0.8, ease: 'expo.out',
        scrollTrigger: { trigger: '.reviews-heading', start: 'top 86%', once: true },
      });
      gsap.from('.review-card', {
        opacity: 0, y: 42, scale: 0.96,
        duration: 0.7, stagger: 0.1, ease: 'expo.out',
        scrollTrigger: { trigger: '.review-card', start: 'top 88%', once: true },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="reviews" style={{
      padding: 'clamp(80px,10vh,128px) clamp(18px,4.5vw,68px)',
      background: 'var(--bg)',
    }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>

        <div className="reviews-heading" style={{ textAlign: 'center', marginBottom: 64 }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 7,
            fontFamily: 'var(--font-label)', fontSize: 11, fontWeight: 700,
            letterSpacing: '0.14em', textTransform: 'uppercase',
            color: 'var(--ember)', marginBottom: 14,
          }}>
            <div style={{
              width: 5, height: 5, borderRadius: '50%', background: 'var(--ember)',
              animation: 'pulseDot 2.2s ease-out infinite',
            }} />
            Real guests, real tables
          </div>
          <h2 style={{
            fontFamily: 'var(--font-display)', fontWeight: 900,
            fontSize: 'clamp(36px,5vw,58px)', letterSpacing: '-0.04em',
            color: 'var(--text)', margin: 0, lineHeight: 1.06,
          }}>What People Say.</h2>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: 22,
        }}>
          {REVIEWS.map((r, i) => (
            <ParticleCard
              key={i}
              className="review-card glass-card"
              style={{
                padding: 30, borderRadius: 18,
                border: '1px solid var(--border)',
                display: 'flex', flexDirection: 'column', gap: 20,
              }}
            >
              {/* stars */}
              <div style={{ display: 'flex', gap: 3, color: 'var(--amber)' }}>
                {[...Array(5)].map((_, k) => <Star key={k} size={14} fill="currentColor" />)}
              </div>

              {/* quote */}
              <p style={{
                fontFamily: 'var(--font-body)', fontStyle: 'italic',
                fontWeight: 300, fontSize: 15.5, lineHeight: 1.68,
                color: 'var(--text)', flex: 1,
                position: 'relative', zIndex: 2,
              }}>"{r.text}"</p>

              {/* author row */}
              <div style={{
                display: 'flex', alignItems: 'center', gap: 13,
                position: 'relative', zIndex: 2,
              }}>
                <img src={r.avatar} alt={r.author} style={{
                  width: 42, height: 42, borderRadius: '50%', objectFit: 'cover',
                  border: '2px solid var(--border)',
                }} />
                <div>
                  <div style={{
                    fontFamily: 'var(--font-label)', fontWeight: 700,
                    fontSize: 13, color: 'var(--text)', letterSpacing: '0.04em',
                    textTransform: 'uppercase',
                  }}>{r.author}</div>
                  <div style={{
                    fontFamily: 'var(--font-body)', fontSize: 12,
                    color: 'var(--muted)', marginTop: 2,
                  }}>{r.role}</div>
                </div>
              </div>
            </ParticleCard>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes pulseDot {
          0%   { box-shadow: 0 0 0 0 rgba(224,90,31,0.55); }
          70%  { box-shadow: 0 0 0 7px rgba(224,90,31,0);  }
          100% { box-shadow: 0 0 0 0 rgba(224,90,31,0);    }
        }
      `}</style>
    </section>
  );
}
