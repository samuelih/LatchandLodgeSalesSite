# Latch & Lodge Website Migration

Converting the Latch & Lodge Framer website to a fully editable Next.js codebase for Vercel deployment.

## Source Website
**URL:** https://charming-workshops-316658.framer.app

## Documentation

| Document | Description |
|----------|-------------|
| [MIGRATION_PLAN.md](./MIGRATION_PLAN.md) | Complete migration strategy, tech stack, and implementation phases |
| [COMPONENT_SPECS.md](./COMPONENT_SPECS.md) | Detailed component specifications with TypeScript interfaces |
| [CONTENT_INVENTORY.md](./CONTENT_INVENTORY.md) | All text content extracted from the Framer site |

## Quick Start

Once you're ready to begin implementation:

```bash
# Create Next.js project
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir

# Install dependencies
npm install framer-motion react-hook-form zod @hookform/resolvers clsx tailwind-merge

# Start development
npm run dev
```

## Tech Stack

- **Framework:** Next.js 14+ (App Router)
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Forms:** React Hook Form + Zod
- **Deployment:** Vercel

## Pages to Build

1. `/` - Home (landing page)
2. `/howitworks` - How It Works
3. `/pricing` - Pricing
4. `/about-us` - About Us
5. `/fitchecker` - Fit Checker (multi-step wizard)
6. `/contact-us` - Contact Us
7. `/privacy-policy` - Privacy Policy

## Key Components

### Layout
- Header (with mobile menu)
- Footer

### Shared
- Marquee/Ticker
- Service Cards
- Process Cards
- FAQ Accordion
- CTA Sections

### Forms
- Contact Form
- Newsletter Subscription
- Fit Checker Wizard (3-step)

## Design Tokens

```css
/* Colors */
--coral: #E07B67
--slate-dark: #3D4A47
--slate: #6B7270
--cream: #E8E4DC

/* Fonts */
--font-serif: 'Playfair Display'
--font-sans: 'Inter'
```

## Status

- [x] Website research complete
- [x] Migration plan documented
- [x] Component specifications created
- [x] Content inventory extracted
- [ ] Project initialization
- [ ] Component development
- [ ] Page implementation
- [ ] Testing & deployment

---

*Migration prepared: December 28, 2025*
