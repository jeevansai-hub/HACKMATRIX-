# HackMatrix 1.0 Design System & Visual Standards

## Visual Identity: Cinematic Dark-Tech × Institutional AI

HackMatrix 1.0 combines VIIT's institutional credibility with a futuristic AI & Cyber intelligence aesthetic.

### Color Palette

| Token | Hex Code | Purpose |
|---|---|---|
| `bg-main` | `#05070D` | Base page background (Deep Navy Black) |
| `bg-surface` | `#0A1020` | Section backgrounds & deep containers |
| `bg-card` | `#101827` | Cards, panels, glass containers |
| `primary-blue` | `#2563EB` | Primary brand accent & electric glow |
| `cyan-bright` | `#38BDF8` | Cyan highlight text & micro accents |
| `purple-violet` | `#7C3AED` | Secondary brand accent |
| `magenta-pink` | `#D946EF` | Vibrant tertiary accent |
| `event-red` | `#EF4444` | High priority alerts & badges |
| `prize-gold` | `#F59E0B` | ₹10,000+ Prize pool accent |
| `text-primary` | `#F8FAFC` | Main headings & primary body text |
| `text-muted` | `#94A3B8` | Subtitles, labels, descriptions |

### Signature HackMatrix Gradient
`linear-gradient(135deg, #2563EB 0%, #7C3AED 50%, #D946EF 100%)`

### Typography Hierarchy
- Headings: Geometric sans-serif (`Space Grotesk`, `Sora`, `Plus Jakarta Sans`, `system-ui`)
- Body: `Inter`, `system-ui`, `-apple-system`
- Technical/Code Labels: `JetBrains Mono`, `Fira Code`, `ui-monospace`

### Motion & Micro-Interactions
- Smooth scroll navigation across all 16 section anchors (`#about`, `#domains`, `#timeline`, `#prizes`, `#rules`, `#faq`, `#coordinators`).
- Framer Motion scroll-reveal (`opacity: 0, y: 30` -> `opacity: 1, y: 0`).
- Glassmorphic card hover elevation (`translateY(-4px)` with subtle border gradient glow).
- Mobile-first responsive layout (strictly tested on screens 320px to 2560px).
