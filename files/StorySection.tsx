import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function StorySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const col1Ref    = useRef<HTMLDivElement>(null);
  const col2Ref    = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (rm) return;
    const ctx = gsap.context(() => {

      /* copy reveal */
      gsap.from('.story-copy > *', {
        opacity: 0, y: 36,
        duration: 0.85, stagger: 0.12, ease: 'expo.out',
        scrollTrigger: { trigger: '.story-copy', start: 'top 82%', once: true },
      });

      /* image columns parallax */
      gsap.to(col1Ref.current, {
        y: -40,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom', end: 'bottom top',
          scrub: 1.6,
        },
      });
      gsap.to(col2Ref.current, {
        y: 40,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom', end: 'bottom top',
          scrub: 1.6,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="our-story" style={{
      padding: '128px clamp(18px,4.5vw,68px)',
      background: 'var(--bg)', position: 'relative', overflow: 'hidden',
    }}>
      {/* subtle bg glow */}
      <div style={{
        position: 'absolute', bottom: '-20%', left: '-10%',
        width: '50vw', height: '50vw',
        background: 'radial-gradient(circle, rgba(224,90,31,0.07) 0%, transparent 65%)',
        filter: 'blur(60px)', pointerEvents: 'none',
      }} />

      <div style={{
        maxWidth: 1200, margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
        gap: 80, alignItems: 'center',
        position: 'relative',
      }}>

        {/* ── LEFT: text copy ── */}
        <div className="story-copy">
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 7, marginBottom: 20,
            fontFamily: 'var(--font-label)', fontSize: 11, fontWeight: 700,
            letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--ember)',
          }}>
            <div style={{
              width: 5, height: 5, borderRadius: '50%', background: 'var(--ember)',
              animation: 'pulseDot 2.2s ease-out infinite',
            }} />
            Tradition &amp; Taste
          </div>

          <h2 style={{
            fontFamily: 'var(--font-display)', fontWeight: 900,
            fontSize: 'clamp(36px,5vw,58px)', letterSpacing: '-0.04em',
            color: 'var(--text)', marginBottom: 28, lineHeight: 1.06,
          }}>Our Story.</h2>

          <p style={{
            fontFamily: 'var(--font-body)', fontWeight: 400,
            fontSize: 18, color: 'var(--text)', lineHeight: 1.72,
            marginBottom: 18,
            borderLeft: '3px solid var(--ember)', paddingLeft: 18,
          }}>
            Just For You started with a single tandoor, a handful of recipes passed down without
            a written word, and an unshakeable belief that vegetarian food deserves real craft.
          </p>
          <p style={{
            fontFamily: 'var(--font-body)', fontWeight: 300,
            fontSize: 16, color: 'var(--muted)', lineHeight: 1.78, marginBottom: 18,
          }}>
            Today the kitchen runs three lines simultaneously — the tandoor for naan and rotis
            emerging flame-blistered and soft, the wok for Chinese dishes with real wok hei,
            and the curry station for paneer specials that have barely changed in years because,
            frankly, they didn't need to.
          </p>
          <p style={{
            fontFamily: 'var(--font-body)', fontWeight: 300,
            fontSize: 16, color: 'var(--muted)', lineHeight: 1.78,
          }}>
            Every dish leaves the kitchen because someone ordered it — not because it was sitting
            under a heat lamp. That's the promise in the name: made just for you.
          </p>

          <button
            style={{
              marginTop: 38, padding: '15px 38px', borderRadius: 10,
              background: 'var(--ember)', color: '#ffffff',
              border: 'none', cursor: 'pointer',
              fontFamily: 'var(--font-label)', fontWeight: 700, fontSize: 14,
              letterSpacing: '0.04em', textTransform: 'uppercase',
              transition: 'transform .22s ease, box-shadow .22s ease',
              boxShadow: '0 6px 26px rgba(224,90,31,0.38)',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = 'scale(1.05) translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 12px 36px rgba(224,90,31,0.48)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = 'scale(1)';
              e.currentTarget.style.boxShadow = '0 6px 26px rgba(224,90,31,0.38)';
            }}
            onClick={() => {
              const lenis = (window as any).__lenis;
              if (lenis) lenis.scrollTo('#menu', { offset: 0, duration: 1.2 });
            }}
          >
            Explore Our Menu →
          </button>
        </div>

        {/* ── RIGHT: staggered parallax image columns ── */}
        <div style={{
          display: 'flex', gap: 14,
          maxWidth: 440, margin: '0 auto', width: '100%',
          height: 520, overflow: 'hidden',
        }}>
          <div ref={col1Ref} style={{
            display: 'flex', flexDirection: 'column', gap: 14, flex: 1, paddingTop: 36,
          }}>
            <div style={{ flex: 5, borderRadius: 16, overflow: 'hidden', border: '1px solid var(--border)' }}>
              <img src="/our story.webp" alt="Just For You kitchen" loading="lazy"
                style={{ width: '100%', height: '100%', objectFit: 'cover',
                  transition: 'transform .5s ease', display: 'block' }}
                onMouseEnter={e => (e.currentTarget as HTMLImageElement).style.transform = 'scale(1.06)'}
                onMouseLeave={e => (e.currentTarget as HTMLImageElement).style.transform = 'scale(1)'}
              />
            </div>
            <div style={{ flex: 4, borderRadius: 16, overflow: 'hidden', border: '1px solid var(--border)' }}>
              <img src="/menu/cheese-burger.png" alt="Cheese Burger" loading="lazy"
                style={{ width: '100%', height: '100%', objectFit: 'cover',
                  transition: 'transform .5s ease', display: 'block' }}
                onMouseEnter={e => (e.currentTarget as HTMLImageElement).style.transform = 'scale(1.06)'}
                onMouseLeave={e => (e.currentTarget as HTMLImageElement).style.transform = 'scale(1)'}
              />
            </div>
          </div>
          <div ref={col2Ref} style={{
            display: 'flex', flexDirection: 'column', gap: 14, flex: 1, paddingBottom: 36,
          }}>
            <div style={{ flex: 4, borderRadius: 16, overflow: 'hidden', border: '1px solid var(--border)' }}>
              <img src="/menu/veg-chowmein.png" alt="Veg Chowmein" loading="lazy"
                style={{ width: '100%', height: '100%', objectFit: 'cover',
                  transition: 'transform .5s ease', display: 'block' }}
                onMouseEnter={e => (e.currentTarget as HTMLImageElement).style.transform = 'scale(1.06)'}
                onMouseLeave={e => (e.currentTarget as HTMLImageElement).style.transform = 'scale(1)'}
              />
            </div>
            <div style={{ flex: 5, borderRadius: 16, overflow: 'hidden', border: '1px solid var(--border)' }}>
              <img src="/menu/chole-bhature.png" alt="Chole Bhature" loading="lazy"
                style={{ width: '100%', height: '100%', objectFit: 'cover',
                  transition: 'transform .5s ease', display: 'block' }}
                onMouseEnter={e => (e.currentTarget as HTMLImageElement).style.transform = 'scale(1.06)'}
                onMouseLeave={e => (e.currentTarget as HTMLImageElement).style.transform = 'scale(1)'}
              />
            </div>
          </div>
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
