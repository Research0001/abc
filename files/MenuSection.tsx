import { useState, useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { menuData } from '../data/menu';

gsap.registerPlugin(ScrollTrigger);

interface Props { isDark?: boolean; }

export default function MenuSection({ isDark }: Props) {
  const [activeCategory, setActiveCategory] = useState('popular');
  const [isExpanded,     setIsExpanded]     = useState(false);
  const [isDragging,     setIsDragging]     = useState(false);
  const [dragged,        setDragged]        = useState(false);
  const [startX,         setStartX]         = useState(0);
  const [scrollLeft,     setScrollLeft]     = useState(0);

  const tabsRef    = useRef<HTMLDivElement>(null);
  const activeTabR = useRef<HTMLButtonElement>(null);
  const gridRef    = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  const allItems = menuData.flatMap(c => c.items);
  const categories = [{ id: 'popular', label: 'Popular', emoji: '⭐' }, ...menuData];
  const currentIndex = categories.findIndex(c => c.id === activeCategory);

  const popularNames = [
    'Cheese Burger', 'Cold Coffee', 'Paneer Chilli', 'Veg Chowmein',
    'Paneer Butter Masala', 'Dal Tadka', 'Butter Naan', 'Veg Roll',
    'Chocolate', 'Masala Papad', 'Hot Chocolate', 'Matka Kulfi',
  ];
  const popularItems   = popularNames.map(n => allItems.find(i => i.name === n)).filter(Boolean) as typeof allItems;
  const finalPopular   = popularItems.length >= 12
    ? popularItems
    : [...popularItems, ...allItems.filter(i => !popularItems.includes(i))].slice(0, 12);

  const isPopular  = activeCategory === 'popular';
  const activeData = isPopular
    ? { id: 'popular', label: 'Popular', emoji: '⭐', items: finalPopular }
    : (menuData.find(c => c.id === activeCategory) ?? menuData[0]);

  const displayItems = isExpanded ? activeData.items : activeData.items.slice(0, 8);
  const remaining    = activeData.items.length - 8;

  /* scroll active tab into view */
  useEffect(() => {
    setIsExpanded(false);
    activeTabR.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  }, [activeCategory]);

  /* stagger-in grid cards whenever items change */
  useEffect(() => {
    if (!gridRef.current) return;
    const rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (rm) return;
    const cards = gridRef.current.querySelectorAll('.menu-card');
    gsap.fromTo(cards,
      { opacity: 0, y: 28, scale: 0.97 },
      { opacity: 1, y: 0, scale: 1, duration: 0.55, stagger: 0.055, ease: 'expo.out', clearProps: 'all' }
    );
  }, [activeCategory, isExpanded]);

  /* section heading ScrollTrigger reveal */
  useEffect(() => {
    if (!sectionRef.current) return;
    const rm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (rm) return;
    const ctx = gsap.context(() => {
      gsap.from('.menu-heading', {
        opacity: 0, y: 40,
        duration: 0.85, ease: 'expo.out',
        scrollTrigger: { trigger: '.menu-heading', start: 'top 88%', once: true },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  /* magnetic tilt on card hover */
  const handleCardMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el  = e.currentTarget;
    const r   = el.getBoundingClientRect();
    const cx  = r.left + r.width  / 2;
    const cy  = r.top  + r.height / 2;
    const dx  = (e.clientX - cx) / (r.width  / 2);
    const dy  = (e.clientY - cy) / (r.height / 2);
    el.style.transform = `translateY(-6px) rotateX(${-dy * 5}deg) rotateY(${dx * 5}deg) scale(1.025)`;
    el.style.boxShadow = isDark
      ? `0 20px 48px rgba(0,0,0,0.52), 0 0 0 1px var(--ember)`
      : `0 16px 36px rgba(0,0,0,0.14), 0 0 0 1px var(--ember)`;
  };
  const handleCardLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = '';
    e.currentTarget.style.boxShadow = '';
  };

  return (
    <section ref={sectionRef} id="menu" style={{
      padding: 'clamp(80px,10vh,128px) 0',
      background: 'var(--bg)', position: 'relative',
    }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 clamp(18px,4.5vw,68px)' }}>

        {/* header */}
        <div className="menu-heading" style={{ textAlign: 'center', marginBottom: 52 }}>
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
            Made to order, every time
          </div>
          <h2 style={{
            fontFamily: 'var(--font-display)', fontWeight: 900,
            fontSize: 'clamp(38px,6vw,62px)', letterSpacing: '-0.03em',
            color: 'var(--text)', margin: 0, lineHeight: 1.04,
          }}>Our Menu.</h2>
        </div>

        {/* category tab strip */}
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center', marginBottom: 44 }}>
          <button
            aria-label="Previous category"
            onClick={() => { if (currentIndex > 0) setActiveCategory(categories[currentIndex - 1].id); }}
            style={{
              background: 'none', border: '1px solid var(--border)', color: 'var(--muted)',
              width: 36, height: 36, borderRadius: '50%', cursor: 'pointer', flexShrink: 0,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'border-color .2s, color .2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--ember)'; e.currentTarget.style.color = 'var(--ember)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--muted)'; }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="15 18 9 12 15 6"/></svg>
          </button>

          <div
            ref={tabsRef}
            className="no-scrollbar"
            onMouseDown={e => {
              setIsDragging(true); setDragged(false);
              setStartX(e.pageX - (tabsRef.current?.offsetLeft ?? 0));
              setScrollLeft(tabsRef.current?.scrollLeft ?? 0);
            }}
            onMouseLeave={() => setIsDragging(false)}
            onMouseUp={() => setIsDragging(false)}
            onMouseMove={e => {
              if (!isDragging || !tabsRef.current) return;
              e.preventDefault();
              const x = e.pageX - tabsRef.current.offsetLeft;
              const walk = (x - startX) * 1.5;
              if (Math.abs(walk) > 5) setDragged(true);
              tabsRef.current.scrollLeft = scrollLeft - walk;
            }}
            style={{
              display: 'flex', gap: 8, overflowX: 'auto', flex: 1,
              padding: '4px 12px', cursor: isDragging ? 'grabbing' : 'grab',
            }}
          >
            {categories.map(cat => {
              const active = cat.id === activeCategory;
              return (
                <button
                  key={cat.id}
                  ref={active ? activeTabR : null}
                  onClick={() => { if (!dragged) setActiveCategory(cat.id); }}
                  style={{
                    padding: '9px 20px', borderRadius: 9999, flexShrink: 0,
                    background: active ? 'var(--ember)' : 'var(--bg2)',
                    color:      active ? '#ffffff'      : 'var(--muted)',
                    border: active ? 'none' : '1px solid var(--border)',
                    fontFamily: 'var(--font-label)', fontSize: 13, fontWeight: 600,
                    cursor: 'pointer', whiteSpace: 'nowrap',
                    transition: 'all .22s ease',
                    boxShadow: active ? '0 4px 18px rgba(224,90,31,0.35)' : 'none',
                  }}
                  onMouseEnter={e => { if (!active) e.currentTarget.style.color = 'var(--text)'; }}
                  onMouseLeave={e => { if (!active) e.currentTarget.style.color = 'var(--muted)'; }}
                >
                  {cat.emoji} {cat.label}
                </button>
              );
            })}
          </div>

          <button
            aria-label="Next category"
            onClick={() => { if (currentIndex < categories.length - 1) setActiveCategory(categories[currentIndex + 1].id); }}
            style={{
              background: 'none', border: '1px solid var(--border)', color: 'var(--muted)',
              width: 36, height: 36, borderRadius: '50%', cursor: 'pointer', flexShrink: 0,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'border-color .2s, color .2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--ember)'; e.currentTarget.style.color = 'var(--ember)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--muted)'; }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="9 18 15 12 9 6"/></svg>
          </button>
        </div>

        {/* grid */}
        <div ref={gridRef} style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
          gap: 20,
        }}>
          {displayItems.map((item, i) => (
            <div
              key={`${activeData.id}-${i}`}
              className="menu-card"
              onMouseMove={handleCardMove}
              onMouseLeave={handleCardLeave}
              style={{
                borderRadius: 20, overflow: 'hidden',
                background: 'var(--bg2)',
                border: '1px solid var(--border)',
                cursor: 'pointer',
                transition: 'transform .3s cubic-bezier(.22,1,.36,1), box-shadow .3s ease',
                transformStyle: 'preserve-3d',
                willChange: 'transform',
              }}
            >
              {/* image */}
              <div style={{
                width: '100%', height: 200,
                background: isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.04)',
                position: 'relative', overflow: 'hidden',
              }}>
                {item.image ? (
                  <img src={item.image} alt={item.name} loading="lazy"
                    style={{ width: '100%', height: '100%', objectFit: 'cover',
                      transition: 'transform .45s ease', display: 'block' }}
                    onMouseEnter={e => (e.currentTarget as HTMLImageElement).style.transform = 'scale(1.07)'}
                    onMouseLeave={e => (e.currentTarget as HTMLImageElement).style.transform = 'scale(1)'}
                  />
                ) : (
                  <div style={{
                    width: '100%', height: '100%', display: 'flex',
                    alignItems: 'center', justifyContent: 'center', fontSize: 36, opacity: 0.25,
                  }}>
                    {activeData.emoji || '🍽️'}
                  </div>
                )}
                {/* veg indicator */}
                <div style={{
                  position: 'absolute', top: 10, left: 10,
                  width: 16, height: 16, borderRadius: 3,
                  border: '2px solid var(--veg)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: isDark ? 'rgba(8,8,7,0.75)' : 'rgba(250,250,250,0.85)',
                }}>
                  <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--veg)' }} />
                </div>
              </div>

              {/* content */}
              <div style={{ padding: '18px 22px 22px' }}>
                <div style={{
                  display: 'flex', justifyContent: 'space-between',
                  alignItems: 'flex-start', gap: 8, marginBottom: 6,
                }}>
                  <h4 style={{
                    fontFamily: 'var(--font-display)', fontWeight: 700,
                    fontSize: 16, color: 'var(--text)', margin: 0, lineHeight: 1.25,
                  }}>{item.name}</h4>
                  <span style={{
                    fontFamily: 'var(--font-display)', fontWeight: 800,
                    fontSize: 15, color: 'var(--ember)', whiteSpace: 'nowrap', flexShrink: 0,
                  }}>{item.price}</span>
                </div>
                {item.tag && (
                  <span style={{
                    display: 'inline-block',
                    fontFamily: 'var(--font-label)', fontSize: 10, fontWeight: 600,
                    letterSpacing: '0.08em', textTransform: 'uppercase',
                    color: 'var(--ember)', background: 'rgba(224,90,31,0.10)',
                    padding: '3px 9px', borderRadius: 9999,
                  }}>{item.tag}</span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* view more / less */}
        {remaining > 0 && (
          <div style={{ textAlign: 'center', marginTop: 52 }}>
            <button
              onClick={() => {
                if (isExpanded) {
                  setIsExpanded(false);
                  const lenis = (window as any).__lenis;
                  if (lenis) lenis.scrollTo('#menu', { offset: 0, duration: 1.2 });
                } else {
                  setIsExpanded(true);
                }
              }}
              style={{
                padding: '14px 44px', borderRadius: 9999,
                background: 'var(--text)', color: 'var(--bg)',
                border: 'none', cursor: 'pointer',
                fontFamily: 'var(--font-label)', fontWeight: 700, fontSize: 14,
                transition: 'transform .22s ease, box-shadow .22s ease',
                boxShadow: '0 4px 22px rgba(0,0,0,0.18)',
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.05)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; }}
            >
              {isExpanded ? 'Show Less ↑' : `View ${remaining} More Items ↓`}
            </button>
          </div>
        )}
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
