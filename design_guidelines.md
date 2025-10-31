# Design Guidelines: TranspaRDC Supply Chain Platform

## Design Approach

**Hybrid Strategy**: Premium SaaS aesthetic (inspired by Linear, Stripe, Vercel) for marketing surfaces combined with functional clarity for the application interface. This balances professional credibility with operational efficiency for supply chain management.

## Typography System

**Font Families**:
- Primary: Inter (Google Fonts) - Clean, modern, excellent legibility
- Monospace: JetBrains Mono - For product IDs, blockchain hashes

**Hierarchy**:
- Hero Headline: text-6xl font-bold tracking-tight (56-60px)
- Page Titles: text-4xl font-semibold (36px)
- Section Headers: text-2xl font-semibold (24px)
- Body Text: text-base leading-relaxed (16px)
- Captions/Meta: text-sm text-gray-600 (14px)
- Micro-copy: text-xs (12px) - for QR code labels, timestamps

## Layout System

**Spacing Primitives**: Use Tailwind units of 2, 4, 6, 8, 12, 16, 20, 24
- Consistent padding: p-6, p-8, p-12 for cards/sections
- Grid gaps: gap-4, gap-6, gap-8
- Vertical rhythm: space-y-6, space-y-8, space-y-12

**Container Strategy**:
- Landing page: max-w-7xl mx-auto
- Dashboard: max-w-screen-2xl mx-auto with sidebar
- Forms: max-w-md mx-auto for auth, max-w-2xl for product registration

## Page-Specific Design

### Landing Page (/)

**Layout**: Full-viewport hero section (min-h-screen) with centered content

**Hero Structure**:
- Large bold headline emphasizing blockchain supply chain transparency
- Subheading (text-xl text-gray-600) explaining core value proposition
- Single primary CTA button "Se connecter" (px-8 py-4 text-lg)
- Optional: Subtle grid pattern background or minimal illustration of supply chain flow

**Footer Only Navigation**:
- Full-width footer with dark background
- Four columns: Services, Fonctionnalités, Contact, Mentions légales
- Each link: text-sm hover underline transition
- Bottom row: Copyright + social icons (if applicable)

**Visual Treatment**:
- Generous whitespace throughout
- Subtle gradient or mesh background
- No navbar/header navigation elements
- Premium, trustworthy aesthetic suggesting enterprise reliability

### Authentication Page (/auth)

**Layout**: Absolutely centered form (flex items-center justify-center min-h-screen)

**No Chrome**: Zero navbar, zero footer - pure focus on authentication

**Form Container**:
- White card with subtle shadow (shadow-2xl)
- Padding: p-8 to p-12
- Max-width: max-w-md
- Rounded corners: rounded-2xl

**Form Elements**:
- Platform logo/name at top (mb-8)
- Heading: "Connexion" (text-3xl font-semibold mb-2)
- Subheading: Brief welcome text (text-gray-600 mb-8)
- Email input with icon prefix
- Password input with show/hide toggle icon
- Password requirements listed below input (text-xs)
- Primary button: Full width, prominent
- Divider: "ou continuer avec" centered text with lines
- OAuth buttons: Google (white with border), Apple (black) - stacked or side-by-side
- Bottom link: "Pas de compte? S'inscrire" (text-sm text-center mt-6)

**Password Requirements Display**:
- Checklist format with small icons
- Requirements: ≥8 caractères, majuscule, minuscule, chiffre, caractère spécial
- Green checkmarks appear as requirements met

### Dashboard Page (/dashboard)

**Layout**: Sidebar + main content area

**Sidebar** (w-64 fixed left):
- Platform logo at top (p-6)
- Navigation items with icons (Dashboard, Produits, Factures, Profil)
- Logout button at bottom

**Main Content Area**:
- Header bar: Welcome message + user avatar (h-16 px-8 flex items-center justify-between)
- Content grid: 3-column overview cards (Stats/metrics)
- Primary action section: "Enregistrer un produit" button (prominent, top-right or featured card)

**Product Registration Flow**:
- Modal or dedicated section
- Form fields: Product name, category, supplier, quantity
- Upon submission: Generate unique ID display + QR code preview
- QR code: Large, centered, downloadable (button below)

**Invoice List**:
- Table layout with columns: Invoice ID, Supplier, Date, Amount, Status
- Alternating row backgrounds for readability
- Action buttons per row: View, Download
- Pagination if needed

**Reputation Score**:
- Prominent card in dashboard overview
- Large number (text-5xl font-bold) with label
- Visual indicator: Progress ring or bar
- Context text explaining score calculation

## Component Library

### Buttons
**Primary**: 
- px-6 py-3, rounded-lg, font-medium
- Solid background, white text
- Hover: Slight scale (scale-105) + shadow increase
- Active state: scale-95

**Secondary**: 
- Same sizing, border-2, transparent background
- Hover: Background fill transition

**Icon Buttons**: 
- Square (w-10 h-10), centered icon
- Rounded-md, hover background

### Cards
- White background with border or subtle shadow
- Padding: p-6
- Rounded corners: rounded-xl
- Hover state: shadow-lg transition for interactive cards

### Form Inputs
- Height: h-12
- Padding: px-4
- Border: border-2 rounded-lg
- Focus state: Ring effect (ring-2)
- Icons inside input: Absolute positioned left or right

### Tables
- Full width with responsive scroll wrapper
- Header: font-semibold, border-b-2
- Rows: hover:bg-gray-50, border-b
- Cell padding: px-4 py-3

### Modals
- Overlay: Semi-transparent dark background
- Content: Centered, max-w-2xl, rounded-xl, p-8
- Close button: Absolute top-right
- Animation: Fade + scale entrance

### QR Code Display
- Container: White background, p-8, centered
- QR code: Large size (256x256 or 300x300)
- Label below: Product ID in monospace font
- Download button beneath

## Icons
**Library**: Heroicons (via CDN)
- Navigation: Home, Document, CreditCard, User icons
- Actions: Plus, Download, Eye, Trash icons
- Status: Check, X, Clock icons
- Use outline variants for navigation, solid for active states

## Responsive Behavior

**Breakpoints**:
- Mobile: Single column, hamburger menu for dashboard sidebar
- Tablet (md:): Two-column grids where applicable
- Desktop (lg:): Full layout as designed

**Dashboard Mobile**:
- Sidebar becomes drawer/overlay
- Cards stack vertically
- Table scrolls horizontally or transforms to card list

## Animations

**Minimal Usage**:
- Page transitions: Simple fade (300ms)
- Button interactions: Scale on hover/active
- Form validation: Shake animation for errors
- Modal entrance: Fade + subtle scale
- No auto-playing animations or excessive motion

## Images

**Landing Page Hero**:
- Background: Abstract supply chain visualization or grid pattern (subtle, not distracting)
- Optional: Illustration of interconnected nodes/blockchain concept to right of hero text
- Style: Modern, clean, professional - avoid stock photo feel

**Dashboard**:
- User avatars: Circular, small (w-10 h-10)
- No decorative images - function-first interface

**General Approach**: Minimal image usage. Priority on clarity and data presentation over visual decoration.

## Accessibility Standards

- All interactive elements keyboard navigable
- Focus indicators on all inputs and buttons (ring-2)
- Sufficient color contrast (WCAG AA minimum)
- Form labels always visible (no placeholder-only)
- Error messages clearly associated with inputs
- ARIA labels for icon-only buttons