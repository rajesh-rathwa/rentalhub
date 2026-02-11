import React from 'react';
import { Link } from 'react-router-dom';
import Hero from '../Components/Hero.jsx';
import { 
  Car, 
  Shield, 
  MapPin, 
  Star, 
  Clock, 
  CreditCard, 
  CheckCircle, 
  Zap, 
  Users, 
  Navigation,
  Baby,
  Headphones,
  TrendingUp,
  Award,
  ArrowRight,
  Crown
} from 'lucide-react';

const PricingPage = () => {
  const pricingPlans = [
    {
      name: 'Economy',
      price: '$29',
      period: 'day',
      features: ['Basic vehicle', '100 miles/day', 'Insurance included', '24/7 support'],
      popular: false,
      color: 'gray',
      vehicles: ['Compact cars', 'Economy sedans'],
      icon: Car
    },
    {
      name: 'Standard',
      price: '$49',
      period: 'day',
      features: ['Premium vehicle', '200 miles/day', 'Full insurance', 'GPS navigation', 'Free upgrades'],
      popular: true,
      color: 'blue',
      vehicles: ['Mid-size sedans', 'Compact SUVs', 'Standard coupes'],
      icon: Star
    },
    {
      name: 'Premium',
      price: '$79',
      period: 'day',
      features: ['Luxury vehicle', 'Unlimited miles', 'Premium insurance', 'Chauffeur service', 'Complimentary drinks'],
      popular: false,
      color: 'purple',
      vehicles: ['Luxury sedans', 'Premium SUVs', 'Sports cars', 'Convertibles'],
      icon: Crown
    },
    {
      name: 'Business',
      price: '$129',
      period: 'day',
      features: ['Executive vehicle', '500 miles/day', 'Corporate insurance', 'Priority support', 'Monthly billing'],
      popular: false,
      color: 'emerald',
      vehicles: ['Executive sedans', 'Business SUVs', 'Premium vans', 'Luxury trucks'],
      icon: Award
    }
  ];

  const additionalServices = [
    {
      name: 'Insurance Plus',
      icon: Shield,
      description: 'Complete coverage with zero deductible and 24/7 roadside assistance',
      price: '$15/day',
      color: 'blue'
    },
    {
      name: 'GPS Navigation',
      icon: Navigation,
      description: 'Turn-by-turn directions and real-time traffic updates',
      price: '$10/day',
      color: 'green'
    },
    {
      name: 'Child Seat',
      icon: Baby,
      description: 'Safety-certified child seats for families traveling with children',
      price: '$12/day',
      color: 'purple'
    },
    {
      name: 'WiFi Hotspot',
      icon: Users,
      description: 'Stay connected on the go with high-speed mobile WiFi',
      price: '$8/day',
      color: 'orange'
    },
    {
      name: 'Priority Support',
      icon: Headphones,
      description: 'Get dedicated support with faster response times',
      price: '$20/day',
      color: 'red'
    },
    {
      name: 'Fuel Package',
      icon: TrendingUp,
      description: 'Pre-paid fuel package with discounted rates',
      price: '$50/package',
      color: 'indigo'
    }
  ];

  const benefits = [
    {
      icon: TrendingUp,
      title: 'Best Price Guarantee',
      description: 'Find the same vehicle for less and we\'ll match the price',
      color: 'green'
    },
    {
      icon: Clock,
      title: '24/7 Support',
      description: 'Round-the-clock customer service and roadside assistance',
      color: 'blue'
    },
    {
      icon: Star,
      title: 'Quality Vehicles',
      description: 'Well-maintained, modern fleet with regular updates',
      color: 'yellow'
    },
    {
      icon: CreditCard,
      title: 'Easy Booking',
      description: 'Simple online reservation with instant confirmation',
      color: 'purple'
    }
  ];

  const getPlanColor = (color) => {
    const colorMap = {
      gray: 'from-gray-600 to-gray-700',
      blue: 'from-blue-600 to-blue-700',
      purple: 'from-purple-600 to-purple-700',
      emerald: 'from-emerald-600 to-emerald-700'
    };
    return colorMap[color] || colorMap.blue;
  };

  const getServiceColor = (color) => {
    const colorMap = {
      blue: 'bg-blue-100 text-blue-600',
      green: 'bg-green-100 text-green-600',
      purple: 'bg-purple-100 text-purple-600',
      orange: 'bg-orange-100 text-orange-600',
      red: 'bg-red-100 text-red-600',
      indigo: 'bg-indigo-100 text-indigo-600'
    };
    return colorMap[color] || colorMap.blue;
  };

  return (
    <>
      <Hero title="Pricing Plans" subtitle="Choose the perfect rental plan that fits your needs and budget"/>

      <div className="py-16 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container mx-auto px-4">
          {/* Section Header */}
          <div className="section-header">
            <div className="section-badge">
              <CreditCard className="w-5 h-5" />
              <span className="font-semibold">Pricing Plans</span>
            </div>
            <h2 className="section-title">
              Choose Your <span className="text-gradient">Perfect Plan</span>
            </h2>
            <p className="section-subtitle">
              Select the rental plan that best fits your needs and budget
            </p>
          </div>

          {/* Pricing Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {pricingPlans.map((plan, index) => {
              const Icon = plan.icon;
              const gradientClass = getPlanColor(plan.color);
              
              return (
                <div
                  key={index}
                  className={`relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden transform hover:scale-105 ${
                    plan.popular ? 'ring-4 ring-blue-500 ring-opacity-50' : ''
                  }`}
                >
                  {plan.popular && (
                    <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-blue-600 to-blue-700 text-white text-center py-2 text-sm font-semibold">
                      <div className="flex items-center justify-center space-x-1">
                        <Zap className="w-4 h-4" />
                        <span>MOST POPULAR</span>
                      </div>
                    </div>
                  )}
                  
                  <div className={`p-8 ${plan.popular ? 'pt-12' : ''}`}>
                    <div className="text-center mb-6">
                      <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r ${gradientClass} text-white mb-4`}>
                        <Icon className="w-8 h-8" />
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                      <div className="flex items-baseline justify-center">
                        <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                        <span className="text-gray-500 ml-1">/{plan.period}</span>
                      </div>
                    </div>

                    <div className="space-y-3 mb-6">
                      {plan.features.map((feature, featureIndex) => (
                        <div key={featureIndex} className="flex items-center space-x-3">
                          <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                          <span className="text-gray-700 text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>

                    <div className="mb-6">
                      <h4 className="text-sm font-semibold text-gray-900 mb-3">Available Vehicles:</h4>
                      <div className="flex flex-wrap gap-2">
                        {plan.vehicles.map((vehicle, vehicleIndex) => (
                          <span
                            key={vehicleIndex}
                            className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium"
                          >
                            {vehicle}
                          </span>
                        ))}
                      </div>
                    </div>

                    <Link
                      to="/fleet"
                      className={`w-full py-3 px-6 rounded-lg font-semibold text-center transition-all duration-300 transform hover:scale-105 ${
                        plan.popular
                          ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg hover:shadow-xl'
                          : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                      }`}
                    >
                      Select Plan
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Additional Services */}
          <div className="mb-16">
            <div className="section-header">
              <div className="section-badge">
                <Star className="w-5 h-5" />
                <span className="font-semibold">Add-On Services</span>
              </div>
              <h2 className="section-title">
                Additional <span className="text-gradient">Services</span>
              </h2>
              <p className="section-subtitle">
                Enhance your rental experience with our premium add-ons
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {additionalServices.map((service, index) => {
                const Icon = service.icon;
                const colorClass = getServiceColor(service.color);
                
                return (
                  <div
                    key={index}
                    className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                  >
                    <div className="flex items-start space-x-4">
                      <div className={`p-3 rounded-lg ${colorClass} flex-shrink-0`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">{service.name}</h3>
                        <p className="text-gray-600 text-sm mb-3">{service.description}</p>
                        <div className="text-xl font-bold text-blue-600">{service.price}</div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Why Choose Us */}
          <div className="mb-16">
            <div className="section-header">
              <div className="section-badge">
                <Award className="w-5 h-5" />
                <span className="font-semibold">Our Advantages</span>
              </div>
              <h2 className="section-title">
                Why Choose <span className="text-gradient">RentalHub</span>
              </h2>
              <p className="section-subtitle">
                We offer the best value and service in the industry
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon;
                const colorClass = getServiceColor(benefit.color);
                
                return (
                  <div
                    key={index}
                    className="text-center group"
                  >
                    <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full ${colorClass} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="w-8 h-8" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{benefit.title}</h3>
                    <p className="text-gray-600 text-sm">{benefit.description}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* CTA Section */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-center text-white">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
              <p className="text-blue-100 mb-6">
                Browse our fleet and find the perfect vehicle for your needs
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/fleet" className="btn-white">
                  Browse Fleet
                </Link>
                <Link to="/contact" className="btn-outline border-white text-white hover:bg-white hover:text-blue-600">
                  Contact Sales
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default PricingPage;
