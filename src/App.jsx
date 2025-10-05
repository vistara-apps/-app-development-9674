import React, { useState } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { usePaymentContext } from './hooks/usePaymentContext';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ARScanner } from './components/ARScanner';
import { Dashboard } from './components/Dashboard';
import { RepairGuide } from './components/RepairGuide';
import { PartsSourcer } from './components/PartsSourcer';
import { ToolFinder } from './components/ToolFinder';
import { SafetyChecklist } from './components/SafetyChecklist';

export default function App() {
  const [currentView, setCurrentView] = useState('home'); // home, scanner, dashboard, guide, parts, tools, safety
  const [detectedAppliance, setDetectedAppliance] = useState(null);
  const [currentRepair, setCurrentRepair] = useState(null);
  const [userAppliances, setUserAppliances] = useState([
    {
      id: '1',
      brand: 'Whirlpool',
      model: 'WTW5000DW',
      category: 'washer',
      image: '/api/placeholder/300/200',
      lastRepair: '2024-01-15',
      warrantyExpires: '2025-06-01'
    }
  ]);

  const handleApplianceDetected = (appliance) => {
    setDetectedAppliance(appliance);
    setCurrentView('guide');
  };

  const handleStartRepair = (repairData) => {
    setCurrentRepair(repairData);
  };

  const handleBackToHome = () => {
    setCurrentView('home');
    setDetectedAppliance(null);
    setCurrentRepair(null);
  };

  const renderCurrentView = () => {
    switch (currentView) {
      case 'scanner':
        return <ARScanner onApplianceDetected={handleApplianceDetected} onBack={() => setCurrentView('home')} />;
      case 'dashboard':
        return <Dashboard appliances={userAppliances} onBack={() => setCurrentView('home')} onSelectAppliance={handleApplianceDetected} />;
      case 'guide':
        return <RepairGuide appliance={detectedAppliance} onStartRepair={handleStartRepair} onBack={handleBackToHome} onNext={() => setCurrentView('parts')} />;
      case 'parts':
        return <PartsSourcer appliance={detectedAppliance} repair={currentRepair} onNext={() => setCurrentView('tools')} onBack={() => setCurrentView('guide')} />;
      case 'tools':
        return <ToolFinder repair={currentRepair} onNext={() => setCurrentView('safety')} onBack={() => setCurrentView('parts')} />;
      case 'safety':
        return <SafetyChecklist repair={currentRepair} onComplete={handleBackToHome} onBack={() => setCurrentView('tools')} />;
      default:
        return <Hero onStartScan={() => setCurrentView('scanner')} onViewDashboard={() => setCurrentView('dashboard')} />;
    }
  };

  return (
    <div className="min-h-screen bg-bg">
      <Header />
      <main className="pt-16">
        {renderCurrentView()}
      </main>
    </div>
  );
}