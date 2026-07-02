import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const IMAGES = [
  '/our story.webp',
  '/menu/paneer-chilli.png',
  '/menu/cheese-burger.png',
  '/menu/veg-chowmein.png',
  '/menu/chole-bhature.png',
  '/menu/cold-coffee.png',
  '/menu/authentic-indian-thali-platter-2.png',
  '/menu/matka-kulfi.png',
];

export default function GallerySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const doubled    = [...IMAGES, ...IMAGES];

  useEffect(() => {
    if (!sectionRef.current) return;
    const rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (rm) return;
    const ctx = gsap.context(() => {
      gsap.from('.gallery-heading > *', {
        opacity: 0, y: 32,
        duration: 0.8, stagger: 0.1, ease: 'expo.out',
        scrollTrigger: { trigger: '.gallery-heading', start: 'top 85%', once: true },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  /* 3D tilt on individual gallery cards */
  const handleTilt = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const r  = el.getBoundingClientRect();
    const dx = (e.clientX - (r.left + r.width  / 2)) / (r.width  / 2);
    const dy = (e.clientY - (r.top  + r.height / 2)) / (r.height / 2);
    el.style.transform    = `scale(1.07) translateY(-10px) rotateX(${-dy * 8}deg) rotateY(${dx * 8}deg)`;
    el.style.zIndex       = '20';
    el.style.boxShadow    = '0 28px 56px rgba(0,0,0,0.45)';
    el.style.filter       = 'brightness(1.12)';
    const track = el.closest<HTMLDivElement>('.gallery-track');
    if (track) track.style.animationPlayState = 'paused';
  };
  const handleTiltLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    el.style.transform    = '';
    el.style.zIndex       = '';
    el.style.boxShadow    = '';
    el.style.filter       = '';
    const track = el.closest<HTMLDivElement>('.gallery-track');
    if (track) track.style.animationPlayState = 'running';
  };

  return (
    <section ref={sectionRef} id="gallery" style={{
      width: '100%', padding: '128px 0',
      background: 'var(--bg)', position: 'relative', overflow: 'hidden',
      borderTop: '1px solid var(--border)',
    }}>
      {/* heading */}
      <div className="gallery-heading" style={{
        textAlign: 'center', marginBottom: 64, padding: '0 clamp(18px,4.5vw,68px)',
      }}>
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
          Fresh from the kitchen
        </div>
        <h2 style={{
          fontFamily: 'var(--font-display)', fontWeight: 900,
          fontSize: 'clamp(36px,5vw,58px)', letterSpacing: '-0.04em',
          color: 'var(--text)', margin: '0 0 14px', lineHeight: 1.06,
        }}>Our Gallery.</h2>
        <p style={{
          fontFamily: 'var(--font-body)', color: 'var(--muted)',
          fontSize: 16, maxWidth: 520, margin: '0 auto',
          lineHeight: 1.65,
        }}>
          Hover any image to pause the scroll and see it up close.
        </p>
      </div>

      {/* scrolling strip — mask fades edges */}
      <div style={{
        WebkitMaskImage: 'linear-gradient(90deg, transparent 0%, #000 9%, #000 91%, transparent 100%)',
        maskImage:        'linear-gradient(90deg, transparent 0%, #000 9%, #000 91%, transparent 100%)',
        overflow: 'hidden',
      }}>
        <div className="gallery-track" style={{
          display: 'flex', gap: 20, width: 'max-content',
          animation: 'galleryScroll 38s linear infinite',
          willChange: 'transform',
        }}>
          {doubled.map((src, i) => (
            <div
              key={i}
              onMouseMove={handleTilt}
              onMouseLeave={handleTiltLeave}
              style={{
                flexShrink: 0,
                width: 'clamp(200px, 20vw, 320px)',
                height: 'clamp(200px, 20vw, 320px)',
                borderRadius: 20,
                overflow: 'hidden',
                border: '1px solid var(--border)',
                background: 'var(--bg2)',
                transition: 'transform .35s cubic-bezier(.22,1,.36,1), box-shadow .35s ease, filter .35s ease',
                transformStyle: 'preserve-3d',
                cursor: 'crosshair',
              }}
            >
              <img src={src} alt={`Gallery ${i % IMAGES.length + 1}`} loading="lazy"
                style={{ width: '100%', height: '100%', objectFit: 'cover', pointerEvents: 'none' }} />
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes galleryScroll {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        @keyframes pulseDot {
          0%   { box-shadow: 0 0 0 0 rgba(224,90,31,0.55); }
          70%  { box-shadow: 0 0 0 7px rgba(224,90,31,0);  }
          100% { box-shadow: 0 0 0 0 rgba(224,90,31,0);    }
        }
      `}</style>
    </section>
  );
}
