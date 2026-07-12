# Triumphant Royal Generation Christian Centre (TRG)

A premium, modern single-page web portal designed for **Triumphant Royal Generation Christian Centre (Lagos, Nigeria)**. Built with React and Vite, the platform features high-performance smooth-scrolling navigation, custom vector brand marks, fluid layouts, interactive fellowship snapshots, responsive styling, and custom entrance loading effects.

## 🌟 Key Features

- **Single-Page Smooth Scrolling**: Fast, intuitive navigation that rolls the user seamlessly to specific sections (About Us, Vision, Leadership, Service Schedule, Departments, Contact).
- **Option B (Modern Premium Design)**: The default layout styled with a dark default theme, responsive grids, custom Outfit typography, glassmorphism, golden accents, and canvas cursor sparkles.
- **Option A (Classic Layout)**: Fully preserved within the repository source directory (`src/optionA/`) as a reference codebase.
- **Unified Shepherding Profile**: A joint leadership layout featuring the couple's picture (`pastors.jpg`) alongside their bios.
- **Custom Vector Branding**: Zero external font or image dependencies for primary logos; custom gold cross SVGs are embedded directly for brand marks and the browser tab favicon.
- **Coming Soon Gates**: trans-lucent modal overlays that dynamically restrict unfinished sections (Sermons, Online Giving) while keeping users engaged.
- **Dynamic Contact Actions**: Interactive direct phone links (`tel:`), pre-filled email links (`mailto:`), and directions to the Ojokoro, Lagos tabernacle maps.

## 🛠️ Technology Stack

- **Framework**: React 18 / Vite 8
- **Styling**: Vanilla CSS with PostCSS & Tailwind v4 compiler
- **Animations**: Framer Motion
- **Icons**: Lucide React / Custom Inline SVGs
- **Build Tool**: Vite Production Bundler (1.25s compile time, ~300kb total client assets)

## 📁 Project Structure

```text
super-church-website/
├── public/
│   ├── favicon.svg      # Custom Gold Cross favicon brand mark
│   └── pastors.jpg      # Joint image of Pastor & Pastor Mrs. Nwachukwu
├── src/
│   ├── components/      # Refactored Option B Component Library
│   │   ├── effects/     # Loading screens & cursor glitter
│   │   ├── sections/    # Modular section layouts (Living Scripture, etc.)
│   │   └── Home.jsx     # Main single-page scroll layout template
│   ├── constants/       # Global constants (Lagos contact info, data schemas)
│   ├── optionA/         # Original Option A source code files (Option A - Classic)
│   ├── App.jsx          # Entry router, navbar scroll controllers, & popup modal state
│   ├── App.css          # Main stylesheet for Option B visual tokens
│   ├── index.css        # Global CSS resets & responsive variables
│   └── main.jsx         # Vite entry script
├── vite.config.js       # Vite configuration (runs on port 5175)
└── tailwind.config.js   # Tailwind legacy config with preflight checks disabled
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm (v9 or higher)

### Setup & Run

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Run Development Server**:
   ```bash
   npm run dev
   ```
   Open your browser and navigate to `http://localhost:5175`.

3. **Build for Production**:
   ```bash
   npm run build
   ```

4. **Preview Production Build**:
   ```bash
   npm run preview
   ```
