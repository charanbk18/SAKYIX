# SAKYIX - Student Networking Platform

> **Tagline:** "Connect Students. Share Knowledge. Build Futures."

SAKYIX is a premier, modular student networking platform designed to connect students, mentors, and top educational institutions across disciplines (Medical, Engineering, Arts, Sciences, and more).

---

## 🛠️ Technology Stack

- **HTML5 & CSS3** (Vanilla CSS with CSS Variables for colors, fonts, and spacing)
- **Vanilla JavaScript (ES6 Modules)**
- **No backend or heavy frameworks required** — fully static & optimized for GitHub Pages deployment.

---

## 📂 Folder Structure

```
/
├── assets/
│   └── logo.png              # 3D Glossy SAKYIX logo
├── css/
│   └── style.css             # Global design system & CSS variables
├── js/
│   ├── components/
│   │   ├── auth.js           # Login & Registration views (with account types)
│   │   ├── dashboard.js      # Main Dashboard view (KPIs, activities, mentors, discussions)
│   │   ├── sidebar.js        # Left navigation sidebar (20+ items & categories)
│   │   ├── topnav.js         # Top navigation bar (Search, dark mode, profile)
│   │   ├── profile.js        # User profile summary view
│   │   └── comingSoon.js     # Coming soon view for unbuilt modules
│   └── data/
│       └── mockData.js       # Centralized sample data (sidebar items, stats, mentors, lists)
├── index.html                # Single-page entry point
├── metadata.json             # App metadata
└── README.md                 # Documentation
```

---

## 🚀 How to Run Locally

1. Clone or download the repository.
2. Open the project folder in your favorite code editor (VS Code, etc.).
3. Serve the directory using any static file server (e.g., Live Server in VS Code, `npx serve`, or `python3 -m http.server 3000`).
4. Open `http://localhost:3000` in your browser.

---

## 📝 How to Edit & Customize

- **Styles & Colors:** Edit `/css/style.css`. All primary colors (`--primary-blue`, `--dark-navy`, `--background`, etc.) and font settings are defined as CSS variables at the top of the file.
- **Data & Sidebar Links:** Edit `/js/data/mockData.js` to update statistics, sidebar items, recommended mentors, or community discussions.

---

## ➕ How to Add a New Page / Module

1. **Add Sidebar Item:** Open `/js/data/mockData.js` and add your new page item to `sidebarItems` with a unique `id`, `label`, `icon`, and `category`.
2. **Create Component:** Create a new component file inside `/js/components/yourNewPage.js` exporting a render function.
3. **Wire in Router:** Import your component in `/js/main.js` and add a conditional check in `renderMainContent()` for your page `id`.
