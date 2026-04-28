import { HashRouter, Link, Route, Routes } from 'react-router-dom';
import HomePage from './pages/HomePage';
import CoursePage from './pages/CoursePage';
import LessonPage from './pages/LessonPage';
import DashboardPage from './pages/DashboardPage';

export default function App() {
  return (
    <HashRouter>
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <header
          style={{
            borderBottom: '1px solid var(--color-border-muted)',
            background: 'var(--color-bg-default)',
          }}
        >
          <div
            className="container"
            style={{
              minHeight: 'var(--header-height)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 'var(--space-4)',
            }}
          >
            <Link
              to="/"
              style={{
                fontWeight: 'var(--font-weight-bold)',
                color: 'var(--color-fg-default)',
                textDecoration: 'none',
              }}
            >
              Copilot Academy Research Hub
            </Link>
            <nav style={{ display: 'flex', gap: 'var(--space-4)', flexWrap: 'wrap' }}>
              <Link to="/">Report</Link>
              <Link to="/dashboard">Progress</Link>
            </nav>
          </div>
        </header>
        <main style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/course/:courseId" element={<CoursePage />} />
            <Route path="/course/:courseId/lesson/:lessonId" element={<LessonPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
          </Routes>
        </main>
        <footer
          style={{
            borderTop: '1px solid var(--color-border-muted)',
            padding: 'var(--space-5) 0',
            marginTop: 'var(--space-8)',
          }}
        >
          <div className="container" style={{ color: 'var(--color-fg-muted)', fontSize: 'var(--font-size-sm)' }}>
            GitHub Copilot learning platform market research, presented as a structured course report.
          </div>
        </footer>
      </div>
    </HashRouter>
  );
}
