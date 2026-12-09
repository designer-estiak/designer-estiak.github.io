/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { PortfolioProvider } from './context/PortfolioContext';
import { SmoothScroll } from './components/animations/SmoothScroll';
import { SeoManager } from './components/seo/SeoManager';
import { AdminPage } from './pages/Admin/AdminPage';
import { HomePage } from './pages/Home/HomePage';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <PortfolioProvider>
        <HashRouter>
          <SmoothScroll />
          <SeoManager />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </HashRouter>
      </PortfolioProvider>
    </MotionConfig>
  );
}
