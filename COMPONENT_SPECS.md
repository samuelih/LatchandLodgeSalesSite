# Component Specifications

Detailed specifications for each component to be built during the migration.

---

## 1. Layout Components

### 1.1 Header

```typescript
interface HeaderProps {
  transparent?: boolean; // For hero overlay mode
}
```

**Structure:**
- Fixed/sticky positioning
- Logo on left (links to home)
- Hamburger menu button on right
- Background: dark (`#3D4A47`) or transparent
- Height: ~80px

**Behavior:**
- Opens mobile menu overlay on hamburger click
- Logo changes color based on scroll position (if transparent mode)

---

### 1.2 MobileMenu

```typescript
interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}
```

**Structure:**
- Full-screen overlay
- Close button (X) top right
- Centered navigation links (stacked vertically)
- CTA button at bottom

**Links:**
- How It Works → `/howitworks`
- Pricing → `/pricing`
- About us → `/about-us`
- Fit Checker → `/fitchecker`
- Portal → external link
- Interested? → `/contact-us`

**Animation:**
- Fade in overlay
- Slide in menu items

---

### 1.3 Footer

**Structure:**
```
┌─────────────────────────────────────────────────────┐
│  LOGO                                               │
│  📞 (309) 8855-314    ✉️ info@domainname.com       │
├─────────────────────────────────────────────────────┤
│  Quick Link          Support                        │
│  • Home              • Contact us                   │
│  • Services          • Privacy Policy               │
│  • Projects                                         │
│  • About Us                                         │
├─────────────────────────────────────────────────────┤
│  Subscribe Our Newsletter                           │
│  [email input] [Subscribe]                          │
│                                                     │
│  [Instagram] [Facebook] [LinkedIn]                  │
├─────────────────────────────────────────────────────┤
│  © 2025 Latch and Lodge LLC. All Rights Reserved.  │
└─────────────────────────────────────────────────────┘
```

**Background:** Dark (`#3D4A47`)

---

## 2. UI Components

### 2.1 Button

```typescript
interface ButtonProps {
  variant: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  rightIcon?: boolean; // Arrow icon
  className?: string;
}
```

**Variants:**
- `primary`: Coral background (`#E07B67`), white text
- `secondary`: Dark background, white text
- `outline`: Transparent, dark border, dark text

**Sizes:**
- `sm`: padding 8px 16px, text-sm
- `md`: padding 12px 24px, text-base (default)
- `lg`: padding 16px 32px, text-lg

---

### 2.2 Card

```typescript
interface CardProps {
  children: React.ReactNode;
  variant?: 'default' | 'dark' | 'highlight';
  className?: string;
}
```

**Variants:**
- `default`: Light gray background
- `dark`: Dark background (`#3D4A47`)
- `highlight`: With coral left border on hover

---

### 2.3 SectionLabel

```typescript
interface SectionLabelProps {
  children: string;
  icon?: 'diamond' | 'star';
}
```

**Style:**
- Uppercase text
- Small font size
- Letter spacing
- Coral icon prefix
- Example: "◆ ABOUT US"

---

### 2.4 Input

```typescript
interface InputProps {
  label: string;
  type?: 'text' | 'email' | 'tel' | 'number';
  placeholder?: string;
  required?: boolean;
  error?: string;
}
```

---

### 2.5 Select

```typescript
interface SelectProps {
  label: string;
  options: { value: string; label: string }[];
  placeholder?: string;
  required?: boolean;
}
```

---

### 2.6 Textarea

```typescript
interface TextareaProps {
  label: string;
  placeholder?: string;
  rows?: number;
  required?: boolean;
}
```

---

## 3. Shared Components

### 3.1 Marquee (Scrolling Ticker)

```typescript
interface MarqueeProps {
  items: Array<{
    text?: string;
    logo?: string; // Image URL
  }>;
  speed?: 'slow' | 'normal' | 'fast';
  direction?: 'left' | 'right';
  pauseOnHover?: boolean;
}
```

**Implementation Notes:**
- CSS animation or Framer Motion
- Duplicate items for seamless loop
- Responsive speed based on viewport

---

### 3.2 ServiceCard

```typescript
interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  href?: string;
}
```

**Style:**
- Gray background (`#6B7270`)
- Rounded corners
- Coral left border on hover (3-4px)
- Slight scale on hover

---

### 3.3 ProcessCard

```typescript
interface ProcessCardProps {
  step: number;
  duration: string;
  title: string;
  description: string;
  includes: string[];
  learnMoreHref?: string;
}
```

**Style:**
- Dark background
- Step badge (coral circle)
- Duration in gray text
- Title in coral/salmon color
- Checkmark list for includes

---

### 3.4 FAQItem

```typescript
interface FAQItemProps {
  question: string;
  answer: string;
  defaultOpen?: boolean;
}
```

