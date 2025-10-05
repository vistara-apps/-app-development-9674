import React, { useState } from 'react';
import { X, CreditCard, Shield, Clock, Wrench } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

function PaymentModal({ isOpen, onClose, repairGuide, deviceInfo, onPaymentSuccess }) {
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState(null);
  const { createSession } = usePaymentContext();

  if (!isOpen) return null;

  const handlePayment = async () => {
    setIsProcessing(true);
    setError(null);

    try {
      // Convert price to crypto amount format
      const cryptoAmount = `$${repairGuide.price.toFixed(3)}`;
      await createSession(cryptoAmount);
      
      // Simulate payment processing
      setTimeout(() => {
        setIsProcessing(false);
        onPaymentSuccess();
      }, 2000);
    } catch (err) {
      setError(err.message);
      setIsProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-xl font-semibold text-text">Unlock Repair Guide</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-surface rounded-md transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Device Info */}
          <div className="bg-surface rounded-md p-4 mb-6">
            <h3 className="font-medium text-text mb-2">
              {deviceInfo.brand} {deviceInfo.model}
            </h3>
            <p className="text-sm text-textMuted">
              Issue: {deviceInfo.commonIssues[0]}
            </p>
          </div>

          {/* Guide Details */}
          <div className="space-y-4 mb-6">
            <div className="flex items-center space-x-3">
              <Clock className="w-5 h-5 text-primary" />
              <span className="text-sm text-text">
                Estimated time: {repairGuide.estimatedTime} minutes
              </span>
            </div>
            <div className="flex items-center space-x-3">
              <Wrench className="w-5 h-5 text-primary" />
              <span className="text-sm text-text">
                Difficulty: {repairGuide.difficulty}
              </span>
            </div>
            <div className="flex items-center space-x-3">
              <Shield className="w-5 h-5 text-primary" />
              <span className="text-sm text-text">
                Includes safety warnings and checklists
              </span>
            </div>
          </div>

          {/* Pricing */}
          <div className="bg-primary/5 rounded-md p-4 mb-6">
            <div className="flex items-center justify-between">
              <span className="text-text">Repair Guide Access</span>
              <span className="text-2xl font-bold text-primary">
                ${repairGuide.price}
              </span>
            </div>
            <p className="text-sm text-textMuted mt-2">
              One-time payment • Instant access • Save $80-200 vs technician
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-md p-3 mb-4">
              <p className="text-sm text-red-600">{error}</p>
            </div>
          )}

          {/* Payment Button */}
          <button
            onClick={handlePayment}
            disabled={isProcessing}
            className="w-full bg-primary text-white py-3 rounded-md font-semibold hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center space-x-2"
          >
            {isProcessing ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                <span>Processing Payment...</span>
              </>
            ) : (
              <>
                <CreditCard className="w-5 h-5" />
                <span>Pay with Crypto Wallet</span>
              </>
            )}
          </button>

          <p className="text-xs text-textMuted text-center mt-3">
            Secure payment powered by x402. Connect your wallet to continue.
          </p>
        </div>
      </div>
    </div>
  );
}

export default PaymentModal;