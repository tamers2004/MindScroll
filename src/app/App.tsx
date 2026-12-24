import { useEffect } from 'react';
import {
  HashRouter,
  Navigate,
  Outlet,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom';
import { AppProvider, useApp } from '../store/AppContext';
import { AppShell } from '../components/layout/AppShell';
import { OnboardingPage } from '../pages/OnboardingPage';
import { HomePage } from '../pages/HomePage';
import { DiscoverPage } from '../pages/DiscoverPage';
import { GenrePage } from '../pages/GenrePage';
import { BookPage } from '../pages/BookPage';
import { LibraryPage } from '../pages/LibraryPage';
import { ProgressPage } from '../pages/ProgressPage';
import { SettingsPage } from '../pages/SettingsPage';
import { NotFoundPage } from '../pages/NotFoundPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    // Jump instantly even though the stylesheet enables smooth scrolling.
    const root = document.documentElement;
    const previous = root.style.scrollBehavior;
    root.style.scrollBehavior = 'auto';
    window.scrollTo(0, 0);
    root.style.scrollBehavior = previous;
  }, [pathname]);
  return null;
}

function RequireOnboarding() {
  const { state } = useApp();
  if (!state.onboarded) {
    return <Navigate to="/onboarding" replace />;
  }
  return <Outlet />;
}

export default function App() {
  return (
    <AppProvider>
      <HashRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/onboarding" element={<OnboardingPage />} />
          <Route element={<RequireOnboarding />}>
            <Route element={<AppShell />}>
              <Route index element={<HomePage />} />
              <Route path="/discover" element={<DiscoverPage />} />
              <Route path="/genre/:slug" element={<GenrePage />} />
              <Route path="/book/:id" element={<BookPage />} />
              <Route path="/library" element={<LibraryPage />} />
              <Route path="/progress" element={<ProgressPage />} />
              <Route path="/settings" element={<SettingsPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Route>
          </Route>
        </Routes>
      </HashRouter>
    </AppProvider>
  );
}
