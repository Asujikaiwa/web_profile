# Phaiboon Pilachai — Portfolio

Personal portfolio website built with **Next.js 14**, **TypeScript**, and **Tailwind CSS**.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + CSS Variables
- **Animation**: Framer Motion (optional, ready to use)
- **Fonts**: Syne (display) + Space Mono (code/labels)

## Project Structure

```
phaiboon-portfolio/
├── app/
│   ├── layout.tsx        # Root layout with metadata
│   ├── page.tsx          # Main page — assembles all sections
│   └── globals.css       # Global styles, CSS variables, animations
├── components/
│   ├── Navbar.tsx         # Sticky navigation bar
│   ├── Hero.tsx           # Hero section
│   ├── Skills.tsx         # Technical skills grid
│   ├── Experience.tsx     # Work experience cards
│   ├── Projects.tsx       # Project cards grid
│   └── EducationContact.tsx  # Education + contact sections
├── lib/
│   └── data.ts            # All portfolio content (edit this!)
├── tailwind.config.ts
├── next.config.js
└── tsconfig.json
```

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the portfolio.

## Customization

All content is centralized in **`lib/data.ts`** — edit personal info, skills, experience, and projects there without touching component files.

### To add a new project:
```ts
// lib/data.ts → projects array
{
  name: 'Project Name',
  subtitle: 'Short description',
  description: 'Full description...',
  stack: ['Next.js', 'TypeScript'],
  highlight: false,
}
```

## Deployment

### Vercel (recommended)
```bash
npm install -g vercel
vercel
```

### Other platforms
Run `npm run build` then deploy the `.next` folder.

## Design

- **Aesthetic**: Dark Tech / Cyber-minimal
- **Colors**: Cyan accent (`#00e5ff`) on deep dark background
- **Typography**: Syne (headings) + Space Mono (labels/code)
- **Grid background**: Subtle cyan grid overlay for depth
