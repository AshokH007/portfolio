# Ashok Hiremath - Premium Personal Portfolio & ATS Resume

A premium, modern, and highly interactive developer portfolio website built for **Ashok Hiremath**, featuring deep-space dark modes, custom canvas particle animations, responsive grid overlays, and a print-ready ATS-friendly resume export tool.

## 🚀 Live Demo & Hosting

The application is configured to deploy seamlessly as a Static Site on [Render](https://render.com) using the included `render.yaml` spec.

- **Build Command**: `npm run build`
- **Publish Directory**: `dist`

---

## 🛠️ Technology Stack

- **Core Framework**: React.js + TypeScript + Vite
- **Styling System**: Tailwind CSS v4 + Vanilla CSS transitions
- **Animations**: Framer Motion
- **Icon Set**: Lucide React
- **Resume Compiler**: PDFKit (CommonJS compilation script)

---

## ✨ Features Implemented

1. **Futuristic Preloader**: Spinning loading rings with status text updates before landing on the page.
2. **Interactive Background Canvas**: Performant HTML5 canvas particle networks that drift and connect, responding to mouse coordinates.
3. **Smooth Cursor Follower**: custom circular follower that scales and glows on interactive tags.
4. **ATS-Friendly Resume Compiler**: 
   - A server-side script compiles Ashok's complete professional summary, technical stacks, projects, and credentials into a native PDF at `public/resume.pdf` using `pdfkit`.
   - An in-app **Interactive Resume Viewer** modal that formats the layout for print and PDF output via `@media print` queries.
5. **Categorized Project Filter**: Filterable grid ("All", "AI & ML", "Full-Stack", "Software") displaying 7 featured client and academic projects.
6. **Statistics counter**: Count-up animation that fires when scrolled into view.
7. **Contact validations**: Interactive form validations with mock API delays and confirmation toasts.
8. **Responsive layouts**: Optimized grid frameworks supporting Mobile, Tablet, and Desktop resolutions.

---

## 📦 Local Installation & Scripts

### 1. Clone the repository
```bash
git clone https://github.com/AshokH007/portfolio.git
cd portfolio
```

### 2. Install dependencies
```bash
npm install
```

### 3. Generate the ATS PDF Resume asset
Runs the server-side PDF compiler script to generate/update the downloadable CV.
```bash
node scripts/generate_resume.cjs
```

### 4. Run development server
```bash
npm run dev
```

### 5. Build for production
```bash
npm run build
```
