# Latch & Lodge - Framer to Vercel Migration Plan

## Executive Summary

This document outlines the complete migration strategy for converting the Latch & Lodge Framer website (https://charming-workshops-316658.framer.app) to a fully editable codebase deployable on Vercel.

---

## 1. Current Website Analysis

### 1.1 Site Overview
- **Brand**: Latch & Lodge
- **Business**: Vacation rental property management service (Northern Michigan focus)
- **Current Platform**: Framer
- **Target Platform**: Vercel (with Next.js)

### 1.2 Pages Inventory

| Page | URL Path | Description |
|------|----------|-------------|
| Home | `/` or `/#hero` | Main landing page with hero, services, process, FAQs |
| How It Works | `/howitworks` | Detailed 6-step process explanation |
| Pricing | `/pricing` | Transparent 15% fee structure |
| About Us | `/about-us` | Company information and values |
| Fit Checker | `/fitchecker` | Multi-step property qualification wizard |
| Contact Us | `/contact-us` | Contact form and information |
| Privacy Policy | `/privacy-policy` | Legal/privacy content |

### 1.3 Design System

#### Color Palette
- **Primary (Coral/Salmon)**: `#E07B67` - Used for CTAs, accents, highlights
- **Dark Background**: `#3D4A47` - Header, footer, dark sections
- **Light Background**: `#E8E4DC` - Main content areas (warm beige)
- **Card Background**: `#6B7270` - Service cards, feature boxes
- **Text Dark**: `#2D3436` - Primary text on light backgrounds
- **Text Light**: `#FFFFFF` / `#F5F5F0` - Text on dark backgrounds

#### Typography
- **Headings**: Serif font (likely "Playfair Display" or similar)
- **Body**: Sans-serif font (likely "Inter" or "DM Sans")
- **Accent text**: Labels use uppercase with letter-spacing

#### Spacing & Layout
- **Max content width**: ~1200px
- **Section padding**: ~80-120px vertical
- **Card border-radius**: ~12-16px
- **Button border-radius**: ~8px

---

## 2. Component Architecture

### 2.1 Global Components

#### Header/Navigation
- Sticky header with logo (left)
- Hamburger menu (right) - opens full-screen overlay
- Navigation items: How It Works, Pricing, About us, Fit Checker, Portal
- CTA button: "Interested?"
- Mobile-first responsive design

#### Footer
- Logo (white variant)
- Contact info (phone, email)
- Quick Links: Home, Services, Projects, About Us
- Support Links: Contact us, Privacy Policy
- Newsletter subscription form
- Social media icons: Instagram, Facebook, LinkedIn
- Copyright notice

### 2.2 Reusable UI Components

#### Scrolling Ticker/Marquee
- Horizontal infinite scroll animation
- Used on multiple pages for:
  - Partner logos (VRBO, PriceLabs, Minut, Booking.com, Expedia, Airbnb)
  - Service keywords
  - Process steps

#### Service Cards
- Gray background with coral left-border on hover
- Icon + heading + description
- Hover animation effect

#### Process Step Cards
- Step number badge
- Time estimate
- Heading (coral color)
- Description
- "What's Included" checklist
- "Learn More" link

#### FAQ Accordion
- Expandable/collapsible items
- Plus/minus toggle icons (coral)
- Smooth expand animation

#### CTA Sections
- Icon + heading + subtext + button
- Dark card background
- Coral button styling

#### Form Elements
- Text inputs with labels
- Select dropdowns
- Number inputs
- Textarea
- Submit buttons
- Form validation states

### 2.3 Page-Specific Components

#### Home Page
1. Hero Section
   - Large heading with gradient/shadow text effect
   - Subheading
   - Two CTA buttons (primary coral, secondary outline)
   - Hero image (cabin photo)

2. Partner Logos Ticker

3. About Section
   - Two-column layout
   - "ABOUT US" label
   - Heading with styled text
   - Body copy
   - Scenic image

4. Services Grid
   - "EXPERT SERVICES" label
   - "Why Choose Latch & Lodge?" heading
   - 6 service cards + 1 CTA card

5. Process Carousel
   - Horizontal scrolling carousel
   - Previous/Next navigation buttons
   - 6 step cards

6. FAQ Section
   - "FAQs" label
   - Heading
   - 5 accordion items
   - "Book a Call" CTA card

#### How It Works Page
1. Hero with title and breadcrumb
2. Services ticker
3. Detailed process steps (6 cards, vertical layout)

#### Pricing Page
1. Hero: "One Transparent Fee - 15%"
2. Benefits ticker
3. Pricing explanation section
4. Feature comparison card

#### About Us Page
1. Hero with breadcrumb
2. Services ticker
3. Large logo display card
4. Company description section
5. Process reference

#### Fit Checker Page (Multi-Step Wizard)
1. Hero with breadcrumb
2. Services ticker
3. Progress indicator (Step 1 of 3)
4. Step 1: Property details form
   - Property Type (dropdown)
   - Bedrooms (number)
   - Bathrooms (number)
   - Property Location (text)
5. Step 2: (Additional questions)
6. Step 3: (Contact/Results)

#### Contact Us Page
1. Hero with breadcrumb and CTA
2. Services ticker
3. Contact information card
4. Contact form (Name, Email, Message)

#### Privacy Policy Page
1. Hero with breadcrumb
2. Structured legal content sections

---

## 3. Animations & Interactions

### 3.1 Global Animations
- **Page transitions**: Smooth fade/slide between pages
- **Scroll animations**: Elements fade/slide in on scroll
- **Hover effects**: Cards lift slightly, buttons darken

### 3.2 Specific Animations
- **Marquee/Ticker**: Continuous horizontal scroll
- **FAQ Accordion**: Smooth height expansion
- **Carousel**: Horizontal slide with navigation
- **Form validation**: Input border color changes
- **Button hover**: Background color transition
- **Card hover**: Left border appears, slight scale

### 3.3 Animation Libraries to Consider
- **Framer Motion**: Best match for Framer animations
- **CSS transitions**: For simple hover effects
- **Intersection Observer**: For scroll-triggered animations

---

## 4. Assets Inventory

### 4.1 Images
- Hero cabin image
- Scenic road/landscape image
- Company logo (coral version for light bg)
- Company logo (white version for dark bg)
- Partner logos (VRBO, PriceLabs, Minut, Booking.com, Expedia, Airbnb)
- Icon illustrations (video call, house, setup, camera, listing, support)

### 4.2 Icons
- Hamburger menu icon
- Close (X) icon
- Arrow right icon
- Plus/Minus icons
- Checkmark icons
- Phone icon
- Email icon
- Location icon
- Social media icons (Instagram, Facebook, LinkedIn)
- Star/sparkle decorative icons

### 4.3 Fonts
- Serif heading font
- Sans-serif body font
- Consider: Google Fonts or self-hosted

---

## 5. Technical Recommendations

### 5.1 Recommended Tech Stack

```
Framework:     Next.js 14+ (App Router)
Styling:       Tailwind CSS + CSS Modules
Animations:    Framer Motion
Forms:         React Hook Form + Zod validation
UI Components: Custom components (shadcn/ui as base)
Deployment:    Vercel
CMS (optional): Sanity / Contentful / Payload (for content editing)
```

### 5.2 Project Structure

```
salessite/
├── public/
│   ├── images/
│   │   ├── hero/
│   │   ├── logos/
│   │   └── icons/
│   └── fonts/
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx (Home)
│   │   ├── howitworks/
│   │   ├── pricing/
│   │   ├── about-us/
│   │   ├── fitchecker/
│   │   ├── contact-us/
│   │   └── privacy-policy/
│   ├── components/
│   │   ├── ui/
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Input.tsx
│   │   │   └── ...
│   │   ├── layout/
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── Navigation.tsx
│   │   │   └── MobileMenu.tsx
│   │   ├── sections/
│   │   │   ├── Hero.tsx
│   │   │   ├── ServicesGrid.tsx
│   │   │   ├── ProcessCarousel.tsx
│   │   │   ├── FAQAccordion.tsx
│   │   │   └── ...
│   │   └── shared/
│   │       ├── Marquee.tsx
│   │       ├── ServiceCard.tsx
│   │       ├── ProcessCard.tsx
│   │       └── CTASection.tsx
│   ├── lib/
│   │   ├── utils.ts
│   │   └── constants.ts
│   ├── styles/
│   │   └── globals.css
│   └── types/
│       └── index.ts
├── tailwind.config.ts
├── next.config.js
└── package.json
```

### 5.3 Key Dependencies

```json
{
  "dependencies": {
    "next": "^14.0.0",
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "framer-motion": "^10.16.0",
    "tailwindcss": "^3.3.0",
    "react-hook-form": "^7.48.0",
    "zod": "^3.22.0",
    "@hookform/resolvers": "^3.3.0",
    "clsx": "^2.0.0",
    "tailwind-merge": "^2.0.0"
  }
}
```

---

## 6. Migration Steps

### Phase 1: Project Setup (Foundation)
1. Initialize Next.js project with TypeScript
2. Configure Tailwind CSS with custom design tokens
3. Set up project structure and folder organization
4. Configure ESLint and Prettier
5. Set up Vercel deployment pipeline

### Phase 2: Design System Implementation
1. Define color palette in Tailwind config
2. Configure typography (fonts, sizes, weights)
3. Create base UI components (Button, Card, Input, etc.)
4. Build layout components (Header, Footer, Navigation)
5. Implement responsive breakpoints

### Phase 3: Shared Components
1. Build Marquee/Ticker component
2. Create ServiceCard component
3. Create ProcessCard component
4. Build FAQAccordion component
5. Create CTASection component
6. Build form components

### Phase 4: Page Implementation
1. Home page (all sections)
2. How It Works page
3. Pricing page
4. About Us page
5. Fit Checker (multi-step form wizard)
6. Contact Us page
7. Privacy Policy page

### Phase 5: Animations & Polish
1. Add page transition animations
2. Implement scroll-triggered animations
3. Add hover effects and micro-interactions
4. Performance optimization (images, lazy loading)
5. SEO optimization (meta tags, structured data)

### Phase 6: Testing & Launch
1. Cross-browser testing
2. Mobile responsiveness testing
3. Form functionality testing
4. Performance audit (Lighthouse)
5. Accessibility audit
6. Final deployment to Vercel

---

## 7. Content to Extract from Framer

### Text Content
- All headings and body copy
- FAQ questions and answers
- Process step descriptions
- Service descriptions
- Contact information
- Privacy policy text

### Images (to download/recreate)
- Hero cabin image
- Scenic landscape image
- Logo files (SVG preferred)
- Partner logos
- Icons (recreate as SVG or use icon library)

---

## 8. Estimated Component Count

| Category | Count |
|----------|-------|
| Pages | 7 |
| Layout Components | 4 |
| UI Components | 12+ |
| Section Components | 15+ |
| Shared/Reusable | 8+ |
| **Total Components** | **~40+** |

---

## 9. Notes & Considerations

### Forms & Backend
- Contact form needs backend integration (Vercel serverless function, Resend, or form service)
- Fit Checker wizard may need state management and possibly backend storage
- Newsletter subscription needs email service integration

### Content Management
- Consider headless CMS if client needs to edit content frequently
- Static content can be managed via code/JSON files

### Performance Targets
- Lighthouse Performance: 90+
- First Contentful Paint: < 1.5s
- Largest Contentful Paint: < 2.5s

### Accessibility
- WCAG 2.1 AA compliance target
- Proper heading hierarchy
- Keyboard navigation support
- Screen reader compatibility

---

## 10. Next Steps

1. **Approve this migration plan**
2. **Initialize the Next.js project**
3. **Extract and organize assets from Framer**
4. **Begin component development**
5. **Iterate and deploy progressively**

---

*Document created: December 28, 2025*
*Source: https://charming-workshops-316658.framer.app*
