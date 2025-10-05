import React from 'react';
import { ArrowLeft, Plus, Calendar, Shield, AlertTriangle } from 'lucide-react';

export function Dashboard({ appliances, onBack, onSelectAppliance }) {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getWarrantyStatus = (expirationDate) => {
    const expiry = new Date(expirationDate);
    const today = new Date();
    const monthsLeft = Math.ceil((expiry - today) / (1000 * 60 * 60 * 24 * 30));
    
    if (monthsLeft < 0) return { status: 'expired', color: 'text-danger', text: 'Expired' };
    if (monthsLeft < 6) return { status: 'expiring', color: 'text-warning', text: `${monthsLeft} months left` };
    return { status: 'active', color: 'text-accent', text: `${monthsLeft} months left` };
  };

  const handleApplianceClick = (appliance) => {
    onSelectAppliance({
      ...appliance,
      confidence: 100,
      commonIssues: [
        'Drum not spinning',
        'Water not draining',
        'Loud noise during cycle'
      ]
    });
  };

  return (
    <div className="min-h-screen bg-surface">
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <button onClick={onBack} className="p-2 hover:bg-white rounded-lg">
              <ArrowLeft className="w-6 h-6" />
            </button>
            <h1 className="text-2xl font-bold text-text">My Appliances</h1>
          </div>
          <button className="bg-primary text-white px-4 py-2 rounded-lg font-semibold flex items-center gap-2">
            <Plus className="w-4 h-4" />
            Add Device
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white p-4 rounded-lg shadow-card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-textMuted text-sm">Total Devices</p>
                <p className="text-2xl font-bold text-text">{appliances.length}</p>
              </div>
              <Shield className="w-8 h-8 text-primary" />
            </div>
          </div>
          
          <div className="bg-white p-4 rounded-lg shadow-card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-textMuted text-sm">Money Saved</p>
                <p className="text-2xl font-bold text-accent">$180</p>
              </div>
              <Calendar className="w-8 h-8 text-accent" />
            </div>
          </div>
          
          <div className="bg-white p-4 rounded-lg shadow-card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-textMuted text-sm">Repairs Done</p>
                <p className="text-2xl font-bold text-text">3</p>
              </div>
              <AlertTriangle className="w-8 h-8 text-warning" />
            </div>
          </div>
        </div>

        {/* Appliances Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {appliances.map((appliance) => {
            const warranty = getWarrantyStatus(appliance.warrantyExpires);
            
            return (
              <div key={appliance.id} className="bg-white rounded-lg shadow-card overflow-hidden hover:shadow-overlay transition-shadow cursor-pointer" onClick={() => handleApplianceClick(appliance)}>
                <div className="aspect-video bg-gray-100 relative">
                  <img
                    src={appliance.image || '/api/placeholder/300/200'}
                    alt={`${appliance.brand} ${appliance.model}`}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-2 right-2">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium bg-white ${warranty.color}`}>
                      {warranty.text}
                    </span>
                  </div>
                </div>
                
                <div className="p-4">
                  <h3 className="font-semibold text-lg mb-1">{appliance.brand} {appliance.model}</h3>
                  <p className="text-textMuted capitalize mb-3">{appliance.category}</p>
                  
                  <div className="flex items-center justify-between text-sm text-textMuted">
                    <span>Last repair: {formatDate(appliance.lastRepair)}</span>
                    <button className="text-primary font-medium hover:underline">
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
          
          {/* Add New Device Card */}
          <div className="bg-white rounded-lg shadow-card border-2 border-dashed border-gray-300 hover:border-primary transition-colors cursor-pointer">
            <div className="aspect-video flex items-center justify-center">
              <div className="text-center">
                <Plus className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                <p className="text-textMuted">Add New Device</p>
              </div>
            </div>
            <div className="p-4">
              <p className="text-center text-textMuted text-sm">
                Scan a new appliance to add it to your dashboard
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}