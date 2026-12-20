# Kurabachew Abeje — Developer Portfolio

A responsive single-page developer portfolio built with React, Vite, Tailwind CSS, Framer Motion, and Lucide React.

## Requirements

- Node.js 20.19+ or 22.12+ (Vite 7 requirement)
- npm

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production build

```bash
npm run build
npm run preview
```

The production files are written to `dist/`.

## Add personal assets

- Profile photo: add the real headshot at `public/images/profile.jpg`. The page currently displays a clearly labeled initials placeholder until that file exists.
- CV: add the corrected PDF at `public/files/Kurabachew_Abeje_CV.pdf`. The Download CV control explains this missing path until the PDF is present; it will not link to a nonexistent file.

## Deploy to Vercel

Import the project repository in Vercel and keep the detected Vite settings, or configure:

- Build command: `npm run build`
- Output directory: `dist`
- Install command: `npm install`

The included `vercel.json` declares the Vite build and output directory. No backend environment variables are required. The contact form prepares an email through the visitor’s mail app and does not send data to a server.

## Project structure

```text
src/
  components/   Reusable page sections and UI elements
  data/         Skill and featured project content
  hooks/        Active section tracking
  App.jsx       Theme state and page composition
  index.css     Tailwind directives and responsive design system
  main.jsx      React entry point
public/
  files/        Add the CV PDF here
  images/       Add the real profile photo here
```

## Project verification notes

- Featured project details are based on the supplied project information and inspected GitHub repository files.
- Project preview panels are illustrative interface studies, not screenshots or live demos.
- The AgriMarketCloud card does not claim production payment processing. Neither project has a live demo link in this portfolio.
