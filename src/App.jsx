import React, { useEffect } from 'react';
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom';
import { AppStateProvider } from './context/AppStateContext';
import { HomePage } from './pages/HomePage';
import { FindARidePage } from './pages/FindARidePage';
import { RideDetailsPage } from './pages/RideDetailsPage';
import { PublishRidePage } from './pages/PublishRidePage';
import { BusTravelPage } from './pages/BusTravelPage';
import { AboutPage } from './pages/AboutPage';
import { HelpSafetyPage } from './pages/HelpSafetyPage';
import { LogInPage } from './pages/LogInPage';
import { SignUpPage } from './pages/SignUpPage';
import { UserAccountPage } from './pages/UserAccountPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export function App() {
  return (
    <AppStateProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/find-a-ride" element={<FindARidePage />} />
          <Route path="/ride/:id" element={<RideDetailsPage />} />
          <Route path="/ride" element={<Navigate to="/ride/1" replace />} />
          <Route path="/publish-a-ride" element={<PublishRidePage />} />
          <Route path="/bus" element={<BusTravelPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/help-and-safety" element={<HelpSafetyPage />} />
          <Route path="/log-in" element={<LogInPage />} />
          <Route path="/sign-up" element={<SignUpPage />} />
          <Route path="/account" element={<UserAccountPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AppStateProvider>
  );
}

export default App;
