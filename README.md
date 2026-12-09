# ECHOES — The Last Frequency

An interactive narrative detective mystery game that runs entirely in the browser. Follow a fictional storyline, question characters, collect evidence, and work through puzzles and deductions to reach one of several endings.

**Live Demo:** https://echoes-the-last-frequency.vercel.app/
**Source Code:** https://github.com/Ali8986/ECHOES

> The case, characters, and events in ECHOES are entirely fictional. This is a story-driven game, not a real investigation.

## Overview

ECHOES is a frontend-only narrative game built with React and JavaScript. The story unfolds through dialogue and exploration: as you investigate, evidence is recorded in your journal, events are placed on a timeline, and the deductions you make shape how the mystery resolves — including which ending you reach.

There is no backend and no account system. Everything — story, evidence, and your progress — runs and is stored locally in your browser.

## Features

- **Fictional mystery storyline** — a self-contained detective case told through scenes and dialogue.
- **Dialogue** — conversations with characters that reveal clues, motives, and contradictions.
- **Evidence journal** — collected evidence is recorded and can be reviewed as the case develops.
- **Timeline** — events are organised chronologically to help reconstruct what happened.
- **Puzzles** — interactive challenges woven into the investigation.
- **Deductions** — combine evidence and testimony to draw conclusions that move the case forward.
- **Multiple endings** — the outcome depends on the deductions you make.
- **Local progress** — game progress is stored in the browser, so you can leave and pick the case back up.

## Tech Stack

| Technology | Purpose |
|---|---|
| React 19 | UI development |
| Vite 8 | Development and production build tooling |
| JavaScript | Application and game logic |
| CSS | Styling and layout |
| React Router 7 | Client-side routing |
| Lucide React | Icons |
| Vitest | Unit and component testing |
| Testing Library | Component testing utilities |
| Playwright | End-to-end testing |
| Oxlint | Code linting |

## Getting Started

### Requirements

- Node.js
- npm

### Installation

```bash
git clone https://github.com/Ali8986/ECHOES.git
cd ECHOES
npm install
```

### Run locally

```bash
npm run dev
```

Vite will provide a local development URL in the terminal.

### Available scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create the production build |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run Oxlint |
| `npm run test` | Run Vitest tests |
| `npm run test:e2e` | Run Playwright end-to-end tests |

## State and Persistence

ECHOES is a frontend-only application. Game progress is stored locally in the browser, so your investigation persists across page reloads on the same browser and device without any server or account. Clearing the browser's site data resets your progress.

## Testing

- **Unit and component tests** run with Vitest and Testing Library (`npm run test`).
- **End-to-end tests** run with Playwright (Chromium) against the local dev server (`npm run test:e2e`); the smoke suite lives in the `e2e/` directory.

## Scope and Limitations

- Frontend-only portfolio project: there is no backend, database, authentication, or online multiplayer.
- The storyline, characters, and evidence are fictional works created for the game.
- Progress is tied to the browser it was played in; it does not sync between devices.
- Content is a fixed, authored narrative — the case does not change between playthroughs, though the ending can.

## License

This project is presented as a personal portfolio demonstration.
