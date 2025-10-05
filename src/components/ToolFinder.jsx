import React, { useState } from 'react';
import { ArrowLeft, MapPin, Clock, Wrench, Home, ExternalLink } from 'lucide-react';

export function ToolFinder({ repair, onNext, onBack }) {
  const [selectedTools, setSelectedTools] = useState(new Set());

  const requiredTools = [
    {
      id: 'tool-1',
      name: 'Phillips Screwdriver Set',
      essential: true,
      alternatives: [
        {
          type: 'rental',
          name: 'Home Depot Tool Rental',
          price: '$5/day',
          distance: '1.2 miles',
          availability: 'In Stock',
          phone: '(555) 123-4567'
        },
        {
          type: 'purchase',
          name: 'Amazon',
          price: '$12.99',
          shipping: 'Prime Same-Day',
          rating: 4.7
        },
        {
          type: 'household',
          name: 'Household Alternative',
          description: 'Use any Phillips head screwdriver, even a small one from an electronics kit',
          difficulty: 'Easy'
        }
      ]
    },
    {
      id: 'tool-2',
      name: 'Socket Wrench Set (10mm-15mm)',
      essential: true,
      alternatives: [
        {
          type: 'rental',
          name: 'Local Tool Library',
          price: 'Free',
          distance: '2.8 miles',
          availability: 'Available',
          hours: 'Open until 6 PM'
        },
        {
          type: 'rental',
          name: 'Lowes Tool Rental',
          price: '$8/day',
          distance: '3.1 miles',
          availability: 'In Stock',
          phone: '(555) 987-6543'
        },
        {
          type: 'household',
          name: 'Adjustable Wrench',
          description: 'Use a large adjustable wrench instead - will work but takes longer',
          difficulty: 'Medium'
        }
      ]
    },
    {
      id: 'tool-3',
      name: 'Multimeter',
      essential: false,
      alternatives: [
        {
          type: 'rental',
          name: 'AutoZone Tool Lending',
          price: 'Free (deposit required)',
          distance: '1.7 miles',
          availability: 'In Stock'
        },
        {
          type: 'household',
          name: 'Skip This Tool',
          description: 'Optional for testing - repair can be done without electrical testing',
          difficulty: 'Easy'
        }
      ]
    },
    {
      id: 'tool-4',
      name: 'Work Gloves',
      essential: true,
      alternatives: [
        {
          type: 'purchase',
          name: 'Any Hardware Store',
          price: '$3-8',
          description: 'Available at any hardware store or grocery store'
        },
        {
          type: 'household',
          name: 'Rubber Gloves',
          description: 'Use thick rubber cleaning gloves or gardening gloves',
          difficulty: 'Easy'
        }
      ]
    }
  ];

  const handleToolSelect = (toolId, alternativeIndex) => {
    const key = `${toolId}-${alternativeIndex}`;
    const newSelected = new Set(selectedTools);
    
    // Remove any other selections for this tool
    Array.from(selectedTools).forEach(selected => {
      if (selected.startsWith(toolId + '-')) {
        newSelected.delete(selected);
      }
    });
    
    newSelected.add(key);
    setSelectedTools(newSelected);
  };

  const allEssentialToolsSelected = requiredTools
    .filter(tool => tool.essential)
    .every(tool => 
      Array.from(selectedTools).some(selected => selected.startsWith(tool.id + '-'))
    );

  const getTotalCost = () => {
    let total = 0;
    selectedTools.forEach(selected => {
      const [toolId, altIndex] = selected.split('-');
      const tool = requiredTools.find(t => t.id === toolId);
      const alt = tool?.alternatives[parseInt(altIndex)];
      
      if (alt?.price && alt.price !== 'Free') {
        const price = parseFloat(alt.price.replace(/[^0-9.]/g, ''));
        if (!isNaN(price)) total += price;
      }
    });
    return total;
  };

  return (
    <div className="min-h-screen bg-surface">
      <div className="max-w-4xl mx-auto px-4 md:px-6 py-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <button onClick={onBack} className="p-2 hover:bg-white rounded-lg">
              <ArrowLeft className="w-6 h-6" />
            </button>
            <h1 className="text-2xl font-bold text-text">Find Tools</h1>
          </div>
          <div className="text-right">
            <div className="text-sm text-textMuted">Estimated Cost</div>
            <div className="text-lg font-semibold">${getTotalCost().toFixed(2)}</div>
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
              <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center text-white text-sm font-bold">✓</div>
              <span className="text-sm font-medium">Order Parts</span>
            </div>
            <div className="flex-1 h-0.5 bg-accent"></div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white text-sm font-bold">3</div>
              <span className="text-sm font-medium text-primary">Get Tools</span>
            </div>
          </div>
        </div>

        {/* Tool List */}
        <div className="space-y-6">
          {requiredTools.map((tool) => (
            <div key={tool.id} className="bg-white rounded-lg shadow-card overflow-hidden">
              <div className="p-6 border-b">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Wrench className="w-6 h-6 text-primary" />
                    <h3 className="text-xl font-semibold">{tool.name}</h3>
                    {tool.essential && (
                      <div className="bg-danger/10 text-danger px-2 py-1 rounded-full text-xs font-medium">
                        REQUIRED
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="p-6">
                <h4 className="font-semibold mb-4">How to get this tool:</h4>
                <div className="space-y-4">
                  {tool.alternatives.map((alt, index) => {
                    const isSelected = selectedTools.has(`${tool.id}-${index}`);
                    
                    return (
                      <div
                        key={index}
                        className={`border rounded-lg p-4 cursor-pointer transition-colors ${
                          isSelected ? 'border-primary bg-primary/5' : 'border-gray-200 hover:border-gray-300'
                        }`}
                        onClick={() => handleToolSelect(tool.id, index)}
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              {alt.type === 'rental' && <MapPin className="w-5 h-5 text-primary" />}
                              {alt.type === 'purchase' && <ExternalLink className="w-5 h-5 text-accent" />}
                              {alt.type === 'household' && <Home className="w-5 h-5 text-warning" />}
                              
                              <div className="font-semibold">{alt.name}</div>
                              
                              <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                                alt.type === 'rental' ? 'bg-primary/10 text-primary' :
                                alt.type === 'purchase' ? 'bg-accent/10 text-accent' :
                                'bg-warning/10 text-warning'
                              }`}>
                                {alt.type.toUpperCase()}
                              </div>
                            </div>

                            {alt.description && (
                              <p className="text-textMuted text-sm mb-2">{alt.description}</p>
                            )}

                            <div className="flex items-center gap-4 text-sm text-textMuted">
                              {alt.distance && (
                                <div className="flex items-center gap-1">
                                  <MapPin className="w-3 h-3" />
                                  {alt.distance}
                                </div>
                              )}
                              {alt.shipping && (
                                <div className="flex items-center gap-1">
                                  <Clock className="w-3 h-3" />
                                  {alt.shipping}
                                </div>
                              )}
                              {alt.availability && (
                                <div className="text-accent font-medium">{alt.availability}</div>
                              )}
                              {alt.difficulty && (
                                <div className="text-warning font-medium">Difficulty: {alt.difficulty}</div>
                              )}
                            </div>

                            {alt.phone && (
                              <div className="text-sm text-primary mt-2">Call: {alt.phone}</div>
                            )}
                          </div>

                          <div className="text-right">
                            <div className="text-lg font-bold">{alt.price || 'Free'}</div>
                            {isSelected && (
                              <div className="text-sm text-primary font-medium mt-1">Selected</div>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="mt-8 bg-white rounded-lg shadow-card p-6">
          <h3 className="text-lg font-semibold mb-4">Tool Summary</h3>
          
          <div className="space-y-2 mb-6">
            {Array.from(selectedTools).map(selected => {
              const [toolId, altIndex] = selected.split('-');
              const tool = requiredTools.find(t => t.id === toolId);
              const alt = tool?.alternatives[parseInt(altIndex)];
              
              return (
                <div key={selected} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-b-0">
                  <div>
                    <div className="font-medium">{tool?.name}</div>
                    <div className="text-sm text-textMuted">{alt?.name}</div>
                  </div>
                  <div className="font-semibold">{alt?.price || 'Free'}</div>
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-between pt-4 border-t">
            <div>
              <div className="text-lg font-semibold">Total Cost: ${getTotalCost().toFixed(2)}</div>
              <div className="text-sm text-textMuted">vs. $200+ repair service call</div>
            </div>
            
            {allEssentialToolsSelected && (
              <button
                onClick={onNext}
                className="bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-600"
              >
                Start Repair
              </button>
            )}
          </div>

          {!allEssentialToolsSelected && (
            <div className="mt-4 p-3 bg-warning/10 border border-warning/20 rounded-lg">
              <p className="text-warning text-sm">Please select how you'll get all required tools before continuing.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}