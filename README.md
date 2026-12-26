# WayneTech User Analytics 🦇

[![Visual Showcase](https://img.shields.io/badge/%F0%9F%93%B8_View_Project_Gallery-SHOWCASE.md-blue?style=for-the-badge)](./SHOWCASE.md)

A state-of-the-art, high-performance e-commerce and analytics platform designed specifically for the Batman Store. This monorepo architecture features a custom-built, injected tracking script, an aesthetically brilliant Next.js dashboard, and a seamless storefront.

## 🚀 Project Overview & Flow

This project is divided into three core subsystems working in tandem:

1. **Batman Storefront (Port 4000)**: A consumer-facing Next.js application representing the e-commerce store. It loads the `tracker.js` script natively and acts as the data generator. Every time a user clicks a button, browses a gadget, or scrolls down a page, the storefront emits raw telemetry.
2. **Analytics API (Port 5000)**: A robust Express.js/MongoDB backend that serves as the central nervous system. It receives high-volume telemetry from the storefront, sanitizes the payloads, extracts meaningful identifiers (like Target Tags and text), and stores them securely in the database.
3. **WayneTech Dashboard (Port 3000)**: The command center for the Administrator. It fetches aggregated metrics from the API and renders breathtaking, PowerBI-style visualizations (via Recharts) inside a premium glassmorphism dark-mode UI.

| Subsystem | Directory | Local URL | Start Command |
| :--- | :--- | :--- | :--- |
| **Analytics API** | `backend` | `http://localhost:5000` | `node server.js` |
| **Batman Storefront** | `batman-store` | `http://localhost:4000` | `npm run dev -- -p 4000` |
| **WayneTech Dashboard** | `frontend` | `http://localhost:3000` | `npm run dev -- --webpack` |

### 📐 System Architecture & Telemetry Flow

```mermaid
flowchart LR
    U([Store Visitor]) -->|Clicks & Scrolls| S["Batman Storefront<br/>Next.js (Port 4000)<br/>+ tracker.js"]
    S -->|POST Telemetry| A["Analytics API<br/>Express.js (Port 5000)"]
    A -->|Sanitize & Store| DB[(MongoDB)]
    DB -->|Aggregated Metrics| A
    A -->|Query Metrics| D["WayneTech Dashboard<br/>Next.js + Recharts (Port 3000)"]
```

## 💻 Tech Stack

- **Frontend**: Next.js 15, React 19, Tailwind CSS v4, Recharts
- **Backend**: Node.js, Express.js, Mongoose
- **Database**: MongoDB (Atlas/Local)
- **Tracking**: Custom Vanilla JS DOM-walking script (`tracker.js`)

## ✨ Key Features

- **Precision X/Y Coordinate Heatmap**: A highly structured scatter plot that visualizes exact click coordinates on a grid.
- **Page-Specific Filtering**: The Heatmap strictly isolates data by URL to prevent overlapping noise from different pages.
- **Scroll Depth Analysis**: Monitors exactly how far users scroll on each page to gauge engagement.
- **Attention Span Metrics**: Calculates the average duration users spend analyzing specific gadgets (e.g., the Grapple Gun vs. Batarangs).
- **Target Extraction (DOM Walking)**: Intelligently extracts the exact `id`, `class`, or `alt` text of the element a user clicks on to eliminate blind spots.
- **Masterpiece UI**: Built strictly with vanilla Tailwind, featuring deep blacks, tactical reds, micro-animations, and glowing neon accents.

## 🛠️ Getting Started (Local Development)

To spin up the entire ecosystem, run all three applications simultaneously in separate terminals.

### 1. Database Setup
Create a `.env` file inside the `backend` folder with your MongoDB connection string:

```env
MONGODB_URI=your_mongodb_connection_string
```

*(Note: A `.gitignore` file has been provided to keep your `.env` safe from version control.)*

### 2. Booting the Backend API
```bash
cd backend
npm install
node server.js
```
*Runs on http://localhost:5000*

### 3. Booting the Storefront
```bash
cd batman-store
npm install
npm run dev -- -p 4000
```
*Runs on http://localhost:4000*

### 4. Booting the Analytics Dashboard
```bash
cd frontend
npm install
npm run dev -- --webpack
```
*Runs on http://localhost:3000*

## 🗺️ How to Use the Heatmap

The Heatmap Scanner in the WayneTech Dashboard is designed to be **strictly page-specific**.
Because every page has a totally different layout and coordinate grid, overlaying clicks from the entire site into one chart would just create random noise.

To view your telemetry:
1. Navigate the **Batman Store** and interact with elements on different pages (e.g., `/shop`, `/product/batarang-x1`).
2. Go to the **WayneTech Dashboard**.
3. In the **Target Coordinate Area (URL)** input box, type the *exact URL* of the page you want to analyze. For example:
   - `http://localhost:4000/shop`
   - `http://localhost:4000/product/batarang-x1`
4. Click **Execute Scan** to visualize all exact intercepts for that specific page.

## 🔧 Quick Troubleshooting

- **Storefront starts on port 3000 instead of 4000**: Confirm you included `--` before `-p 4000` (`npm run dev -- -p 4000`) so `npm` passes the port flag through to Next.js.
- **No points appear on the Heatmap**: Verify the Analytics API (`backend`) is running, MongoDB is connected, and the URL typed into **Target Coordinate Area (URL)** matches the exact storefront URL without extra trailing slashes.

---

## 👥 Contributors

- [@Count-Freedy](https://github.com/Count-Freedy)
- [@Tokisaki-Kurumi-dev](https://github.com/Tokisaki-Kurumi-dev)

---
*Created for the shadows. Engineered for precision.*
