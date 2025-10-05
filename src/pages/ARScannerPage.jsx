import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Camera, CheckCircle, AlertTriangle, Loader, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import ARViewfinder from '../components/ARViewfinder';
import PaymentModal from '../components/PaymentModal';

function ARScannerPage() {
  const navigate = useNavigate();
  const { state, actions } = useApp();
  const [scanStatus, setScanStatus] = useState('idle'); // idle, scanning, detected, error
  const [detectedDevice, setDetectedDevice] = useState(null);
  const [showPaywall, setShowPaywall] = useState(false);
  const [cameraPermission, setCameraPermission] = useState('prompt');
  const videoRef = useRef(null);

  // Mock device database for demo
  const deviceDatabase = [
    {
      id: 'whirlpool_wtw5000dw',
      brand: 'Whirlpool',
      model: 'WTW5000DW',
      category: 'washer',
      commonIssues: [
        'Drum not spinning',
        'Water not draining',
        'Excessive vibration',
        'Door won\'t lock'
      ],
      repairGuide: {
        price: 2.99,
        estimatedTime: 45,
        difficulty: 'medium',
        steps: [
          {
            id: 1,
            title: 'Safety First',
            description: 'Unplug the washer from power outlet',
            type: 'safety',
            duration: 2
          },
          {
            id: 2,
            title: 'Access Panel',
            description: 'Remove the top panel by unscrewing 2 screws at the back',
            type: 'disassembly',
            duration: 5
          },
          {
            id: 3,
            title: 'Locate Drive Belt',
            description: 'Find the drive belt connecting the motor to the drum',
            type: 'inspection',
            duration: 3
          },
          {
            id: 4,
            title: 'Check Belt Tension',
            description: 'Press the belt - it should deflect 1/2 inch with moderate pressure',
            type: 'diagnosis',
            duration: 5
          }
        ]
      }
    }
  ];

  useEffect(() => {
    requestCameraAccess();
    return () => {
      stopCamera();
    };
  }, []);

  const requestCameraAccess = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment' } 
      });
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
      
      setCameraPermission('granted');
    } catch (error) {
      console.error('Camera access denied:', error);
      setCameraPermission('denied');
    }
  };

  const stopCamera = () => {
    if (videoRef.current?.srcObject) {
      const tracks = videoRef.current.srcObject.getTracks();
      tracks.forEach(track => track.stop());
    }
  };

  const startScan = () => {
    setScanStatus('scanning');
    setDetectedDevice(null);

    // Simulate AR scanning process
    setTimeout(() => {
      // Mock detection of Whirlpool washer
      const mockDevice = deviceDatabase[0];
      setDetectedDevice(mockDevice);
      setScanStatus('detected');
      
      actions.setScanResult(mockDevice);
    }, 3000);
  };

  const handleRepairGuideAccess = () => {
    if (state.user.isPremium) {
      startRepairSession();
    } else {
      setShowPaywall(true);
    }
  };

  const startRepairSession = () => {
    if (!detectedDevice) return;
    
    const primaryIssue = detectedDevice.commonIssues[0];
    actions.startRepairSession(
      detectedDevice.id, 
      primaryIssue, 
      detectedDevice.repairGuide.steps
    );
    
    navigate(`/repair/${state.repairSessions.length + 1}`);
  };

  const handlePaymentSuccess = () => {
    setShowPaywall(false);
    startRepairSession();
  };

  if (cameraPermission === 'denied') {
    return (
      <div className="max-w-2xl mx-auto px-4 py-12 text-center">
        <AlertTriangle className="w-16 h-16 text-warning mx-auto mb-4" />
        <h2 className="text-xl font-semibold text-text mb-2">Camera Access Required</h2>
        <p className="text-textMuted mb-6">
          FixLens AR needs camera access to scan and identify your appliances. 
          Please allow camera permissions and refresh the page.
        </p>
        <button
          onClick={requestCameraAccess}
          className="bg-primary text-white px-6 py-3 rounded-md hover:bg-blue-600 transition-colors"
        >
          Grant Camera Access
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <div className="text-center mb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-text mb-2">
          AR Device Scanner
        </h1>
        <p className="text-textMuted">
          Point your camera at the appliance to identify and diagnose issues
        </p>
      </div>

      {/* AR Camera View */}
      <div className="mb-6">
        <ARViewfinder
          ref={videoRef}
          scanStatus={scanStatus}
          detectedDevice={detectedDevice}
          onStartScan={startScan}
        />
      </div>

      {/* Scan Controls */}
      {scanStatus === 'idle' && (
        <div className="text-center">
          <button
            onClick={startScan}
            className="bg-primary text-white px-8 py-3 rounded-md font-semibold hover:bg-blue-600 transition-colors flex items-center space-x-2 mx-auto"
          >
            <Camera className="w-5 h-5" />
            <span>Start AR Scan</span>
          </button>
          <p className="text-sm text-textMuted mt-3">
            Position your appliance in the viewfinder and tap to scan
          </p>
        </div>
      )}

      {/* Scanning Status */}
      {scanStatus === 'scanning' && (
        <div className="text-center">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <Loader className="w-6 h-6 text-primary animate-spin" />
            <span className="text-lg font-medium text-text">Scanning appliance...</span>
          </div>
          <p className="text-textMuted">
            Hold steady while we identify your device
          </p>
        </div>
      )}

      {/* Detection Results */}
      {scanStatus === 'detected' && detectedDevice && (
        <div className="step-card">
          <div className="flex items-start space-x-4 mb-4">
            <CheckCircle className="w-8 h-8 text-accent flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-lg font-semibold text-text">Device Detected</h3>
              <p className="text-textMuted">Successfully identified your appliance</p>
            </div>
          </div>
          
          <div className="bg-surface rounded-md p-4 mb-4">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-textMuted">Brand:</span>
                <div className="font-medium text-text">{detectedDevice.brand}</div>
              </div>
              <div>
                <span className="text-textMuted">Model:</span>
                <div className="font-medium text-text">{detectedDevice.model}</div>
              </div>
              <div>
                <span className="text-textMuted">Category:</span>
                <div className="font-medium text-text capitalize">{detectedDevice.category}</div>
              </div>
              <div>
                <span className="text-textMuted">Common Issue:</span>
                <div className="font-medium text-text">{detectedDevice.commonIssues[0]}</div>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={handleRepairGuideAccess}
              className="bg-primary text-white px-6 py-3 rounded-md font-semibold hover:bg-blue-600 transition-colors flex-1"
            >
              {state.user.isPremium ? 'Start Repair Guide' : `Unlock Repair Guide - $${detectedDevice.repairGuide.price}`}
            </button>
            <button
              onClick={() => setScanStatus('idle')}
              className="border border-gray-300 text-text px-6 py-3 rounded-md font-semibold hover:bg-surface transition-colors"
            >
              Scan Different Device
            </button>
          </div>
        </div>
      )}

      {/* Payment Modal */}
      {showPaywall && detectedDevice && (
        <PaymentModal
          isOpen={showPaywall}
          onClose={() => setShowPaywall(false)}
          repairGuide={detectedDevice.repairGuide}
          deviceInfo={detectedDevice}
          onPaymentSuccess={handlePaymentSuccess}
        />
      )}
    </div>
  );
}

export default ARScannerPage;