# Copilot Academy 🎓

**Interactive learning platform for GitHub Copilot** — master every feature through hands-on, step-by-step courses.

> 10 courses · 47 lessons · Free & open · Hosted on GitHub Pages

## 🚀 Courses

| Course | Difficulty | Duration |
|--------|-----------|----------|
| 🚀 Getting Started with Copilot | Beginner | 30 min |
| 💬 Copilot Chat Mastery | Beginner | 45 min |
| 🤖 Agent Mode | Intermediate | 40 min |
| ⚡ Copilot Coding Agent | Intermediate | 50 min |
| ⌨️ Copilot CLI | Intermediate | 45 min |
| 🧩 Extensions & Custom Agents | Intermediate | 35 min |
| 🔌 MCP Servers | Advanced | 50 min |
| 🔍 Code Review with Copilot | Intermediate | 35 min |
| 🏗️ Copilot Workspace | Advanced | 45 min |
| 🎓 Advanced Tips & Best Practices | Advanced | 40 min |

## 🛠 Local Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📦 Tech Stack

- **React 18** + TypeScript
- **Vite 5** for fast builds
- **React Router v6** (HashRouter for GitHub Pages)
- **Prism.js** for syntax highlighting
- **CSS Modules** with GitHub Primer-inspired design tokens
- **localStorage** for progress tracking

## 🚢 Deployment

The site auto-deploys to GitHub Pages on push to `main` via GitHub Actions.

To deploy manually:
1. Push to the `main` branch
2. Go to repo Settings → Pages → Source: GitHub Actions
3. The workflow will build and deploy automatically

## 📄 License

MIT
