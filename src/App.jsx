import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import ARScannerPage from './pages/ARScannerPage';
import RepairGuidePage from './pages/RepairGuidePage';
import AppliancesPage from './pages/AppliancesPage';
import { AppProvider } from './context/AppContext';

function App() {
  return (
    <AppProvider>
      <Router>
        <div className="min-h-screen bg-surface">
          <Header />
          <main className="pb-20">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/scan" element={<ARScannerPage />} />
              <Route path="/repair/:sessionId" element={<RepairGuidePage />} />
              <Route path="/appliances" element={<AppliancesPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
        </div>
      </Router>
    </AppProvider>
  );
}

export default App;