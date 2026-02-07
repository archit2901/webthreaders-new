# Web Threaders

**We Thread the Digital Future**

A premium, full-stack digital agency website built with Next.js 14+, featuring stunning animations, glassmorphism design, and a Three.js interactive hero background.

![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?logo=tailwindcss)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-Animation-purple)
![Three.js](https://img.shields.io/badge/Three.js-3D-black?logo=three.js)

---

## Overview

Web Threaders is a modern digital agency website showcasing services in web development, software solutions, app development, digital marketing, UI/UX design, and technology support. The site features a white-dominant aesthetic with vibrant gradient accents, glassmorphism components, and smooth scroll-triggered animations.

## Tech Stack

- **Framework:** Next.js 15 (App Router) with TypeScript
- **Styling:** Tailwind CSS v4 + custom CSS
- **Animations:** Framer Motion for scroll reveals, page transitions, and micro-interactions
- **3D Graphics:** Three.js (via @react-three/fiber) for the interactive particle network hero
- **Icons:** Lucide React
- **Fonts:** Sora (headings) + DM Sans (body) via Google Fonts
- **Backend:** Next.js API Routes for contact form submissions

## Pages

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Hero with 3D animation, services, stats, portfolio preview, testimonials, CTA |
| About | `/about` | Company story, mission & vision, values, team members |
| Services | `/services` | Detailed breakdown of all 6 service offerings |
| Portfolio | `/portfolio` | Filterable project showcase with animated category tabs |
| Contact | `/contact` | Contact form with validation, email & phone info |
| Blog | `/blog` | Blog listing with category tags and article cards |

## Features

- **Three.js Particle Network** — Interactive floating nodes connected by gradient threads, responding to mouse movement
- **Glassmorphism UI** — Frosted glass cards with backdrop blur and subtle borders
- **Scroll Animations** — Fade-up reveals, staggered grids, and animated counters triggered on scroll
- **Responsive Design** — Fully responsive across mobile, tablet, and desktop
- **Mobile Navigation** — Full-screen animated overlay menu
- **Contact Form** — Client-side validation with loading states and API submission
- **Testimonials Carousel** — Auto-playing slider with manual navigation
- **Tech Marquee** — Infinite scrolling technology ticker
- **Gradient Text Effects** — Dynamic gradient text throughout headings
- **Reduced Motion Support** — Respects `prefers-reduced-motion` for accessibility

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/archit2901/webthreaders-new.git
cd webthreaders-new

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
├── app/
│   ├── layout.tsx              # Root layout with fonts and metadata
│   ├── page.tsx                # Homepage
│   ├── about/page.tsx          # About page
│   ├── services/page.tsx       # Services page
│   ├── portfolio/page.tsx      # Portfolio page
│   ├── contact/page.tsx        # Contact page
│   ├── blog/page.tsx           # Blog page
│   └── api/contact/route.ts    # Contact form API endpoint
├── components/
│   ├── layout/                 # Navbar, Footer, PageTransition
│   ├── home/                   # Homepage sections
│   ├── three/                  # Three.js components
│   ├── ui/                     # Reusable UI components
│   └── shared/                 # Shared utilities (ScrollReveal)
├── lib/
│   ├── constants.ts            # Company data, services, projects, etc.
│   └── utils.ts                # Utility functions
└── styles/
    └── globals.css             # Global styles, gradients, glassmorphism
```

## Deployment

This project is optimized for deployment on [Vercel](https://vercel.com):

```bash
npm i -g vercel
vercel
```

## License

All rights reserved. &copy; 2025 Web Threaders.
