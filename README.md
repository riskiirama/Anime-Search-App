# Anime Search App

React + TypeScript + Redux Toolkit + Tailwind CSS app that searches anime using the Jikan API.

## Requirements
- npm only
- `npm install` and `npm run dev` must start the app
- Dev server runs on port **4000**
- No environment variables required

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:4000

## Features
- Instant search with 250ms debounce
- Cancels in-flight API requests using AbortController
- Server-side pagination (Jikan API)
- Detail page for selected anime
- Redux Toolkit for state management
- Tailwind CSS for UI

## PROMPTS.md
See `PROMPTS.md` for AI prompts used during development.

## Bonus Implementation
- Skeleton loading states
- Responsive grid layout
