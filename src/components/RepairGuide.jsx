import React, { useState } from 'react';
import { ArrowLeft, Lock, Play, Clock, AlertTriangle, CheckCircle, Star } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

export function RepairGuide({ appliance, onStartRepair, onBack, onNext }) {
  const [isPaid, setIsPaid] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState(new Set());
  const { createSession } = usePaymentContext();

  const repairGuide = {
    title: 'Drum Not Spinning - Bearing Replacement',
    difficulty: 'Medium',
    estimatedTime: '45-60 minutes',
    price: 2.99,
    tools: ['Phillips screwdriver', 'Socket wrench set', 'Multimeter', 'Work gloves'],
    parts: ['Drum bearing assembly', 'Rubber seal'],
    safetyWarnings: [
      'Disconnect power before starting',
      'Water may spill during disassembly',
      'Heavy parts - use proper lifting technique'
    ],
    steps: [
      {
        id: 1,
        title: 'Safety Preparation',
        description: 'Disconnect power and water supply. Put on safety equipment.',
        duration: '5 min',
        critical: true
      },
      {
        id: 2,
        title: 'Remove Front Panel',
        description: 'Unscrew 6 Phillips screws around the front panel perimeter.',
        duration: '8 min',
        critical: false
      },
      {
        id: 3,
        title: 'Disconnect Wiring',
        description: 'Carefully disconnect the door lock and control panel wiring.',
        duration: '10 min',
        critical: true
      },
      {
        id: 4,
        title: 'Remove Drum Assembly',
        description: 'Lift out the drum assembly. This part is heavy (35 lbs).',
        duration: '15 min',
        critical: false
      },
      {
        id: 5,
        title: 'Replace Bearing',
        description: 'Remove old bearing and install new one with proper alignment.',
        duration: '20 min',
        critical: true
      },
      {
        id: 6,
        title: 'Reassemble',
        description: 'Reverse the disassembly process, ensuring all connections are secure.',
        duration: '25 min',
        critical: false
      }
    ]
  };

  const handlePayment = async () => {
    setIsLoading(true);
    try {
      await createSession('$2.99');
      setIsPaid(true);
      onStartRepair({
        guideId: 'repair-1',
        appliance,
        guide: repairGuide,
        startedAt: new Date().toISOString()
      });
    } catch (error) {
      console.error('Payment failed:', error);
      // For demo purposes, allow access anyway
      setIsPaid(true);
      onStartRepair({
        guideId: 'repair-1',
        appliance,
        guide: repairGuide,
        startedAt: new Date().toISOString()
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleStepComplete = (stepIndex) => {
    const newCompleted = new Set(completedSteps);
    newCompleted.add(stepIndex);
    setCompletedSteps(newCompleted);
    
    if (stepIndex < repairGuide.steps.length - 1) {
      setCurrentStep(stepIndex + 1);
    }
  };

  const progress = (completedSteps.size / repairGuide.steps.length) * 100;

  if (!isPaid) {
    return (
      <div className="min-h-screen bg-surface">
        <div className="max-w-4xl mx-auto px-4 md:px-6 py-6">
          {/* Header */}
          <div className="flex items-center gap-4 mb-6">
            <button onClick={onBack} className="p-2 hover:bg-white rounded-lg">
              <ArrowLeft className="w-6 h-6" />
            </button>
            <h1 className="text-2xl font-bold text-text">Repair Guide</h1>
          </div>

          {/* Device Info */}
          <div className="bg-white rounded-lg shadow-card p-6 mb-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center">
                <img src={appliance?.image || '/api/placeholder/64/64'} alt="" className="w-12 h-12 object-cover rounded" />
              </div>
              <div>
                <h2 className="text-xl font-semibold">{appliance?.brand} {appliance?.model}</h2>
                <p className="text-textMuted">{appliance?.category}</p>
              </div>
            </div>
          </div>

          {/* Guide Preview */}
          <div className="bg-white rounded-lg shadow-card p-6 mb-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-2xl font-bold">{repairGuide.title}</h3>
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 text-warning fill-current" />
                <span className="font-semibold">4.8</span>
                <span className="text-textMuted">(127 reviews)</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-warning" />
                <span className="text-textMuted">Difficulty: {repairGuide.difficulty}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-primary" />
                <span className="text-textMuted">{repairGuide.estimatedTime}</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-accent" />
                <span className="text-textMuted">{repairGuide.steps.length} steps</span>
              </div>
            </div>

            {/* Safety Warnings */}
            <div className="bg-danger/10 border border-danger/20 rounded-lg p-4 mb-6">
              <h4 className="font-semibold text-danger mb-2 flex items-center gap-2">
                <AlertTriangle className="w-5 h-5" />
                Safety Warnings
              </h4>
              <ul className="text-sm space-y-1">
                {repairGuide.safetyWarnings.map((warning, index) => (
                  <li key={index} className="text-danger">• {warning}</li>
                ))}
              </ul>
            </div>

            {/* Required Items */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <h4 className="font-semibold mb-3">Required Tools</h4>
                <ul className="space-y-2">
                  {repairGuide.tools.map((tool, index) => (
                    <li key={index} className="flex items-center gap-2 text-sm">
                      <div className="w-2 h-2 bg-primary rounded-full" />
                      {tool}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-3">Required Parts</h4>
                <ul className="space-y-2">
                  {repairGuide.parts.map((part, index) => (
                    <li key={index} className="flex items-center gap-2 text-sm">
                      <div className="w-2 h-2 bg-accent rounded-full" />
                      {part}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Paywall */}
            <div className="border-t pt-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h4 className="text-lg font-semibold">Unlock Complete Guide</h4>
                  <p className="text-textMuted">Get step-by-step AR overlays and save $150+ vs technician</p>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-text">${repairGuide.price}</div>
                  <div className="text-sm text-textMuted">one-time purchase</div>
                </div>
              </div>
              
              <button
                onClick={handlePayment}
                disabled={isLoading}
                className="w-full bg-primary text-white py-4 rounded-lg font-semibold text-lg disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    <Lock className="w-5 h-5" />
                    Unlock Guide - ${repairGuide.price}
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface">
      <div className="max-w-4xl mx-auto px-4 md:px-6 py-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <button onClick={onBack} className="p-2 hover:bg-white rounded-lg">
              <ArrowLeft className="w-6 h-6" />
            </button>
            <h1 className="text-2xl font-bold text-text">Active Repair</h1>
          </div>
          <div className="text-right">
            <div className="text-sm text-textMuted">Progress</div>
            <div className="text-lg font-semibold">{Math.round(progress)}%</div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="bg-white rounded-lg shadow-card p-4 mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium">Repair Progress</span>
            <span className="text-sm text-textMuted">{completedSteps.size} of {repairGuide.steps.length} steps</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-accent h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Current Step */}
        <div className="bg-white rounded-lg shadow-card p-6 mb-6">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold text-lg">
              {currentStep + 1}
            </div>
            <div>
              <h3 className="text-xl font-semibold">{repairGuide.steps[currentStep].title}</h3>
              <p className="text-textMuted">{repairGuide.steps[currentStep].duration}</p>
            </div>
            {repairGuide.steps[currentStep].critical && (
              <div className="bg-danger/10 px-3 py-1 rounded-full">
                <span className="text-danger text-sm font-medium">Critical</span>
              </div>
            )}
          </div>

          <p className="text-text mb-6">{repairGuide.steps[currentStep].description}</p>

          {/* AR View Simulation */}
          <div className="bg-black rounded-lg aspect-video mb-6 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20">
              <div className="absolute inset-4 border-2 border-white/50 rounded-lg">
                <div className="flex items-center justify-center h-full text-white text-center">
                  <div>
                    <Play className="w-12 h-12 mx-auto mb-2 opacity-75" />
                    <p className="text-lg font-semibold">AR Overlay Active</p>
                    <p className="text-sm opacity-75">3D guidance showing exactly where to work</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex gap-4">
            {completedSteps.has(currentStep) ? (
              <div className="flex-1 bg-accent/10 text-accent px-6 py-3 rounded-lg font-semibold flex items-center justify-center gap-2">
                <CheckCircle className="w-5 h-5" />
                Step Completed
              </div>
            ) : (
              <button
                onClick={() => handleStepComplete(currentStep)}
                className="flex-1 bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-600"
              >
                Mark as Complete
              </button>
            )}
            
            {progress === 100 && (
              <button
                onClick={onNext}
                className="bg-accent text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-600"
              >
                Order Parts
              </button>
            )}
          </div>
        </div>

        {/* All Steps */}
        <div className="bg-white rounded-lg shadow-card p-6">
          <h3 className="text-lg font-semibold mb-4">All Steps</h3>
          <div className="space-y-3">
            {repairGuide.steps.map((step, index) => (
              <div
                key={step.id}
                className={`flex items-center gap-4 p-3 rounded-lg cursor-pointer transition-colors ${
                  index === currentStep ? 'bg-primary/10 border border-primary/20' :
                  completedSteps.has(index) ? 'bg-accent/10' : 'hover:bg-gray-50'
                }`}
                onClick={() => setCurrentStep(index)}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                  completedSteps.has(index) ? 'bg-accent text-white' :
                  index === currentStep ? 'bg-primary text-white' : 'bg-gray-200'
                }`}>
                  {completedSteps.has(index) ? <CheckCircle className="w-4 h-4" /> : index + 1}
                </div>
                <div className="flex-1">
                  <div className="font-medium">{step.title}</div>
                  <div className="text-sm text-textMuted">{step.duration}</div>
                </div>
                {step.critical && (
                  <AlertTriangle className="w-4 h-4 text-warning" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}