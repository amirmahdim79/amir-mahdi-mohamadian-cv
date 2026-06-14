# amir-mahdi-mohamadian-cv

Personal résumé of Amir Mahdi Mohamadian, built as a single-page React application.

## Stack

- React 18 + TypeScript
- Vite
- SCSS Modules

## Development

```bash
npm install
npm run dev
```

Production build and local preview:

```bash
npm run build
npm run preview
```

## Docker

```bash
docker compose up --build
```

The app is served at http://localhost:8080.

## Structure

```
src/
  data/        résumé content
  components/
    layout/    sidebar
    sections/  page sections
    ui/        shared building blocks
  hooks/       scroll spy and reveal-on-scroll
  styles/      global theme
```
