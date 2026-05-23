# Sky Agency Website — Launch Guide

## Prerequisites
Install Node.js (v18+): https://nodejs.org/en/download

## Start in 3 commands
```bash
cd ~/sky-agency-website
npm install
npm run dev
```
Open http://localhost:3000

## Pages
| URL | Division |
|-----|----------|
| `localhost:3000` | Content Division (default landing) |
| `localhost:3000/web` | Web Development Division |

## Before going live — things to update

### 1. Calendly URLs (2 files)
- `components/content/CTASection.tsx` — replace `https://calendly.com/wearesky/strategie-call`
- `components/web/WebCTA.tsx` — replace `https://calendly.com/wearesky/website-preview`

### 2. WhatsApp number (2 files)
- `components/content/CTASection.tsx` — replace `34600000000` with real number
- `components/web/WebCTA.tsx` — replace `34600000000` with real number

### 3. Social media links
- `components/shared/Footer.tsx` — update Instagram / LinkedIn / YouTube hrefs

### 4. Logo
- Replace the `S` lettermark in `components/shared/Navigation.tsx` and `Footer.tsx` with your actual logo SVG/image

### 5. Portfolio images / videos
- `components/content/Portfolio.tsx` — replace gradient placeholders with real thumbnails
- `components/web/WebPortfolio.tsx` — replace mock browser previews with real screenshots

### 6. Testimonial videos
- `components/content/Testimonials.tsx` — add real Vimeo/YouTube embeds inside the video thumb areas

### 7. Brand names/data
- Review client names, metrics, and copy in all component files

## Optional: Calendly inline embed
Install `react-calendly`:
```bash
npm install react-calendly
```
Then replace the placeholder in `CTASection.tsx` / `WebCTA.tsx`:
```tsx
import { InlineWidget } from 'react-calendly';
<InlineWidget url="https://calendly.com/wearesky/strategie-call" />
```

## Deploy to Vercel (recommended)
```bash
npm install -g vercel
vercel
```
Follow the prompts — it auto-detects Next.js.
