import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { Sun, Moon, Menu as MenuIcon, X, Home, UtensilsCrossed, BookOpen, Image, Phone, CalendarCheck } from 'lucide-react';
import { motion } from 'motion/react';
import Dock from './Dock/Dock';
import StarWarsSwitch from '@/components/ui/star-wars-toggle-switch';

const LINKS = ['Menu', 'Our Story', 'Gallery', 'Contact'];

export default function Navbar({
  theme, toggleTheme
}: { theme:'light'|'dark'; toggleTheme:()=>void }) {
  const [scrolled, setScrolled] = useState(false);
  const [open,     setOpen]     = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 55);
    window.addEventListener('scroll', fn, { passive:true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => {
    if (ref.current && !window.matchMedia('(prefers-reduced-motion:reduce)').matches)
      gsap.from(ref.current, { y:-22, opacity:0, duration:0.85, ease:'power3.out', delay:0.15 });
  }, []);

  const isLight = theme === 'light';
  const bg = scrolled
    ? isLight ? 'rgba(250,250,250,0.93)' : 'rgba(8,8,7,0.93)'
    : 'transparent';
  const bd = scrolled
    ? isLight ? '1px solid rgba(13,13,13,0.09)' : '1px solid rgba(240,237,232,0.09)'
    : '1px solid transparent';

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const dockItems = [
    { icon: <Home size={18} />, label: 'Home', onClick: () => scrollTo('hero') },
    { icon: <UtensilsCrossed size={18} />, label: 'Menu', onClick: () => scrollTo('menu') },
    { icon: <BookOpen size={18} />, label: 'Our Story', onClick: () => scrollTo('our-story') },
    { icon: <Image size={18} />, label: 'Gallery', onClick: () => scrollTo('gallery') },
    { icon: <Phone size={18} />, label: 'Contact', onClick: () => scrollTo('contact') },
    {
      icon: <CalendarCheck size={18} />,
      label: 'Reserve Seat',
      onClick: () => window.open('https://wa.me/919999999999?text=I+want+to+reserve+a+seat', '_blank', 'noopener,noreferrer')
    },
  ];

  return (
    <>
      <nav ref={ref} role="navigation" aria-label="Main" style={{
        position:'fixed', top:14, left:'50%', transform:'translateX(-50%)',
        zIndex:100, width:'calc(100% - 48px)', maxWidth:'none',
        background:bg, border:bd,
        backdropFilter:scrolled?'blur(22px)':'none',
        WebkitBackdropFilter:scrolled?'blur(22px)':'none',
        borderRadius:9999, padding:'10px 18px',
        display:'flex', alignItems:'center', justifyContent:'space-between',
        transition:'background 0.35s, border-color 0.35s',
      }}>
        <a href="#hero" style={{ display:'flex', alignItems:'center', gap: 10, textDecoration:'none' }}>
          <img src="/J4U LOGO.png" alt="Just For You Logo" style={{
            height: 52,
            width: 'auto',
            objectFit: 'contain',
          }} />
          <span style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 800,
            fontSize: '18px',
            color: 'var(--text)',
            letterSpacing: '-0.02em',
            whiteSpace: 'nowrap'
          }}>
            Just For You Restaurant
          </span>
        </a>

        {/* Desktop: Dock replaces plain links */}
        <div className="hidden md:flex" style={{ position: 'absolute', left: '50%', transform: 'translateX(-50%)' }}>
          <Dock
            items={dockItems}
            panelHeight={52}
            baseItemSize={40}
            magnification={56}
            distance={150}
            spring={{ mass: 0.1, stiffness: 170, damping: 14 }}
          />
        </div>

        <div style={{display:'flex',alignItems:'center',gap:12}}>
          <StarWarsSwitch 
            checked={theme === 'dark'} 
            onChange={toggleTheme} 
            style={{ '--bb8-toggle-size': '6px' } as React.CSSProperties} 
          />

          <button className="md:hidden" onClick={()=>setOpen(o=>!o)}
            aria-label={open?'Close menu':'Open menu'}
            style={{background:'none',border:'none',color:'var(--text)',
              cursor:'pointer',padding:4}}>
            {open ? <X size={18}/> : <MenuIcon size={18}/>}
          </button>
        </div>
      </nav>

      {/* Mobile full-screen drawer */}
      {open && (
        <div role="dialog" aria-label="Mobile navigation" style={{
          position:'fixed',inset:0,zIndex:99,
          background:'var(--bg)',
          display:'flex',flexDirection:'column',
          padding:'100px 36px 48px',gap:24,
        }}>
          {LINKS.map(l => (
            <a key={l} href={`#${l.toLowerCase().replace(/\s/g,'-')}`}
              onClick={()=>setOpen(false)}
              style={{ fontFamily:'var(--font-display)',fontWeight:900,
                fontSize:'clamp(30px,8vw,50px)',letterSpacing:'-0.04em',
                textTransform:'uppercase',color:'var(--text)',textDecoration:'none',
                borderBottom:'1px solid var(--border)',paddingBottom:18 }}
            >{l}</a>
          ))}
          <a href="https://wa.me/919999999999?text=Hi!+I+want+to+reserve+a+seat"
            target="_blank" rel="noopener noreferrer"
            style={{ marginTop:8,textAlign:'center',textDecoration:'none',
              fontFamily:'var(--font-label)',fontSize:14,fontWeight:600,
              padding:'14px 28px',borderRadius:9999,
              background:'var(--ember)',color:'#ffffff' }}
          >Reserve a Table via WhatsApp</a>
        </div>
      )}
    </>
  );
}
