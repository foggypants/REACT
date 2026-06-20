# Evolution Simulator (Cellular Automata Sandbox)

A frontend-only React application that simulates biological evolution using cellular automata. Organisms live on a grid, compete for food, replicate, mutate, and die based on energy rules — all computed and rendered entirely in the browser with no backend and no database.

## Description

The simulator models a population of simple organisms placed on an 80x60 grid. Each generation, every organism checks its eight surrounding neighbors (Moore Neighborhood), gains energy from nearby food, loses energy from competition with nearby organisms, and either survives, replicates, or dies based on its energy level and age. When an organism replicates, its offspring can mutate — shifting its color, mutation rate, attack rating, and speed slightly from its parent. Over many generations, distinct visual "species" emerge and compete for space and resources, purely as a result of these local rules.

The user can paint organisms, food, and barriers directly onto the grid, control simulation speed, tune genetic parameters, and export generation data as a CSV file.

## Tech Stack

- **React 18** — UI and component architecture
- **Vite** — build tool and development server
- **HTML5 Canvas API** — high-performance grid rendering (4,800 cells at up to 30 generations per second)
- **JavaScript (ES6+)** — evolution engine and simulation logic
- **Inline CSS-in-JS** — styling via a shared style object, no external CSS framework

No backend, no database, and no external API calls. The entire application runs client-side.

## Features

- Real-time cellular automata simulation with adjustable speed (1–30 Hz)
- Customizable genetic parameters: initial energy, replication cost, max lifespan
- Mutation system that alters color, energy efficiency, and aggression over generations
- Click-and-drag brush tool to paint organisms, food, barriers, or erase cells
- Live telemetry panel: generation count, total organism count, average energy, mutation events
- Real-time population history chart
- CSV export of full generation history for offline analysis
- Single-organism step mode for manual generation-by-generation inspection

## Project Structure

```
evolution-simulator/
├── src/
│   ├── components/        UI components (sidebar, canvas, HUD, forms)
│   ├── hooks/             useSimulation.js — all state and simulation logic
│   ├── utils/             Pure functions — evolution rules, grid helpers, constants
│   ├── App.jsx            Root component, assembles the layout
│   ├── main.jsx            Vite entry point
│   └── index.css           Global style reset
├── index.html
├── package.json
└── vite.config.js
```

## Screenshots

<img width="1919" height="972" alt="image" src="https://github.com/user-attachments/assets/648b04c5-4225-4fe0-ba4a-2399471fe37f" />
<img width="1919" height="972" alt="image" src="https://github.com/user-attachments/assets/8b3c6bd0-b07c-4265-b0c4-59d0bd8acffc" />



## Setup Instructions

These steps are written so another developer can clone the repository and run the project with no additional context.

### Prerequisites

- [Node.js](https://nodejs.org/) version 18 or higher
- npm (comes bundled with Node.js)

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd evolution-simulator
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open the URL shown in the terminal (typically `http://localhost:5173`) in a browser.

### Building for Production

```bash
npm run build
```

This generates a `dist/` folder with the production-ready static files, which can be deployed to any static hosting provider (Vercel, Netlify, GitHub Pages, etc.).

### Previewing the Production Build Locally

```bash
npm run preview
```

## Live Demo

https://react-beta-three-22.vercel.app
## License

This project was developed as an academic case study for B.Tech CSE, Semester II, ITM Skills University.
