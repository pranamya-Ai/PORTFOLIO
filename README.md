# Pranamya Nellikunja — Personal Portfolio Website

A modern, dark-themed personal portfolio built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Quick Ways to Open the Website

### Option 1: Open the HTML File Directly (Easiest — No Server Needed)
Double-click **`portfolio.html`** (or `dist/index.html`) in this folder to open the complete portfolio directly in Chrome, Edge, or Firefox.

### Option 2: One-Click Local Preview (Windows)
Double-click **`Open Website.bat`** to start the local preview server and open the portfolio in your default browser.

### Option 3: Run Local Dev Server (For Editing & Development)
1. Open a terminal inside this folder (`My Portfolio Website`).
2. Run:
   ```bash
   npm run dev
   ```
   *(If `node_modules` is missing, run `npm install` first.)*
3. Open the local URL shown in the terminal (e.g. `http://localhost:5173`).

## Project Structure
- `portfolio.html` — Ready-to-open standalone HTML entry (uses `./assets/` and `./images/`)
- `assets/` & `images/` — Compiled JavaScript, injected CSS, and image assets for `portfolio.html`
- `dist/` — Complete production build output (`dist/index.html`, `dist/assets/`, `dist/images/`)
- `index.html` — Vite development HTML entry
- `src/` — React components, Tailwind CSS (`src/index.css`), and portfolio data (`src/data/portfolioData.js`)
- `public/images/` — Source static images (replace `profile-placeholder.jpg` with your photo and run `npm run build`)
