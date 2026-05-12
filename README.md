# Portfolio

Independent product & motion designer portfolio — built with Next.js 15 (App Router), React 19, TypeScript, and Tailwind CSS.

## Stack

- **Framework**: Next.js 15 (App Router, RSC)
- **Language**: TypeScript (strict)
- **Styling**: Tailwind CSS + CSS variables for runtime theming
- **Lint/Format**: ESLint (flat config) + Prettier

## Folder structure

```
src/
├── app/                 # App Router (layout, page, globals)
├── components/
│   ├── sections/        # Page sections (hero, gallery, about, …)
│   ├── tweaks/          # Live tweaks panel (color, density, theme)
│   └── ui/              # Reusable primitives (nav, reveal, …)
├── hooks/               # Custom React hooks (use-tweaks)
├── lib/                 # Pure utilities and constants
└── types/               # Shared type definitions
public/
└── uploads/             # Static images
_legacy/                 # Original Babel-in-browser implementation (reference only)
```

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Scripts

| Command            | Purpose                       |
| ------------------ | ----------------------------- |
| `npm run dev`      | Start dev server              |
| `npm run build`    | Production build              |
| `npm run start`    | Start production server       |
| `npm run lint`     | Lint with ESLint              |
| `npm run typecheck`| Run TypeScript type checks    |
| `npm run format`   | Format with Prettier          |
