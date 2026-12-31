# Ananay Chaudhry — AI Engineer Portfolio

A responsive, dark portfolio built with Next.js 16, React 19, TypeScript, and CSS. Includes selected projects, work experience, a focused technical toolkit, certifications, and a downloadable resume.

## Run locally

Requires Node.js 20.9 or later.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000).

```sh
npm run lint
npm run build
npm start
```

## Content and assets

- `app/page.tsx`: portfolio copy, project links, work history, skills, and credentials.
- `app/globals.css`: dark theme, responsive layouts, transitions, and reduced-motion support.
- `app/components/interactive.tsx`: mobile navigation, section highlighting, reveal transitions, email copying, and the Sentinel illustration.
- `app/components/neural-orb.tsx`: decorative SVG artwork, rendered without a canvas or animation library.
- `public/resume.pdf`: current AI engineering resume. Replace this file when updating the resume.
- `public/certificates/ai-orchestration.pdf`: Astronomer AI Orchestration Fundamentals certificate.
- `public/projects/aegis-gameplay.png`: gameplay image from the Aegis repository.
- `app/fonts/`: self-hosted Geist fonts and their license. Builds require no font service requests.

The main page is server rendered. Browser interactions are isolated to small client components. Content stays readable without JavaScript, and motion respects the visitor’s reduced-motion preference.

## Project references

- [Sentinel AI Trust Gateway](https://github.com/ZelWolf/ai-trust-gateway)
- [SentimentScope](https://github.com/ZelWolf/movie_sentiment_analysis)
- [Aegis: Neural Defense](https://github.com/ZelWolf/aegis-neural-defense)
- [ZelWolf tools](https://zelwolf.com)

Project metrics describe repository evaluations and resume benchmarks, not production guarantees. The Sentinel request-flow widget uses three preset examples locally; it does not inspect real prompts or call an API.
