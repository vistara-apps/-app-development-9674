import React, { useState } from 'react';
import { ArrowLeft, CheckCircle, AlertTriangle, Shield, Trophy } from 'lucide-react';

export function SafetyChecklist({ repair, onComplete, onBack }) {
  const [checklistItems, setChecklistItems] = useState([
    { id: 1, text: 'Power is completely disconnected', checked: false, critical: true },
    { id: 2, text: 'Water supply has been turned off', checked: false, critical: true },
    { id: 3, text: 'All electrical connections are secure', checked: false, critical: true },
    { id: 4, text: 'No loose screws or parts remain', checked: false, critical: false },
    { id: 5, text: 'Door closes and locks properly', checked: false, critical: false },
    { id: 6, text: 'Test cycle completed successfully', checked: false, critical: false }
  ]);
  
  const [showCompletion, setShowCompletion] = useState(false);

  const handleItemCheck = (id) => {
    setChecklistItems(prev => 
      prev.map(item => 
        item.id === id ? { ...item, checked: !item.checked } : item
      )
    );
  };

  const allCriticalChecked = checklistItems
    .filter(item => item.critical)
    .every(item => item.checked);
  
  const allChecked = checklistItems.every(item => item.checked);

  const handleFinishRepair = () => {
    setShowCompletion(true);
    setTimeout(() => {
      onComplete();
    }, 3000);
  };

  if (showCompletion) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-accent/10 via-bg to-primary/10 flex items-center justify-center">
        <div className="text-center p-8">
          <div className="w-24 h-24 bg-accent rounded-full flex items-center justify-center mx-auto mb-6">
            <Trophy className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-text mb-4">Repair Complete! 🎉</h1>
          <p className="text-xl text-textMuted mb-6">You saved approximately $180 vs. hiring a technician</p>
          <div className="bg-white rounded-lg shadow-card p-6 max-w-md mx-auto">
            <h3 className="font-semibold mb-4">Repair Summary</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Time Spent:</span>
                <span className="font-medium">52 minutes</span>
              </div>
              <div className="flex justify-between">
                <span>Parts Cost:</span>
                <span className="font-medium">$70.98</span>
              </div>
              <div className="flex justify-between">
                <span>Tool Rental:</span>
                <span className="font-medium">$5.00</span>
              </div>
              <div className="flex justify-between border-t pt-2 font-semibold">
                <span>Total Cost:</span>
                <span>$75.98</span>
              </div>
              <div className="flex justify-between text-accent">
                <span>Money Saved:</span>
                <span className="font-bold">$180+</span>
              </div>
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
        <div className="flex items-center gap-4 mb-6">
          <button onClick={onBack} className="p-2 hover:bg-white rounded-lg">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-2xl font-bold text-text">Safety Checklist</h1>
        </div>

        {/* Progress */}
        <div className="bg-white rounded-lg shadow-card p-4 mb-6">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center text-white text-sm font-bold">✓</div>
              <span className="text-sm font-medium">Diagnosis</span>
            </div>
            <div className="flex-1 h-0.5 bg-accent"></div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center text-white text-sm font-bold">✓</div>
              <span className="text-sm font-medium">Parts & Tools</span>
            </div>
            <div className="flex-1 h-0.5 bg-accent"></div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center text-white text-sm font-bold">✓</div>
              <span className="text-sm font-medium">Repair</span>
            </div>
            <div className="flex-1 h-0.5 bg-accent"></div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white text-sm font-bold">4</div>
              <span className="text-sm font-medium text-primary">Safety Check</span>
            </div>
          </div>
        </div>

        {/* Safety Warning */}
        <div className="bg-danger/10 border border-danger/20 rounded-lg p-6 mb-6">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-6 h-6 text-danger mt-0.5" />
            <div>
              <h3 className="font-semibold text-danger mb-2">Critical Safety Check Required</h3>
              <p className="text-danger text-sm">
                Before using your appliance, complete this safety checklist to prevent damage, injury, or fire hazards.
                All critical items must be verified.
              </p>
            </div>
          </div>
        </div>

        {/* Checklist */}
        <div className="bg-white rounded-lg shadow-card p-6 mb-6">
          <div className="flex items-center gap-3 mb-6">
            <Shield className="w-6 h-6 text-primary" />
            <h2 className="text-xl font-semibold">Post-Repair Safety Verification</h2>
          </div>

          <div className="space-y-4">
            {checklistItems.map((item) => (
              <div
                key={item.id}
                className={`border rounded-lg p-4 cursor-pointer transition-colors ${
                  item.checked ? 'border-accent bg-accent/5' : 'border-gray-200 hover:border-gray-300'
                }`}
                onClick={() => handleItemCheck(item.id)}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                    item.checked 
                      ? 'border-accent bg-accent text-white' 
                      : 'border-gray-300'
                  }`}>
                    {item.checked && <CheckCircle className="w-4 h-4" />}
                  </div>
                  
                  <div className="flex-1">
                    <div className={`font-medium ${item.checked ? 'text-accent' : 'text-text'}`}>
                      {item.text}
                    </div>
                    {item.critical && (
                      <div className="text-xs text-danger font-medium mt-1">CRITICAL</div>
                    )}
                  </div>

                  {item.critical && (
                    <AlertTriangle className="w-5 h-5 text-warning" />
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Progress */}
          <div className="mt-6 pt-6 border-t">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium">Checklist Progress</span>
              <span className="text-sm text-textMuted">
                {checklistItems.filter(item => item.checked).length} of {checklistItems.length} complete
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-accent h-2 rounded-full transition-all duration-300"
                style={{ width: `${(checklistItems.filter(item => item.checked).length / checklistItems.length) * 100}%` }}
              />
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="bg-white rounded-lg shadow-card p-6">
          {!allCriticalChecked ? (
            <div className="text-center">
              <div className="bg-warning/10 border border-warning/20 rounded-lg p-4 mb-4">
                <p className="text-warning font-medium">
                  Please complete all critical safety checks before finishing the repair.
                </p>
              </div>
              <button
                disabled
                className="bg-gray-300 text-gray-500 px-8 py-3 rounded-lg font-semibold cursor-not-allowed"
              >
                Complete all critical items first
              </button>
            </div>
          ) : allChecked ? (
            <div className="text-center">
              <div className="bg-accent/10 border border-accent/20 rounded-lg p-4 mb-4">
                <p className="text-accent font-medium">
                  🎉 All safety checks complete! Your repair is finished and safe to use.
                </p>
              </div>
              <button
                onClick={handleFinishRepair}
                className="bg-accent text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-600"
              >
                Finish Repair & Save to Dashboard
              </button>
            </div>
          ) : (
            <div className="text-center">
              <div className="bg-primary/10 border border-primary/20 rounded-lg p-4 mb-4">
                <p className="text-primary font-medium">
                  Critical items complete! Finish remaining checks for best safety.
                </p>
              </div>
              <div className="flex gap-4 justify-center">
                <button
                  onClick={handleFinishRepair}
                  className="bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-600"
                >
                  Finish Now
                </button>
                <button
                  onClick={() => {}}
                  className="border border-primary text-primary px-6 py-3 rounded-lg font-semibold hover:bg-primary hover:text-white"
                >
                  Complete All Checks
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}