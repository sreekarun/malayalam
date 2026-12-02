import { useEffect } from 'react';
import { HashRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { stopSpeaking } from './lib/speech';
import { AlphabetPage } from './pages/AlphabetPage';
import { GamePage } from './pages/GamePage';
import { GamesPage } from './pages/GamesPage';
import { HomePage } from './pages/HomePage';
import { LessonPage } from './pages/LessonPage';
import { StoryPage } from './pages/StoryPage';
import { TracePage } from './pages/TracePage';
import { AppStateProvider } from './state/AppState';
import { ToastProvider } from './state/Toast';

/** Scroll to top and stop any speech when the page changes. */
function OnNavigate() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    stopSpeaking();
  }, [pathname]);
  return null;
}

export function App() {
  return (
    <AppStateProvider>
      <ToastProvider>
        {/* Hash URLs (#/lesson/1) work on GitHub Pages and from a plain folder without server rewrites. */}
        <HashRouter>
          <OnNavigate />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/lesson/:id" element={<LessonPage />} />
            <Route path="/story/:id" element={<StoryPage />} />
            <Route path="/games" element={<GamesPage />} />
            <Route path="/game/:kind/:scope" element={<GamePage />} />
            <Route path="/alphabet" element={<AlphabetPage />} />
            <Route path="/trace/:set/:index" element={<TracePage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </HashRouter>
      </ToastProvider>
    </AppStateProvider>
  );
}
