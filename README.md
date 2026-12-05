# pulkietajmani.com

Personal portfolio site for Pulkiet Ajmani, Computer Engineering at Queen's University.

Live at **https://www.pulkietajmani.com**

## Tech

- React 18 + TypeScript
- Vite
- Tailwind CSS + shadcn/ui

## Run it locally

You need Node.js 18 or newer.

```sh
git clone https://github.com/PulkietAjmani/career-beacon-me.git
cd career-beacon-me
npm install
npm run dev
```

Then open http://localhost:8080.

## Build for production

```sh
npm run build
```

The finished site is written to `dist/`. Any static host works (Netlify, Vercel, Cloudflare Pages, GitHub Pages). Use `npm run build` as the build command and `dist` as the output folder.

## Where things live

| What | File |
| --- | --- |
| Page title, description, link preview | `index.html` |
| Intro / photo | `src/components/Hero.tsx` |
| About | `src/components/About.tsx` |
| Education | `src/components/Education.tsx` |
| Experience | `src/components/Experience.tsx` |
| Skills | `src/components/Skills.tsx` |
| Projects | `src/components/Projects.tsx` |
| Contact links | `src/components/Contact.tsx` |
| Images | `public/images/` |
