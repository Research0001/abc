# Just For You Restaurant — Redesign Patch

## How to apply

Copy every file in this folder into your existing Vite project root, **replacing** the originals:

```bash
# from this folder:
cp -r . /path/to/your/just-for-you-project/
```

Then reinstall dependencies (one package name changed):

```bash
npm install
npm run dev
```

---

## What changed — file by file

### Bugs fixed
| File | Fix |
|------|-----|
| `package.json` | `@studio-freight/lenis` → `lenis` (deprecated package rename) |
| `src/hooks/useLenis.ts` | Import path updated to match above |
| `src/components/ui/ParticleCard.tsx` | Light-mode glow bug: was `var(--text)` (near-black on light card = invisible smudge). Now uses off-white in dark mode, ember in light mode |
| `index.html` | SEO title/meta/JSON-LD was "Harshit Pandey / B.Tech Chai Wala, Lucknow" — fixed to "Just For You Restaurant, Basti" |
| `src/components/Footer.tsx` | Footer bio mentioned biryani, momos, 3-floor Lucknow — rewritten for the actual pure-veg Just For You identity |
| `src/components/StorySection.tsx` | Copy said "Lucknow 2019 chai stand" — rewritten for real restaurant |
| `src/components/ReviewsSection.tsx` | Reviews mentioned biryani, momos — replaced with real J4U dishes |
| `src/components/MarqueeStrip.tsx` | Strip listed dishes not on the menu (Butter Chicken, etc.) — replaced with actual menu items |
| `src/components/Navbar.tsx` | Mobile CTA was dark-on-dark; changed to ember background |

### New features / redesigns
| File | What's new |
|------|------------|
| `src/components/Hero/ThaliScene.tsx` | **Real Three.js 3D thali** — steel plate mesh, 6 food well geometries placed from `THALI_ITEMS` data, GSAP-wired `spinClicks` hyper-rotate, `@react-three/drei` Float+ContactShadows, Bloom post-processing in dark mode, ember glow backdrop. The existing `FoodPopup` component (which was dead code) is now wired up: hover a food well → popup appears with name, hindi name, emoji, description, and fact pill |
| `src/components/Hero/HeroSection.tsx` | Added scroll-parallax on the canvas wrapper (plate drifts up as you scroll into menu section), pulsing ember dot eyebrow, fixed copy to match actual restaurant |
| `src/components/MenuSection.tsx` | **Magnetic 3D card tilt** on hover (mouse-tracked `rotateX/Y`), ember-colored active category pill with glow shadow, GSAP stagger-in on every category switch, FSSAI veg indicator dot on every card image, `auto-fill` grid so it reflows properly at any viewport |
| `src/components/StorySection.tsx` | **Counter-scroll parallax** on image columns (col1 drifts up, col2 drifts down as you scroll through the section), ember blockquote left-border on first paragraph, GSAP copy reveal |
| `src/components/GallerySection.tsx` | **3D tilt per gallery card** on hover (pauses the marquee animation while tilted), GSAP heading reveal |
| `src/components/ReviewsSection.tsx` | GSAP scroll-triggered stagger entrance on every card, ember eyebrow, correct J4U review content |
| `src/index.css` | Added shared `@keyframes pulseDot` used by all section eyebrows |

---

## Things to fill in before going live

- Replace `+91-XXXXXXXXXX` in `index.html` JSON-LD and Navbar WhatsApp links with the real phone number
- Add `og-image.jpg` to `/public/` (1200×630px screenshot of the site)
- Swap `https://justforyourestaurant.in` for the real production domain everywhere it appears in `index.html`
- Add real opening hours to the JSON-LD `openingHours` field once confirmed
- Replace the `https://i.pravatar.cc/` avatar URLs in `ReviewsSection.tsx` with real customer photos if available
