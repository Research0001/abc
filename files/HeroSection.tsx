import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ThaliScene from './ThaliScene';

gsap.registerPlugin(ScrollTrigger);

interface Props { isDark: boolean; }

export default function HeroSection({ isDark }: Props) {
  const [spinClicks, setSpinClicks] = useState(0);
  const sectionRef  = useRef<HTMLElement>(null);
  const canvasWrap  = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (rm) return;

    const ctx = gsap.context(() => {
      /* word-by-word entrance */
      gsap.timeline({ defaults: { ease: 'expo.out' } })
        .from('.w-inner',   { y: '110%', duration: 1.05, stagger: 0.06,  delay: 0.2 })
        .from('.hp-badge',  { opacity: 0, x: -18,  duration: 0.65 }, 0.55)
        .from('.hp-stats',  { opacity: 0, x:  18,  duration: 0.65 }, 0.55)
        .from('.hp-desc',   { opacity: 0, y:  14,  duration: 0.55 }, 0.82)
        .from('.hp-hyper',  { opacity: 0, y:  14,  duration: 0.55 }, 0.94)
        .from('.hp-hint',   { opacity: 0,           duration: 0.5  }, 1.15);

      /* parallax: plate drifts up as user scrolls into next section */
      if (canvasWrap.current) {
        gsap.to(canvasWrap.current, {
          y: -80,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end:   'bottom top',
            scrub: 1.4,
          },
        });
      }
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const STATS = [
    { n: '01', l: 'Full web menu' },
    { n: '02', l: '130+ dishes' },
    { n: '03', l: '100 % vegetarian' },
  ];

  return (
    <section ref={sectionRef} id="hero" style={{
      position: 'relative', width: '100%', minHeight: '100vh',
      overflow: 'hidden', background: 'var(--bg)',
      display: 'flex', flexDirection: 'column',
    }}>
      {/* ambient radial glow */}
      <div style={{
        position: 'absolute', top: '-10%', right: '-5%',
        width: '60vw', height: '60vw',
        background: isDark
          ? 'radial-gradient(circle, rgba(224,90,31,0.13) 0%, transparent 65%)'
          : 'radial-gradient(circle, rgba(224,90,31,0.06) 0%, transparent 65%)',
        filter: 'blur(48px)', pointerEvents: 'none', zIndex: 0,
      }} />

      <div style={{ height: 72 }} />

      <div style={{ position: 'relative', flex: 1, minHeight: 560 }}>

        {/* ── MEGA HEADLINE ── */}
        <div style={{
          position: 'absolute',
          bottom: 'clamp(52px, 9vh, 108px)',
          left: 0, right: 0,
          padding: '0 clamp(18px,5vw,72px)',
          zIndex: 4, pointerEvents: 'none', userSelect: 'none',
        }}>
          {['BOLD', 'TRADITION.'].map((word, i) => (
            <div key={i}
              className={i === 0 ? 'float-word-1' : 'float-word-2'}
              style={{ overflow: 'hidden', lineHeight: 0.86 }}
            >
              <span className="w-inner" style={{
                display: 'block',
                fontFamily: 'var(--font-display)', fontWeight: 900,
                fontSize: 'clamp(52px, 11.5vw, 168px)',
                letterSpacing: '0.02em', textTransform: 'uppercase',
                color: 'var(--text)',
              }}>{word}</span>
            </div>
          ))}
        </div>

        {/* ── LEFT: description ── */}
        <div className="hp-badge" style={{
          position: 'absolute', top: '24%', left: 'clamp(18px,6.5vw,84px)',
          transform: 'translateY(-50%)', zIndex: 20,
        }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 6, marginBottom: 10,
          }}>
            <div style={{
              width: 6, height: 6, borderRadius: '50%',
              background: 'var(--ember)',
              boxShadow: '0 0 0 0 rgba(224,90,31,0.5)',
              animation: 'pulseDot 2.2s ease-out infinite',
            }} />
            <span style={{
              fontFamily: 'var(--font-label)', fontSize: 10, fontWeight: 600,
              letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--ember)',
            }}>Pure Veg · Open Daily</span>
          </div>
          <p style={{
            fontFamily: 'var(--font-body)', fontWeight: 300, fontStyle: 'italic',
            fontSize: 'clamp(12px,1.05vw,15px)', lineHeight: 1.68,
            color: 'var(--muted)', maxWidth: 240, margin: 0,
          }}>
            The food that built this town's late-night legend.
            Every dish made to order, every time.
          </p>
        </div>

        {/* ── TOP-RIGHT: numbered stats ── */}
        <div className="hp-stats" style={{
          position: 'absolute', top: 'clamp(18px,3vh,34px)',
          right: 'clamp(18px,4.5vw,72px)',
          display: 'flex', flexDirection: 'column', gap: 9, zIndex: 20,
        }}>
          {STATS.map(s => (
            <div key={s.n} style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
              <span style={{
                fontFamily: 'var(--font-label)', fontSize: 9, fontWeight: 700,
                color: 'var(--ember)', letterSpacing: '0.08em',
              }}>{s.n}</span>
              <span style={{
                fontFamily: 'var(--font-label)', fontSize: 11, color: 'var(--muted)',
              }}>{s.l}</span>
            </div>
          ))}
        </div>

        {/* ── CENTER: 3D Thali ── */}
        <div ref={canvasWrap} className="zero-gravity-float" style={{
          position: 'absolute', top: '38%', left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 'clamp(320px, 54vw, 720px)',
          height: 'clamp(320px, 54vw, 720px)',
          zIndex: 10,
        }}>
          <ThaliScene spinClicks={spinClicks} isDark={isDark} />
        </div>

        {/* ── RIGHT: hover hint + hyper button ── */}
        <div className="hp-hyper" style={{
          position: 'absolute', top: '44%', right: 'clamp(18px,4.5vw,72px)',
          transform: 'translateY(-50%)', zIndex: 20,
          display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 12,
        }}>
          <p className="hp-hint" style={{
            fontFamily: 'var(--font-body)', fontWeight: 300, fontStyle: 'italic',
            fontSize: 'clamp(12px,1.05vw,15px)', lineHeight: 1.68,
            color: 'var(--muted)', textAlign: 'right', maxWidth: 230,
          }}>
            Hover each item on the thali<br />to reveal its story.
          </p>

          <button
            onClick={() => setSpinClicks(p => p + 1)}
            aria-label="Hyper rotate the thali"
            style={{
              display: 'flex', alignItems: 'center', gap: 8,
              padding: '12px 24px', borderRadius: 9999,
              background: 'var(--text)', color: 'var(--bg)',
              border: 'none', cursor: 'pointer',
              fontFamily: 'var(--font-label)', fontSize: 14, fontWeight: 600,
              letterSpacing: '0.02em',
              transition: 'transform 0.2s ease, box-shadow 0.2s ease',
              boxShadow: isDark ? '0 4px 22px rgba(0,0,0,0.45)' : '0 4px 18px rgba(0,0,0,0.12)',
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLElement).style.transform = 'scale(1.06)';
              (e.currentTarget as HTMLElement).style.boxShadow = isDark
                ? '0 8px 32px rgba(0,0,0,0.55)' : '0 8px 28px rgba(0,0,0,0.18)';
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLElement).style.transform = 'scale(1)';
              (e.currentTarget as HTMLElement).style.boxShadow = isDark
                ? '0 4px 22px rgba(0,0,0,0.45)' : '0 4px 18px rgba(0,0,0,0.12)';
            }}
          >
            <svg width="12" height="12" viewBox="0 0 13 13" fill="currentColor">
              <polygon points="2,1 12,6.5 2,12" />
            </svg>
            Hyper Rotate
          </button>
        </div>

        {/* ── BOTTOM ROW ── */}
        <div style={{
          position: 'absolute', bottom: 'clamp(20px,3.5vh,46px)',
          left: 0, right: 0, padding: '0 clamp(18px,4.5vw,72px)',
          display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between',
          zIndex: 20,
        }}>
          {/* social proof badge */}
          <div className="hp-desc" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ display: 'flex' }}>
              {[1, 2, 3].map((n, i) => (
                <div key={n} style={{
                  width: 28, height: 28, borderRadius: '50%',
                  background: `hsl(${n * 40 + 10}, 65%, 55%)`,
                  border: '2.5px solid var(--bg)',
                  marginLeft: i ? -8 : 0,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: 'var(--font-display)', fontWeight: 700,
                  fontSize: 11, color: '#fff',
                }}>
                  {['A', 'R', 'S'][i]}
                </div>
              ))}
            </div>
            <div>
              <div style={{
                fontFamily: 'var(--font-display)', fontWeight: 700,
                fontSize: 16, color: 'var(--text)', lineHeight: 1,
              }}>10K+</div>
              <div style={{
                fontFamily: 'var(--font-label)', fontSize: 9,
                color: 'var(--muted)', letterSpacing: '0.09em',
              }}>HAPPY CUSTOMERS</div>
            </div>
          </div>

          {/* scroll indicator */}
          <div style={{
            position: 'absolute', left: '50%', bottom: -24,
            transform: 'translateX(-50%)',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
          }}>
            <div style={{
              width: 1, height: 40,
              background: 'var(--muted)', opacity: 0.28,
              animation: 'scrollFade 2.2s ease-in-out infinite',
            }} />
            <a href="#menu" style={{
              fontFamily: 'var(--font-label)', fontSize: 9,
              letterSpacing: '0.13em', textTransform: 'uppercase',
              color: 'var(--muted)', textDecoration: 'none',
            }}>Scroll</a>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes pulseDot {
          0%   { box-shadow: 0 0 0 0 rgba(224,90,31,0.6); }
          70%  { box-shadow: 0 0 0 7px rgba(224,90,31,0); }
          100% { box-shadow: 0 0 0 0 rgba(224,90,31,0); }
        }
      `}</style>
    </section>
  );
}
