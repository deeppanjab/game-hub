# 🎮 Game Discovery App

A responsive game discovery web application that lets users browse, search, and filter thousands of video games using the [RAWG Video Games Database API](https://rawg.io/apidocs). Built while following Mosh Hamedani's React course, with additional custom theming and enhancements.

![React](https://img.shields.io/badge/React-19-blue?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Chakra UI](https://img.shields.io/badge/Chakra%20UI-v3-teal?logo=chakraui)
![Vite](https://img.shields.io/badge/Vite-Build%20Tool-yellow?logo=vite)

## ✨ Features

- 🔍 **Search** games by title
- 🎯 **Filter** by genre and platform
- 📊 **Sort** by relevance, release date, popularity, name, and average rating
- ⭐ Metacritic score badges and rating emoji indicators
- 🌗 **Dark mode** support with a custom color theme
- 📱 Fully responsive layout (mobile, tablet, desktop)
- ⚡ Infinite data fetching with React Query

## 🛠️ Tech Stack

- **React 19** + **TypeScript** — component architecture and type safety
- **Chakra UI v3** — accessible, themeable component library
- **React Query (TanStack Query)** — data fetching, caching, and pagination
- **Axios** — API requests
- **RAWG API** — game data source
- **Vite** — fast build tooling and dev server

## 📸 Preview

*(Add a screenshot or GIF of the app here)*

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- A free [RAWG API key](https://rawg.io/apidocs)

### Installation

```bash
# Clone the repository
git clone https://github.com/deeppanjab/<repo-name>.git
cd <repo-name>

# Install dependencies
npm install

# Add your RAWG API key
echo "VITE_API_KEY=your_rawg_api_key_here" > .env

# Run the dev server
npm run dev
```

The app will be available at `http://localhost:5173`.

## 📂 Project Structure

```
src/
├── components/     # UI components (GameCard, GameGrid, Navbar, selectors, etc.)
├── hooks/          # Custom hooks for data fetching (useGames, useGenres, usePlatforms)
├── services/       # API client and helper services
├── theme.ts        # Custom Chakra UI theme (colors, tokens, dark mode)
└── App.tsx         # Root layout and state management
```

## 🎨 Theming

This project uses a custom Chakra UI v3 theme with a hand-picked gray color scale and semantic tokens for consistent light/dark mode styling across components (backgrounds, panels, borders).

## 📚 Credits

- Built following [Mosh Hamedani's React Course](https://codewithmosh.com/)
- Game data provided by [RAWG.io](https://rawg.io/)

## 📄 License

This project is for educational/portfolio purposes.