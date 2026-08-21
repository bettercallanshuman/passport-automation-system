# Republic of India — passport journey prototype

Educational, frontend-only React/Vite prototype for a simulated passport journey. It is not affiliated with any government body or Passport Seva.

## Run

`npm install` then `npm run dev`

Demo account: `demo@republicofindia.in` / `India@123`.

## Architecture

The Presentation Layer (pages and UI components in `src/App.jsx` and `src/styles.css`) handles user interface, responsive behavior, and motion. The Business Logic Layer (`src/context`, `src/utils`) handles auth simulation, form flow, tracking, validation and fee calculation. The Data Layer (`src/services/storageService.js`) manages mock records and `localStorage` persistence. The data service can later be replaced with REST APIs and a database.

## Demo flow

Landing → signup/login → protected dashboard → application wizard → document centre → fee estimator → appointment → tracking → fictional passport preview.
