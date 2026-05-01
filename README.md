<div align="center">
<img width="1200" height="475" alt="CineStream Banner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# CineStream 🎬

A high-performance cinematic movie browsing platform built with **React 19**, **Vite**, and **Tailwind CSS v4**. Features a sleek Netflix-inspired dark aesthetic with smooth animations powered by Motion.

## ✨ Features

- 🎥 Browse trending, popular, and top-rated movies
- 🔍 Real-time search by title or genre
- 🎬 Detailed movie pages with cast, synopsis, and similar titles
- 👤 User account page with watchlist and history
- 📱 Fully responsive — mobile, tablet, and desktop

## 🚀 Run Locally

**Prerequisites:** Node.js 18+

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   ```bash
   cp .env.example .env.local
   # Fill in your TMDB_API_KEY (optional — app works with local data out of the box)
   ```

3. **Start the dev server:**
   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🛠 Tech Stack

| Tool | Purpose |
|---|---|
| React 19 | UI framework |
| Vite 6 | Build tool & dev server |
| Tailwind CSS v4 | Utility-first styling |
| React Router v7 | Client-side routing |
| Motion | Animations |
| Lucide React | Icon library |

## 📁 Project Structure

```
src/
├── components/       # Reusable UI components
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── HeroBanner.jsx
│   ├── MovieCard.jsx
│   └── MovieGrid.jsx
├── pages/            # Route-level page components
│   ├── Home.jsx
│   ├── Movies.jsx
│   ├── MovieDetail.jsx
│   ├── Search.jsx
│   └── Account.jsx
└── data/
    └── movies.js     # Local movie dataset
```

## 📄 License

MIT © CineStream
