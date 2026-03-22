# IRON GATE FITNESS - Corporate Website

IRON GATE FITNESS のコーポレートサイトです。都内3店舗（六本木・渋谷・銀座）の完全個室パーソナルトレーニングジム。

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animation**: Framer Motion
- **Form**: React Hook Form + Zod
- **Email**: Resend
- **Font**: Montserrat + Noto Sans JP

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Setup

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.local.example .env.local

# Edit .env.local with your values
# RESEND_API_KEY=your_resend_api_key
# ADMIN_EMAIL=your_email@example.com
# NEXT_PUBLIC_SITE_URL=http://localhost:3000

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
npm run build
npm start
```

### Test

```bash
npm test
npm run test:coverage
```

## Pages

| Path | Description |
|------|-------------|
| `/` | Top page (Hero, Programs, Stats, Results, Locations, CTA) |
| `/programs` | Program details (Diet, Muscle, Posture, Boxing) |
| `/trainers` | Trainer profiles with location filtering |
| `/pricing` | Pricing comparison (Monthly, Ticket, Trial) |
| `/locations` | Location details with tab navigation |
| `/results` | Before/After cases with slider |
| `/trial` | Trial application form |
| `/faq` | FAQ with accordion UI |

## Environment Variables

| Variable | Description |
|----------|-------------|
| `RESEND_API_KEY` | Resend API key for email sending |
| `ADMIN_EMAIL` | Admin notification email address |
| `NEXT_PUBLIC_SITE_URL` | Public site URL |

## Project Structure

```
src/
  app/          - Pages and API routes (App Router)
  components/   - React components
    layout/     - Header, Footer, MobileNav, FixedCTA
    ui/         - Button, Card, Badge, Tabs, Accordion, etc.
    animations/ - FadeInUp, StaggerChildren
    sections/   - Page section components
    forms/      - Trial form components
  data/         - Static data (programs, trainers, locations, etc.)
  lib/          - Utilities (validation, rate-limit, email)
  types/        - TypeScript type definitions
```

## Deployment

This project is configured for Vercel deployment.

```bash
vercel
```

## License

Copyright IRON GATE FITNESS. All rights reserved.
