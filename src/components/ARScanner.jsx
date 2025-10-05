import React, { useState, useRef, useEffect } from 'react';
import { Camera, CheckCircle, AlertTriangle, ArrowLeft } from 'lucide-react';

export function ARScanner({ onApplianceDetected, onBack }) {
  const [isScanning, setIsScanning] = useState(false);
  const [hasPermission, setHasPermission] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [detectedDevice, setDetectedDevice] = useState(null);
  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    requestCameraPermission();
  }, []);

  const requestCameraPermission = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment' } 
      });
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setHasPermission(true);
      }
    } catch (error) {
      console.error('Camera permission denied:', error);
      setHasPermission(false);
    }
  };

  const startScan = () => {
    setIsScanning(true);
    setScanProgress(0);
    
    // Simulate scanning progress
    const interval = setInterval(() => {
      setScanProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          simulateDetection();
          return 100;
        }
        return prev + 20;
      });
    }, 600);
  };

  const simulateDetection = () => {
    setTimeout(() => {
      const mockAppliance = {
        id: 'detected-1',
        brand: 'Whirlpool',
        model: 'WTW5000DW',
        category: 'Washing Machine',
        confidence: 95,
        commonIssues: [
          'Drum not spinning',
          'Water not draining',
          'Loud noise during cycle'
        ],
        image: '/api/placeholder/400/300'
      };
      
      setDetectedDevice(mockAppliance);
      setIsScanning(false);
    }, 1000);
  };

  const handleConfirmDevice = () => {
    onApplianceDetected(detectedDevice);
  };

  if (!hasPermission) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center text-white p-8">
          <Camera className="w-16 h-16 mx-auto mb-4 opacity-50" />
          <h2 className="text-2xl font-bold mb-4">Camera Access Required</h2>
          <p className="text-gray-300 mb-6">FixLens AR needs camera access to scan your appliances</p>
          <button
            onClick={requestCameraPermission}
            className="bg-primary text-white px-6 py-3 rounded-lg font-semibold"
          >
            Enable Camera
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 z-20 p-4 bg-gradient-to-b from-black/50 to-transparent">
        <div className="flex items-center justify-between text-white">
          <button onClick={onBack} className="p-2 hover:bg-white/10 rounded-lg">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-lg font-semibold">AR Scanner</h1>
          <div className="w-10 h-10" />
        </div>
      </div>

      {/* Camera View */}
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* AR Overlay */}
      {!detectedDevice && (
        <div className="absolute inset-0 z-10">
          {/* Scanning Viewfinder */}
          <div className="absolute inset-4 border-2 border-primary rounded-xl">
            <div 
              className={`absolute inset-0 rounded-xl ${
                isScanning ? 'border-accent animate-pulse-border' : 'border-primary'
              }`}
            />
            
            {/* Corner guides */}
            <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-white rounded-tl-lg" />
            <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-white rounded-tr-lg" />
            <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-white rounded-bl-lg" />
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-white rounded-br-lg" />
            
            {/* Scanning line */}
            {isScanning && (
              <div className="absolute inset-x-0 top-0 h-full overflow-hidden">
                <div className="scanning-line animate-scan w-full" />
              </div>
            )}
          </div>

          {/* Instructions */}
          <div className="absolute bottom-32 left-4 right-4 text-center">
            <div className="bg-black/70 backdrop-blur-sm rounded-xl p-6 text-white">
              {!isScanning ? (
                <>
                  <h2 className="text-xl font-semibold mb-2">Point at Your Appliance</h2>
                  <p className="text-gray-300 mb-4">Center the device in the viewfinder for best results</p>
                  <button
                    onClick={startScan}
                    className="bg-primary text-white px-8 py-3 rounded-lg font-semibold w-full"
                  >
                    Start Scan
                  </button>
                </>
              ) : (
                <>
                  <h2 className="text-xl font-semibold mb-2">Scanning Device...</h2>
                  <div className="w-full bg-gray-700 rounded-full h-2 mb-4">
                    <div 
                      className="bg-primary h-2 rounded-full transition-all duration-300"
                      style={{ width: `${scanProgress}%` }}
                    />
                  </div>
                  <p className="text-gray-300">Analyzing model and serial numbers</p>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Detection Result */}
      {detectedDevice && (
        <div className="absolute inset-0 z-10 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl p-6 max-w-md w-full">
            <div className="text-center mb-6">
              <CheckCircle className="w-16 h-16 text-accent mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-text mb-2">Device Detected!</h2>
              <div className="text-sm text-textMuted mb-4">
                Confidence: {detectedDevice.confidence}%
              </div>
            </div>

            <div className="border border-gray-200 rounded-lg p-4 mb-6">
              <h3 className="font-semibold text-lg mb-2">
                {detectedDevice.brand} {detectedDevice.model}
              </h3>
              <p className="text-textMuted mb-4">{detectedDevice.category}</p>
              
              <div className="mb-4">
                <h4 className="font-medium mb-2 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-warning" />
                  Common Issues:
                </h4>
                <ul className="text-sm text-textMuted space-y-1">
                  {detectedDevice.commonIssues.map((issue, index) => (
                    <li key={index}>• {issue}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setDetectedDevice(null)}
                className="flex-1 border border-gray-300 text-text px-4 py-3 rounded-lg font-semibold"
              >
                Scan Again
              </button>
              <button
                onClick={handleConfirmDevice}
                className="flex-1 bg-primary text-white px-4 py-3 rounded-lg font-semibold"
              >
                Continue
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}