**Behavior:**
- Click to expand/collapse
- Animated height transition
- Plus/minus icon toggle

---

### 3.5 CTACard

```typescript
interface CTACardProps {
  icon?: React.ReactNode;
  title: string;
  description: string;
  buttonText: string;
  buttonHref: string;
}
```

---

## 4. Section Components

### 4.1 HeroSection

```typescript
interface HeroSectionProps {
  title: string;
  subtitle: string;
  primaryCTA: { text: string; href: string };
  secondaryCTA?: { text: string; href: string };
  backgroundImage?: string;
}
```

**Home page specific:**
- Large serif heading
- Smaller sans-serif subtitle
- Two CTA buttons
- Hero image below buttons

---

### 4.2 PageHero

```typescript
interface PageHeroProps {
  title: string;
  breadcrumb: Array<{ label: string; href?: string }>;
  cta?: { text: string; href: string };
}
```

**Used on:** How It Works, Pricing, About Us, Fit Checker, Contact Us, Privacy Policy

---

### 4.3 ServicesGrid

```typescript
interface ServicesGridProps {
  label: string;
  title: string;
  highlightedTitle: string; // Coral colored part
  services: ServiceCardProps[];
  ctaCard?: CTACardProps;
}
```

---

### 4.4 ProcessSection

**Home page version:**
- Horizontal carousel
- Pagination arrows
- 6 step cards

**How It Works page version:**
- Vertical stack
- Full details visible

---

### 4.5 FAQSection

```typescript
interface FAQSectionProps {
  label: string;
  title: string;
  highlightedWord: string;
  faqs: Array<{ question: string; answer: string }>;
  ctaCard?: CTACardProps;
}
```

---

### 4.6 ContactSection

```typescript
interface ContactSectionProps {
  label: string;
  title: string;
  subtitle: string;
  contactInfo: {
    phone: string;
    email: string;
    address: string;
  };
}
```

---

## 5. Form Components

### 5.1 ContactForm

**Fields:**
- Name (text, required)
- Email (email, required)
- Message (textarea, required)

**Submission:**
- Client-side validation
- API route for email sending
- Success/error states

---

### 5.2 NewsletterForm

**Fields:**
- Email (email, required)

**Submission:**
- Integration with email service (Mailchimp, ConvertKit, etc.)

---

### 5.3 FitCheckerWizard

**Multi-step form:**

**Step 1 - Property Details:**
- Property Type (dropdown: House, Condo, Apartment, etc.)
- Bedrooms (number)
- Bathrooms (number)
- Property Location (text)

**Step 2 - Additional Questions:**
- (To be determined based on full form analysis)

**Step 3 - Contact & Results:**
- Name
- Email
- Phone
- Submit for assessment

**State Management:**
- React state or form library
- Progress indicator
- Previous/Next navigation
- Data persistence between steps

---

## 6. Animation Specifications

### Page Transitions
```typescript
const pageVariants = {
  initial: { opacity: 0, y: 20 },
  enter: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -20 }
};
```

### Scroll Animations
```typescript
const scrollFadeIn = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
  transition: { duration: 0.6 }
};
```

### Card Hover
```typescript
const cardHover = {
  rest: { borderLeftWidth: 0 },
  hover: { borderLeftWidth: 4, scale: 1.02 }
};
```

### Accordion Expand
```typescript
const accordionVariants = {
  collapsed: { height: 0, opacity: 0 },
  expanded: { height: "auto", opacity: 1 }
};
```

---

## 7. Responsive Breakpoints

```css
/* Tailwind defaults */
sm: 640px   /* Small devices */
md: 768px   /* Tablets */
lg: 1024px  /* Laptops */
xl: 1280px  /* Desktops */
2xl: 1536px /* Large screens */
```

### Key Responsive Changes:
- **Mobile (< 768px):**
  - Single column layouts
  - Hamburger menu
  - Stacked cards
  - Reduced padding

- **Tablet (768px - 1024px):**
  - Two-column grids
  - Adjusted font sizes

- **Desktop (> 1024px):**
  - Full layouts
  - Multi-column grids
  - Larger images

---

## 8. Tailwind Theme Extensions

```javascript
// tailwind.config.ts
module.exports = {
  theme: {
    extend: {
      colors: {
        coral: {
          DEFAULT: '#E07B67',
          dark: '#C56A58',
          light: '#F09B8A'
        },
        slate: {
          dark: '#3D4A47',
          DEFAULT: '#6B7270',
          light: '#acb5b2ff'
        },
        cream: {
          DEFAULT: '#E8E4DC',
          light: '#F5F3EF'
        }
      },
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif']
      },
      animation: {
        'marquee': 'marquee 30s linear infinite',
        'marquee-slow': 'marquee 45s linear infinite'
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' }
        }
      }
    }
  }
}
```

---

*Component specifications document*
*For: Latch & Lodge Framer Migration*
