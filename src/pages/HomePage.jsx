import React from 'react';
import { Link } from 'react-router-dom';
import { Camera, Wrench, ShoppingCart, Shield, Star, Clock, DollarSign } from 'lucide-react';

function HomePage() {
  const features = [
    {
      icon: Camera,
      title: 'AR Device Scanner',
      description: 'Point your camera at any appliance for instant brand and model recognition with AR overlay guidance.',
      color: 'bg-blue-50 text-blue-600'
    },
    {
      icon: Wrench,
      title: 'Step-by-Step Repair',
      description: 'Follow animated 3D arrows and voice narration to repair safely and correctly.',
      color: 'bg-green-50 text-green-600'
    },
    {
      icon: ShoppingCart,
      title: 'Instant Parts Sourcing',
      description: 'Get exact replacement parts with 24hr delivery or same-day local pickup options.',
      color: 'bg-purple-50 text-purple-600'
    },
    {
      icon: Shield,
      title: 'Safety First',
      description: 'Built-in safety checklists and warnings prevent damage and ensure proper repairs.',
      color: 'bg-red-50 text-red-600'
    }
  ];

  const stats = [
    { icon: Clock, value: '15-30 min', label: 'Time Saved per Repair' },
    { icon: DollarSign, value: '$80-200', label: 'Saved vs Technician' },
    { icon: Star, value: '60%', label: 'Reduced Failure Rate' }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-blue-600 text-white">
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-12 md:py-20">
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-bold mb-4 md:mb-6">
              Point, See, Fix
            </h1>
            <p className="text-lg md:text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              AR-guided home appliance repairs in seconds. Save hundreds on repair costs with step-by-step augmented reality guidance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/scan"
                className="bg-white text-primary px-8 py-3 rounded-md font-semibold hover:bg-gray-50 transition-colors flex items-center justify-center space-x-2"
              >
                <Camera className="w-5 h-5" />
                <span>Start AR Scan</span>
              </Link>
              <Link
                to="/appliances"
                className="border-2 border-white text-white px-8 py-3 rounded-md font-semibold hover:bg-white hover:text-primary transition-colors"
              >
                View My Appliances
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map(({ icon: Icon, value, label }, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-lg mb-4">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <div className="text-2xl md:text-3xl font-bold text-text mb-2">{value}</div>
                <div className="text-textMuted">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12 md:py-20 bg-surface">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-text mb-4">
              How FixLens AR Works
            </h2>
            <p className="text-textMuted max-w-2xl mx-auto">
              Revolutionary AR technology makes appliance repair accessible to everyone, 
              saving time and money while ensuring safety.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map(({ icon: Icon, title, description, color }, index) => (
              <div key={index} className="step-card group hover:shadow-overlay transition-all duration-200">
                <div className="flex items-start space-x-4">
                  <div className={`p-3 rounded-lg ${color}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-text mb-2">{title}</h3>
                    <p className="text-textMuted leading-relaxed">{description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 md:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 md:px-6 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-text mb-4">
            Ready to Fix Your Appliances?
          </h2>
          <p className="text-textMuted mb-8 max-w-2xl mx-auto">
            Join thousands of homeowners who have saved money and gained confidence 
            in home repairs with FixLens AR.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/scan"
              className="bg-primary text-white px-8 py-3 rounded-md font-semibold hover:bg-blue-600 transition-colors flex items-center justify-center space-x-2"
            >
              <Camera className="w-5 h-5" />
              <span>Try Free AR Scan</span>
            </Link>
          </div>
          <p className="text-sm text-textMuted mt-4">
            Free device identification • $2.99 per repair guide • No subscription required
          </p>
        </div>
      </section>
    </div>
  );
}

export default HomePage;