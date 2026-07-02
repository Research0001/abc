import { Mail, MapPin, Phone } from 'lucide-react';
import ThemeToggle from './ui/ThemeToggle';

const NAV = [
  { name: 'Home',      href: '#hero'      },
  { name: 'Menu',      href: '#menu'      },
  { name: 'Our Story', href: '#our-story' },
  { name: 'Gallery',   href: '#gallery'   },
  { name: 'Reviews',   href: '#reviews'   },
];

const DOT_LINK = `hover:-translate-y-1 border border-dotted rounded-xl p-2.5 transition-transform`;

interface Props { theme: 'light' | 'dark'; setTheme: (t: 'light' | 'dark') => void; }

export default function Footer({ theme, setTheme }: Props) {
  return (
    <footer
      className="mx-auto w-full border-t px-4"
      style={{ borderColor: 'var(--border)', background: 'var(--bg2)', color: 'var(--text)' }}
    >
      {/* logo + bio */}
      <div className="relative mx-auto grid max-w-7xl items-center justify-center gap-6 p-10 pb-0 md:flex">
        <a href="#hero">
          <img src="/J4U LOGO.png" alt="Just For You Restaurant"
            style={{ height: 64, objectFit: 'contain' }} />
        </a>
        <p className="bg-transparent text-center text-sm leading-relaxed md:text-left md:ml-8"
          style={{ color: 'var(--text)', opacity: 0.75, maxWidth: 700 }}
        >
          Just For You Restaurant is a pure vegetarian kitchen serving paneer classics, tandoor-fresh
          breads, wok-tossed Chinese, and more — 130+ dishes, all cooked to order. Whether you're
          stopping for a quick Cold Coffee or a full family spread, the name is the promise: made
          just for you, every single plate.
        </p>
      </div>

      {/* divider */}
      <div className="mx-auto max-w-7xl px-6 py-10">
        <div className="border-b border-dotted" style={{ borderColor: 'var(--border)', opacity: 0.5 }} />
        <div className="py-10">
          <div className="flex flex-wrap justify-center gap-6 md:gap-16">
            {NAV.map(item => (
              <a key={item.name} href={item.href}
                className="text-sm transition-colors hover:opacity-100"
                style={{
                  fontFamily: 'var(--font-label)', textTransform: 'uppercase',
                  letterSpacing: '0.06em', opacity: 0.55,
                }}
              >{item.name}</a>
            ))}
          </div>
        </div>
        <div className="border-b border-dotted" style={{ borderColor: 'var(--border)', opacity: 0.5 }} />
      </div>

      {/* icon row */}
      <div className="flex flex-wrap justify-center gap-y-6">
        <div className="flex flex-wrap items-center justify-center gap-6 gap-y-4 px-6">
          <a aria-label="Email" href="mailto:contact@justforyourestaurant.in"
            className={DOT_LINK} style={{ borderColor: 'var(--border)' }}>
            <Mail strokeWidth={1.5} className="h-5 w-5" />
          </a>
          <a aria-label="Instagram" href="#" className={DOT_LINK} style={{ borderColor: 'var(--border)' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
            </svg>
          </a>
          <a aria-label="Facebook" href="#" className={DOT_LINK} style={{ borderColor: 'var(--border)' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
            </svg>
          </a>
          <a aria-label="WhatsApp" href="https://wa.me/919999999999?text=Hi!+I+want+to+place+an+order"
            target="_blank" rel="noopener noreferrer"
            className={DOT_LINK} style={{ borderColor: 'var(--border)' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.5 14.4c-.3-.15-1.6-.8-1.85-.9-.25-.1-.43-.15-.6.15-.18.3-.7.9-.86 1.08-.16.18-.32.2-.6.07-.27-.13-1.15-.42-2.2-1.35-.8-.72-1.35-1.6-1.5-1.88-.16-.27-.02-.42.13-.57.15-.15.3-.4.45-.6.15-.2.2-.34.3-.56.1-.22.05-.4-.04-.56-.1-.16-.7-1.7-.96-2.3-.25-.6-.5-.5-.7-.5-.18 0-.4-.02-.6-.02-.2 0-.53.07-.8.37-.27.3-1.05 1.03-1.05 2.5s1.08 2.9 1.23 3.1c.15.2 2.1 3.2 5.1 4.36 3 1.17 3 .78 3.55.73.55-.05 1.78-.72 2.03-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.55-.35zM12 2a10 10 0 0 0-8.6 15.1L2 22l5.05-1.32A10 10 0 1 0 12 2z"/>
            </svg>
          </a>
          <a aria-label="Phone" href="tel:+919999999999" className={DOT_LINK} style={{ borderColor: 'var(--border)' }}>
            <Phone className="h-5 w-5" strokeWidth={1.5} />
          </a>
          <a aria-label="Location" href="#" className={DOT_LINK} style={{ borderColor: 'var(--border)' }}>
            <MapPin className="h-5 w-5" strokeWidth={1.5} />
          </a>
        </div>

        <div className="w-full flex justify-center mt-2 mb-2 md:w-auto md:mt-0">
          <ThemeToggle theme={theme} setTheme={setTheme} />
        </div>
      </div>

      {/* bottom line */}
      <div className="mx-auto mb-10 mt-10 flex flex-col justify-between text-center text-xs md:max-w-7xl">
        <div className="flex flex-row items-center justify-center gap-1" style={{ opacity: 0.52 }}>
          <span>©</span>
          <span>{new Date().getFullYear()}</span>
          <span>Just For You Restaurant</span>
          <span>·</span>
          <span>Made with</span>
          <span style={{ color: 'var(--ember)', margin: '0 2px' }}>♥</span>
          <span>in Basti, UP</span>
        </div>
      </div>
    </footer>
  );
}
