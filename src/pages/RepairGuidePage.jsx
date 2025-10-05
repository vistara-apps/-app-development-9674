import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { 
  CheckCircle, 
  Circle, 
  AlertTriangle, 
  Clock, 
  ArrowLeft, 
  ArrowRight,
  ShoppingCart,
  ExternalLink,
  Shield
} from 'lucide-react';

function RepairGuidePage() {
  const { sessionId } = useParams();
  const navigate = useNavigate();
  const { state, actions } = useApp();
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState(new Set());
  const [showSafetyChecklist, setShowSafetyChecklist] = useState(false);

  const session = state.currentSession || state.repairSessions.find(s => s.id === sessionId);

  useEffect(() => {
    if (!session) {
      navigate('/scan');
      return;
    }
    
    // Set current session if not already set
    if (!state.currentSession || state.currentSession.id !== sessionId) {
      actions.setCurrentSession(session);
    }
  }, [session, sessionId, navigate, state.currentSession, actions]);

  if (!session) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-12 text-center">
        <p className="text-textMuted">Loading repair session...</p>
      </div>
    );
  }

  const steps = session.steps || [];
  const currentStepData = steps[currentStep];

  const handleStepComplete = () => {
    const newCompleted = new Set(completedSteps);
    newCompleted.add(currentStep);
    setCompletedSteps(newCompleted);
    
    // Update session progress
    actions.updateRepairSession(session.id, {
      currentStep: currentStep + 1,
      status: currentStep === steps.length - 1 ? 'completed' : 'in_progress'
    });

    if (currentStep === steps.length - 1) {
      setShowSafetyChecklist(true);
    } else {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePreviousStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const mockParts = [
    {
      name: 'Drive Belt Assembly',
      sku: 'WPW10006384',
      price: 24.99,
      vendor: 'amazon',
      delivery: '24hr',
      link: 'https://amazon.com/dp/example'
    },
    {
      name: 'OEM Drive Belt',
      sku: 'WH01X10302',
      price: 28.95,
      vendor: 'local_store',
      delivery: '2hr pickup',
      link: 'https://oreilly.com/example'
    }
  ];

  const safetyChecklist = [
    'Power has been restored safely',
    'All panels are properly secured',
    'No loose wires or connections',
    'Test cycle completed successfully',
    'No unusual noises or vibrations'
  ];

  if (showSafetyChecklist) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-6">
        <div className="step-card">
          <div className="flex items-center space-x-3 mb-6">
            <Shield className="w-8 h-8 text-accent" />
            <div>
              <h2 className="text-xl font-semibold text-text">Safety Checklist</h2>
              <p className="text-textMuted">Verify your repair is complete and safe</p>
            </div>
          </div>

          <div className="space-y-4 mb-6">
            {safetyChecklist.map((item, index) => (
              <label key={index} className="flex items-center space-x-3 cursor-pointer">
                <input type="checkbox" className="w-5 h-5 text-accent rounded" />
                <span className="text-text">{item}</span>
              </label>
            ))}
          </div>

          <button
            onClick={() => navigate('/appliances')}
            className="w-full bg-accent text-white py-3 rounded-md font-semibold hover:bg-green-600 transition-colors"
          >
            Complete Repair
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      {/* Header */}
      <div className="flex items-center space-x-4 mb-6">
        <button
          onClick={() => navigate('/scan')}
          className="p-2 hover:bg-surface rounded-md transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-xl md:text-2xl font-semibold text-text">
            {session.detectedIssue}
          </h1>
          <p className="text-textMuted">
            Step {currentStep + 1} of {steps.length}
          </p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-textMuted">Progress</span>
          <span className="text-sm text-textMuted">
            {Math.round(((currentStep + 1) / steps.length) * 100)}%
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-primary h-2 rounded-full transition-all duration-300"
            style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
          ></div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2">
          {/* Current Step */}
          {currentStepData && (
            <div className="step-card active mb-6">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  {completedSteps.has(currentStep) ? (
                    <CheckCircle className="w-8 h-8 text-accent" />
                  ) : (
                    <Circle className="w-8 h-8 text-primary" />
                  )}
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-text mb-2">
                    {currentStepData.title}
                  </h3>
                  <p className="text-textMuted mb-4">
                    {currentStepData.description}
                  </p>
                  
                  {currentStepData.type === 'safety' && (
                    <div className="safety-alert warning mb-4">
                      <div className="flex items-center space-x-2">
                        <AlertTriangle className="w-5 h-5" />
                        <span className="font-medium">Safety Warning</span>
                      </div>
                      <p className="mt-1">Always disconnect power before proceeding with any repair.</p>
                    </div>
                  )}

                  <div className="flex items-center space-x-4 text-sm text-textMuted mb-4">
                    <div className="flex items-center space-x-1">
                      <Clock className="w-4 h-4" />
                      <span>{currentStepData.duration} min</span>
                    </div>
                    <span className="capitalize">{currentStepData.type}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* AR Overlay Simulation */}
          <div className="ar-viewfinder mb-6">
            <div className="h-48 bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center relative">
              <div className="text-white text-center">
                <div className="w-16 h-16 border-2 border-white rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-2xl font-bold">{currentStep + 1}</span>
                </div>
                <p className="text-sm opacity-75">AR guidance would overlay here</p>
              </div>
              
              {/* Mock AR elements */}
              <div className="absolute top-4 left-4 bg-primary/80 text-white px-2 py-1 rounded text-xs">
                {currentStepData?.title}
              </div>
              <div className="absolute bottom-4 right-4 bg-accent/80 text-white px-2 py-1 rounded text-xs">
                Step {currentStep + 1}/{steps.length}
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex justify-between">
            <button
              onClick={handlePreviousStep}
              disabled={currentStep === 0}
              className="flex items-center space-x-2 px-4 py-2 text-textMuted disabled:opacity-50 disabled:cursor-not-allowed hover:text-text transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Previous</span>
            </button>

            <button
              onClick={handleStepComplete}
              className="bg-primary text-white px-6 py-2 rounded-md font-semibold hover:bg-blue-600 transition-colors flex items-center space-x-2"
            >
              <span>
                {currentStep === steps.length - 1 ? 'Complete Step' : 'Next Step'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Required Parts */}
          <div className="step-card">
            <h3 className="text-lg font-semibold text-text mb-4 flex items-center space-x-2">
              <ShoppingCart className="w-5 h-5" />
              <span>Required Parts</span>
            </h3>
            
            <div className="space-y-3">
              {mockParts.map((part, index) => (
                <div key={index} className={`part-card ${index === 0 ? 'recommended' : ''}`}>
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-medium text-text text-sm">{part.name}</h4>
                    <span className="text-lg font-bold text-text">${part.price}</span>
                  </div>
                  <p className="text-xs text-textMuted mb-2">SKU: {part.sku}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs bg-warning/10 text-warning px-2 py-1 rounded">
                      {part.delivery}
                    </span>
                    <a
                      href={part.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:text-blue-600 transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Step Overview */}
          <div className="step-card">
            <h3 className="text-lg font-semibold text-text mb-4">All Steps</h3>
            <div className="space-y-2">
              {steps.map((step, index) => (
                <div
                  key={index}
                  className={`flex items-center space-x-3 p-2 rounded-md cursor-pointer transition-colors ${
                    index === currentStep
                      ? 'bg-primary/10 text-primary'
                      : completedSteps.has(index)
                      ? 'bg-accent/10 text-accent'
                      : 'text-textMuted hover:bg-surface'
                  }`}
                  onClick={() => setCurrentStep(index)}
                >
                  {completedSteps.has(index) ? (
                    <CheckCircle className="w-4 h-4" />
                  ) : (
                    <Circle className="w-4 h-4" />
                  )}
                  <span className="text-sm">{step.title}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RepairGuidePage;