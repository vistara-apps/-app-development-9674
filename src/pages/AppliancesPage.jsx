import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Calendar, AlertTriangle, CheckCircle, ExternalLink, Wrench } from 'lucide-react';
import { useApp } from '../context/AppContext';

function AppliancesPage() {
  const { state, actions } = useApp();
  const [showAddForm, setShowAddForm] = useState(false);
  const [newAppliance, setNewAppliance] = useState({
    brand: '',
    model: '',
    category: 'washer',
    purchaseDate: '',
    warrantyExpiration: ''
  });

  // Mock data for demonstration
  const mockAppliances = [
    {
      id: 'app_1',
      brand: 'Whirlpool',
      model: 'WTW5000DW',
      category: 'washer',
      purchaseDate: '2022-03-15',
      warrantyExpiration: '2024-03-15',
      imageUrl: null,
      lastRepair: '2024-01-15',
      repairCount: 1
    },
    {
      id: 'app_2',
      brand: 'GE',
      model: 'GTD33EASKWW',
      category: 'dryer',
      purchaseDate: '2022-03-15',
      warrantyExpiration: '2024-03-15',
      imageUrl: null,
      lastRepair: null,
      repairCount: 0
    }
  ];

  const appliances = state.appliances.length > 0 ? state.appliances : mockAppliances;

  const handleAddAppliance = (e) => {
    e.preventDefault();
    actions.addAppliance(newAppliance);
    setNewAppliance({
      brand: '',
      model: '',
      category: 'washer',
      purchaseDate: '',
      warrantyExpiration: ''
    });
    setShowAddForm(false);
  };

  const getWarrantyStatus = (warrantyExpiration) => {
    const today = new Date();
    const expiry = new Date(warrantyExpiration);
    const daysUntilExpiry = Math.ceil((expiry - today) / (1000 * 60 * 60 * 24));
    
    if (daysUntilExpiry < 0) {
      return { status: 'expired', text: 'Expired', color: 'text-danger' };
    } else if (daysUntilExpiry <= 30) {
      return { status: 'expiring', text: `${daysUntilExpiry} days left`, color: 'text-warning' };
    } else {
      return { status: 'active', text: 'Active', color: 'text-accent' };
    }
  };

  const categoryIcons = {
    washer: '🔄',
    dryer: '🌪️',
    fridge: '❄️',
    dishwasher: '🍽️',
    oven: '🔥',
    microwave: '📡'
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-text mb-2">My Appliances</h1>
          <p className="text-textMuted">
            Track your appliances, warranties, and repair history
          </p>
        </div>
        <button
          onClick={() => setShowAddForm(true)}
          className="mt-4 sm:mt-0 bg-primary text-white px-4 py-2 rounded-md font-semibold hover:bg-blue-600 transition-colors flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Add Appliance</span>
        </button>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="step-card text-center">
          <div className="text-2xl font-bold text-text mb-1">{appliances.length}</div>
          <div className="text-textMuted">Total Appliances</div>
        </div>
        <div className="step-card text-center">
          <div className="text-2xl font-bold text-accent mb-1">
            {appliances.filter(a => getWarrantyStatus(a.warrantyExpiration).status === 'active').length}
          </div>
          <div className="text-textMuted">Under Warranty</div>
        </div>
        <div className="step-card text-center">
          <div className="text-2xl font-bold text-primary mb-1">
            {appliances.reduce((sum, a) => sum + (a.repairCount || 0), 0)}
          </div>
          <div className="text-textMuted">Total Repairs</div>
        </div>
      </div>

      {/* Appliances Grid */}
      {appliances.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {appliances.map((appliance) => {
            const warranty = getWarrantyStatus(appliance.warrantyExpiration);
            
            return (
              <div key={appliance.id} className="step-card hover:shadow-overlay transition-all duration-200">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="text-3xl">
                      {categoryIcons[appliance.category] || '🔧'}
                    </div>
                    <div>
                      <h3 className="font-semibold text-text">
                        {appliance.brand} {appliance.model}
                      </h3>
                      <p className="text-sm text-textMuted capitalize">
                        {appliance.category}
                      </p>
                    </div>
                  </div>
                  <div className={`text-xs font-medium ${warranty.color}`}>
                    {warranty.text}
                  </div>
                </div>

                {/* Info */}
                <div className="space-y-2 mb-4 text-sm">
                  <div className="flex justify-between">
                    <span className="text-textMuted">Purchased:</span>
                    <span className="text-text">
                      {new Date(appliance.purchaseDate).toLocaleDateString()}
                    </span>
                  </div>
                  {appliance.lastRepair && (
                    <div className="flex justify-between">
                      <span className="text-textMuted">Last Repair:</span>
                      <span className="text-text">
                        {new Date(appliance.lastRepair).toLocaleDateString()}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-textMuted">Repairs:</span>
                    <span className="text-text">{appliance.repairCount || 0}</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex space-x-2">
                  <Link
                    to="/scan"
                    className="flex-1 bg-primary text-white py-2 px-3 rounded-md text-sm font-medium hover:bg-blue-600 transition-colors text-center"
                  >
                    Diagnose Issue
                  </Link>
                  <button className="p-2 border border-gray-300 rounded-md hover:bg-surface transition-colors">
                    <ExternalLink className="w-4 h-4 text-textMuted" />
                  </button>
                </div>

                {/* Warranty Alert */}
                {warranty.status === 'expiring' && (
                  <div className="mt-3 p-2 bg-warning/10 border border-warning/20 rounded-md">
                    <div className="flex items-center space-x-2 text-warning text-sm">
                      <AlertTriangle className="w-4 h-4" />
                      <span>Warranty expiring soon</span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-12">
          <Wrench className="w-16 h-16 text-textMuted mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-text mb-2">No Appliances Yet</h3>
          <p className="text-textMuted mb-6">
            Start by adding your first appliance or scanning one with AR
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={() => setShowAddForm(true)}
              className="bg-primary text-white px-6 py-3 rounded-md font-semibold hover:bg-blue-600 transition-colors"
            >
              Add Appliance Manually
            </button>
            <Link
              to="/scan"
              className="border border-gray-300 text-text px-6 py-3 rounded-md font-semibold hover:bg-surface transition-colors"
            >
              Scan with AR
            </Link>
          </div>
        </div>
      )}

      {/* Add Appliance Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-md w-full">
            <div className="p-6">
              <h2 className="text-xl font-semibold text-text mb-4">Add New Appliance</h2>
              
              <form onSubmit={handleAddAppliance} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-text mb-1">
                    Brand
                  </label>
                  <input
                    type="text"
                    value={newAppliance.brand}
                    onChange={(e) => setNewAppliance({...newAppliance, brand: e.target.value})}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-text mb-1">
                    Model
                  </label>
                  <input
                    type="text"
                    value={newAppliance.model}
                    onChange={(e) => setNewAppliance({...newAppliance, model: e.target.value})}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-text mb-1">
                    Category
                  </label>
                  <select
                    value={newAppliance.category}
                    onChange={(e) => setNewAppliance({...newAppliance, category: e.target.value})}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  >
                    <option value="washer">Washer</option>
                    <option value="dryer">Dryer</option>
                    <option value="fridge">Refrigerator</option>
                    <option value="dishwasher">Dishwasher</option>
                    <option value="oven">Oven</option>
                    <option value="microwave">Microwave</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-text mb-1">
                    Purchase Date
                  </label>
                  <input
                    type="date"
                    value={newAppliance.purchaseDate}
                    onChange={(e) => setNewAppliance({...newAppliance, purchaseDate: e.target.value})}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-text mb-1">
                    Warranty Expiration
                  </label>
                  <input
                    type="date"
                    value={newAppliance.warrantyExpiration}
                    onChange={(e) => setNewAppliance({...newAppliance, warrantyExpiration: e.target.value})}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>
                
                <div className="flex space-x-3 pt-4">
                  <button
                    type="submit"
                    className="flex-1 bg-primary text-white py-2 rounded-md font-semibold hover:bg-blue-600 transition-colors"
                  >
                    Add Appliance
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowAddForm(false)}
                    className="flex-1 border border-gray-300 text-text py-2 rounded-md font-semibold hover:bg-surface transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AppliancesPage;