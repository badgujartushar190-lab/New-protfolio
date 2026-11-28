import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { HomePage } from './pages/HomePage';
import { CategoryGalleryPage } from './pages/CategoryGalleryPage';
import { PrivateDashboardPage } from './pages/admin/PrivateDashboardPage';

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Portfolio Homepage */}
        <Route path="/" element={<HomePage />} />

        {/* Dedicated Category Video Gallery Views */}
        <Route path="/portfolio/:categorySlug" element={<CategoryGalleryPage />} />
        <Route path="/category/:categorySlug" element={<CategoryGalleryPage />} />
        <Route path="/portfolio" element={<Navigate to="/portfolio/wedding-event-films" replace />} />
        <Route path="/category" element={<Navigate to="/portfolio/wedding-event-films" replace />} />

        {/* Private Admin Dashboard at /my-control */}
        <Route path="/my-control" element={<PrivateDashboardPage />} />

        {/* Redirect any legacy admin URLs directly to private /my-control */}
        <Route path="/admin" element={<Navigate to="/my-control" replace />} />
        <Route path="/admin/login" element={<Navigate to="/my-control" replace />} />

        {/* Fallback to Home */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
