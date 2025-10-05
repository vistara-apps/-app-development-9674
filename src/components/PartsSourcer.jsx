import React, { useState } from 'react';
import { ArrowLeft, Clock, MapPin, Star, ExternalLink, Package } from 'lucide-react';

export function PartsSourcer({ appliance, repair, onNext, onBack }) {
  const [selectedPart, setSelectedPart] = useState(null);
  const [orderStatus, setOrderStatus] = useState({});

  const requiredParts = [
    {
      id: 'part-1',
      name: 'Drum Bearing Assembly',
      partNumber: 'W10435302',
      price: 45.99,
      image: '/api/placeholder/150/150',
      suppliers: [
        {
          name: 'Amazon',
          price: 45.99,
          shipping: 'Prime 1-Day',
          rating: 4.8,
          reviews: 1247,
          inStock: true,
          affiliate: true,
          url: '#'
        },
        {
          name: 'RepairClinic',
          price: 49.99,
          shipping: '2-3 Days',
          rating: 4.9,
          reviews: 892,
          inStock: true,
          affiliate: true,
          url: '#'
        },
        {
          name: 'Local Hardware',
          price: 52.99,
          shipping: 'Same Day Pickup',
          rating: 4.6,
          reviews: 156,
          inStock: false,
          affiliate: false,
          location: '2.3 miles away',
          url: '#'
        }
      ]
    },
    {
      id: 'part-2',
      name: 'Door Seal Gasket',
      partNumber: 'W10111435',
      price: 24.99,
      image: '/api/placeholder/150/150',
      suppliers: [
        {
          name: 'Amazon',
          price: 24.99,
          shipping: 'Prime Same-Day',
          rating: 4.7,
          reviews: 892,
          inStock: true,
          affiliate: true,
          url: '#'
        },
        {
          name: 'Home Depot',
          price: 27.99,
          shipping: '2 Hour Pickup',
          rating: 4.5,
          reviews: 234,
          inStock: true,
          affiliate: false,
          location: '1.8 miles away',
          url: '#'
        }
      ]
    }
  ];

  const handleOrderPart = (part, supplier) => {
    setOrderStatus(prev => ({
      ...prev,
      [part.id]: { supplier: supplier.name, status: 'ordered' }
    }));
    
    // Simulate opening supplier website
    window.open(supplier.url, '_blank');
  };

  const allPartsOrdered = requiredParts.every(part => orderStatus[part.id]?.status === 'ordered');

  return (
    <div className="min-h-screen bg-surface">
      <div className="max-w-6xl mx-auto px-4 md:px-6 py-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <button onClick={onBack} className="p-2 hover:bg-white rounded-lg">
              <ArrowLeft className="w-6 h-6" />
            </button>
            <h1 className="text-2xl font-bold text-text">Order Parts</h1>
          </div>
          <div className="text-right">
            <div className="text-sm text-textMuted">Parts Needed</div>
            <div className="text-lg font-semibold">{requiredParts.length} items</div>
          </div>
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
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white text-sm font-bold">2</div>
              <span className="text-sm font-medium text-primary">Order Parts</span>
            </div>
            <div className="flex-1 h-0.5 bg-gray-200"></div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-gray-500 text-sm font-bold">3</div>
              <span className="text-sm text-textMuted">Get Tools</span>
            </div>
          </div>
        </div>

        {/* Parts List */}
        <div className="space-y-6">
          {requiredParts.map((part) => (
            <div key={part.id} className="bg-white rounded-lg shadow-card overflow-hidden">
              <div className="p-6 border-b">
                <div className="flex items-start gap-4">
                  <img src={part.image} alt={part.name} className="w-24 h-24 object-cover rounded-lg bg-gray-100" />
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold mb-2">{part.name}</h3>
                    <p className="text-textMuted mb-2">Part #: {part.partNumber}</p>
                    <div className="flex items-center gap-4">
                      <span className="text-lg font-bold text-text">Starting at ${part.price}</span>
                      {orderStatus[part.id] && (
                        <div className="bg-accent/10 text-accent px-3 py-1 rounded-full text-sm font-medium">
                          Ordered from {orderStatus[part.id].supplier}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <h4 className="font-semibold mb-4">Available Suppliers</h4>
                <div className="space-y-4">
                  {part.suppliers.map((supplier, index) => (
                    <div key={index} className={`border rounded-lg p-4 ${supplier.name === 'Amazon' ? 'border-primary bg-primary/5' : 'border-gray-200'}`}>
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="font-semibold text-lg">{supplier.name}</div>
                          {supplier.name === 'Amazon' && (
                            <div className="bg-warning px-2 py-1 rounded text-xs font-medium text-white">
                              RECOMMENDED
                            </div>
                          )}
                          {supplier.affiliate && (
                            <div className="bg-accent px-2 py-1 rounded text-xs font-medium text-white">
                              AFFILIATE
                            </div>
                          )}
                        </div>
                        <div className="text-right">
                          <div className="text-xl font-bold">${supplier.price}</div>
                          {supplier.location && (
                            <div className="text-sm text-textMuted flex items-center gap-1">
                              <MapPin className="w-3 h-3" />
                              {supplier.location}
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4 text-sm">
                          <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4 text-textMuted" />
                            <span>{supplier.shipping}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 text-warning fill-current" />
                            <span>{supplier.rating} ({supplier.reviews})</span>
                          </div>
                          <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                            supplier.inStock ? 'bg-accent/10 text-accent' : 'bg-danger/10 text-danger'
                          }`}>
                            {supplier.inStock ? 'In Stock' : 'Out of Stock'}
                          </div>
                        </div>

                        <button
                          onClick={() => handleOrderPart(part, supplier)}
                          disabled={!supplier.inStock || orderStatus[part.id]?.status === 'ordered'}
                          className={`px-6 py-2 rounded-lg font-semibold flex items-center gap-2 ${
                            !supplier.inStock ? 'bg-gray-200 text-gray-500 cursor-not-allowed' :
                            orderStatus[part.id]?.status === 'ordered' ? 'bg-accent text-white' :
                            'bg-primary text-white hover:bg-blue-600'
                          }`}
                        >
                          {orderStatus[part.id]?.status === 'ordered' ? (
                            <>
                              <Package className="w-4 h-4" />
                              Ordered
                            </>
                          ) : (
                            <>
                              <ExternalLink className="w-4 h-4" />
                              Order Now
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Continue Button */}
        {allPartsOrdered && (
          <div className="mt-8 bg-white rounded-lg shadow-card p-6">
            <div className="text-center">
              <h3 className="text-lg font-semibold mb-2">All Parts Ordered!</h3>
              <p className="text-textMuted mb-4">While you wait for delivery, let's find the tools you'll need.</p>
              <button
                onClick={onNext}
                className="bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-600"
              >
                Find Tools
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}