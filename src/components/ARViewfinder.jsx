import React, { forwardRef } from 'react';
import { Camera, Loader, CheckCircle } from 'lucide-react';

const ARViewfinder = forwardRef(({ scanStatus, detectedDevice, onStartScan }, ref) => {
  const getViewfinderClass = () => {
    switch (scanStatus) {
      case 'scanning':
        return 'ar-viewfinder scanning';
      case 'detected':
        return 'ar-viewfinder locked';
      default:
        return 'ar-viewfinder';
    }
  };

  return (
    <div className="relative">
      <div className={getViewfinderClass()}>
        {/* Video Element */}
        <video
          ref={ref}
          autoPlay
          playsInline
          muted
          className="w-full h-64 md:h-80 object-cover"
        />
        
        {/* AR Overlay Elements */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Corner Brackets */}
          <div className="absolute top-4 left-4 w-6 h-6 border-l-2 border-t-2 border-white"></div>
          <div className="absolute top-4 right-4 w-6 h-6 border-r-2 border-t-2 border-white"></div>
          <div className="absolute bottom-4 left-4 w-6 h-6 border-l-2 border-b-2 border-white"></div>
          <div className="absolute bottom-4 right-4 w-6 h-6 border-r-2 border-b-2 border-white"></div>
          
          {/* Scanning Animation */}
          {scanStatus === 'scanning' && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="bg-black/50 rounded-lg p-4">
                <div className="flex items-center space-x-3 text-white">
                  <Loader className="w-6 h-6 animate-spin" />
                  <span>Analyzing device...</span>
                </div>
              </div>
            </div>
          )}
          
          {/* Detection Success */}
          {scanStatus === 'detected' && detectedDevice && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="bg-accent/90 rounded-lg p-4 text-white text-center">
                <CheckCircle className="w-8 h-8 mx-auto mb-2" />
                <div className="font-semibold">{detectedDevice.brand} {detectedDevice.model}</div>
                <div className="text-sm opacity-90">Device identified successfully</div>
              </div>
            </div>
          )}
          
          {/* Scan Line Animation */}
          {scanStatus === 'scanning' && (
            <div className="absolute inset-x-0 top-0 h-1 bg-primary animate-scan"></div>
          )}
        </div>
        
        {/* Idle State Overlay */}
        {scanStatus === 'idle' && (
          <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
            <div className="text-center text-white">
              <Camera className="w-16 h-16 mx-auto mb-4 opacity-50" />
              <p className="text-lg font-medium">Point camera at appliance</p>
              <p className="text-sm opacity-75">Tap scan to identify your device</p>
            </div>
          </div>
        )}
      </div>
      
      {/* AR Guidance Text */}
      <div className="mt-4 text-center">
        {scanStatus === 'idle' && (
          <p className="text-textMuted text-sm">
            Make sure the brand and model labels are clearly visible
          </p>
        )}
        {scanStatus === 'scanning' && (
          <p className="text-textMuted text-sm">
            Keep device steady while scanning...
          </p>
        )}
        {scanStatus === 'detected' && (
          <p className="text-accent text-sm font-medium">
            ✓ Device successfully identified and ready for repair guidance
          </p>
        )}
      </div>
    </div>
  );
});

ARViewfinder.displayName = 'ARViewfinder';

export default ARViewfinder;