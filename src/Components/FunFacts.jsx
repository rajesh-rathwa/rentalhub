import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Users, 
  Car, 
  MapPin, 
  Award, 
  Clock, 
  Star,
  TrendingUp,
  Shield,
  Headphones,
  CheckCircle
} from 'lucide-react';
import aboutImage from '../images/about-1-570x350.jpg';

const FunFacts = () => {
  const stats = [
    {
      id: 1,
      number: "10,000+",
      label: "Happy Customers",
      icon: Users,
      description: "Satisfied clients nationwide"
    },
    {
      id: 2,
      number: "500+",
      label: "Vehicle Fleet",
      icon: Car,
      description: "Premium vehicles available"
    },
    {
      id: 3,
      number: "50+",
      label: "Cities Covered",
      icon: MapPin,
      description: "Service locations nationwide"
    },
    {
      id: 4,
      number: "15+",
      label: "Years Experience",
      icon: Award,
      description: "Industry excellence"
    }
  ];

  const features = [
    {
      icon: Shield,
      title: "Fully Insured",
      description: "Comprehensive coverage for all rentals"
    },
    {
      icon: Headphones,
      title: "24/7 Support",
      description: "Round-the-clock customer assistance"
    },
    {
      icon: TrendingUp,
      title: "Best Rates",
      description: "Competitive pricing guaranteed"
    },
    {
      icon: CheckCircle,
      title: "Quality Assured",
      description: "Well-maintained, modern vehicles"
    }
  ];

  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-badge">
            <Star className="w-5 h-5" />
            <span className="font-semibold">Company Overview</span>
          </div>
          <h2 className="section-title">
            Get to Know <span className="text-gradient">Our Company</span>
          </h2>
          <p className="section-subtitle">
            Your trusted partner for premium vehicle rentals with years of excellence in service
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Left Side - Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src={aboutImage} 
                alt="About RentalHub" 
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20"></div>
            </div>
            {/* Floating Stats */}
            <div className="absolute -bottom-6 -right-6 bg-white rounded-xl shadow-xl p-4">
              <div className="flex items-center space-x-3">
                <div className="bg-blue-600 rounded-lg p-2">
                  <Award className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900">15+</div>
                  <div className="text-sm text-gray-600">Years Experience</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Content */}
          <div className="space-y-6">
            <div>
              <span className="inline-flex items-center text-blue-600 font-semibold mb-2">
                <Clock className="w-5 h-5 mr-2" />
                Since 2009
              </span>
              <h3 className="text-3xl font-bold text-gray-900 mb-4">
                Leading the Vehicle Rental Industry
              </h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                RentalHub has been at the forefront of the vehicle rental industry, providing exceptional service and quality vehicles to customers across the nation. Our commitment to excellence has made us the preferred choice for both business and leisure travelers.
              </p>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div key={index} className="flex items-start space-x-3 p-4 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
                    <div className="bg-blue-100 rounded-lg p-2">
                      <Icon className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">{feature.title}</h4>
                      <p className="text-sm text-gray-600">{feature.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* CTA Button */}
            <div className="pt-4">
              <Link 
                to="/about" 
                className="inline-flex items-center space-x-2 btn-primary"
              >
                <span>Learn More About Us</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Our Achievements</h3>
            <p className="text-gray-600">Numbers that speak for our excellence</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.id} className="text-center group">
                  <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 mb-4 group-hover:shadow-lg transition-all duration-300">
                    <Icon className="w-8 h-8 text-blue-600 mx-auto mb-3" />
                    <div className="text-3xl font-bold text-gray-900 mb-1">
                      {stat.number}
                    </div>
                    <div className="text-sm font-semibold text-gray-700">
                      {stat.label}
                    </div>
                  </div>
                  <p className="text-xs text-gray-600">{stat.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">
              Ready to Experience the RentalHub Difference?
            </h3>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
              Join thousands of satisfied customers who trust us for their vehicle rental needs
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/fleet"
                className="btn-white"
              >
                Browse Our Fleet
              </Link>
              <Link
                to="/contact"
                className="btn-outline"
              >
                Get in Touch
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FunFacts;