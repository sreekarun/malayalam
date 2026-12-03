import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import './styles/base.css';
import './styles/layout.css';
import './styles/home.css';
import './styles/lesson.css';
import './styles/games.css';
import './styles/alphabet.css';
import './styles/trace.css';
import './styles/story.css';
import './styles/elephant.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
