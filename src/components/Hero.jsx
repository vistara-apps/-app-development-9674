import React from 'react';
import { Camera, Smartphone, Shield, Zap } from 'lucide-react';

export function Hero({ onStartScan, onViewDashboard }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-surface via-bg to-surface">
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-xl">
        <div className="text-center mb-xl">
          <h1 className="text-4xl md:text-6xl font-bold text-text mb-md tracking-tight">
            Point, See, Fix
          </h1>
          <p className="text-xl md:text-2xl text-textMuted mb-lg max-w-3xl mx-auto">
            AR-guided home appliance repairs in seconds. No more guesswork, no expensive repair calls.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-xl">
            <button
              onClick={onStartScan}
              className="w-full sm:w-auto bg-primary text-white px-8 py-4 rounded-lg font-semibold text-lg shadow-card hover:bg-blue-600 transition-colors flex items-center justify-center gap-2"
            >
              <Camera className="w-5 h-5" />
              Start AR Scan
            </button>
            <button
              onClick={onViewDashboard}
              className="w-full sm:w-auto border-2 border-primary text-primary px-8 py-4 rounded-lg font-semibold text-lg hover:bg-primary hover:text-white transition-colors"
            >
              My Appliances
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-xl">
          <div className="bg-white p-6 rounded-lg shadow-card text-center">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Smartphone className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-semibold text-text mb-2">AR Recognition</h3>
            <p className="text-sm text-textMuted">Instantly identify any appliance model and common issues</p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-card text-center">
            <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Shield className="w-6 h-6 text-accent" />
            </div>
            <h3 className="font-semibold text-text mb-2">Step-by-Step</h3>
            <p className="text-sm text-textMuted">Guided repairs with safety warnings and 3D overlays</p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-card text-center">
            <div className="w-12 h-12 bg-warning/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Zap className="w-6 h-6 text-warning" />
            </div>
            <h3 className="font-semibold text-text mb-2">24hr Parts</h3>
            <p className="text-sm text-textMuted">Instant parts sourcing with same-day delivery options</p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-card text-center">
            <div className="w-12 h-12 bg-danger/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Shield className="w-6 h-6 text-danger" />
            </div>
            <h3 className="font-semibold text-text mb-2">Save Money</h3>
            <p className="text-sm text-textMuted">Average savings of $150+ vs calling a repair technician</p>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-overlay p-8 text-center">
          <h2 className="text-2xl font-bold text-text mb-4">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center text-white text-2xl font-bold mb-4">1</div>
              <h3 className="font-semibold mb-2">Scan Device</h3>
              <p className="text-textMuted text-sm">Point your camera at the broken appliance for instant recognition</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center text-white text-2xl font-bold mb-4">2</div>
              <h3 className="font-semibold mb-2">Follow Guide</h3>
              <p className="text-textMuted text-sm">Step-by-step AR overlays show exactly what to do</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-warning rounded-full flex items-center justify-center text-white text-2xl font-bold mb-4">3</div>
              <h3 className="font-semibold mb-2">Get Parts</h3>
              <p className="text-textMuted text-sm">Order exact replacement parts with 24hr delivery</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}