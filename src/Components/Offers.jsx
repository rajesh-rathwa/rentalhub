import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Tag, 
  Clock, 
  MapPin, 
  Star, 
  Calendar, 
  Users, 
  Car,
  Percent,
  Gift,
  Zap
} from 'lucide-react';
import offer1 from '../images/offer-1-720x480.jpg';
import offer2 from '../images/offer-2-720x480.jpg';
import offer3 from '../images/offer-3-720x480.jpg';

const Offers = () => {
  const offers = [
    {
      id: 1,
      title: "Weekend Getaway Special",
      description: "Perfect for your weekend trips with unlimited mileage and comprehensive insurance",
      price: 89,
      originalPrice: 120,
      period: "per weekend",
      image: offer1,
      badge: "25% OFF",
      features: ["Unlimited Mileage", "Insurance Included", "GPS Navigation"],
      validUntil: "Dec 31, 2024",
      category: "Weekend Deals"
    },
    {
      id: 2,
      title: "Business Travel Package",
      description: "Professional service with priority support and premium vehicle selection",
      price: 150,
      originalPrice: 200,
      period: "per day",
      image: offer2,
      badge: "POPULAR",
      features: ["Priority Support", "Premium Vehicles", "Flexible Booking"],
      validUntil: "Jan 15, 2025",
      category: "Business"
    },
    {
      id: 3,
      title: "Monthly Subscription",
      description: "Best value for long-term rentals with maintenance and 24/7 roadside assistance",
      price: 999,
      originalPrice: 1499,
      period: "per month",
      image: offer3,
      badge: "BEST VALUE",
      features: ["Maintenance Included", "24/7 Support", "Vehicle Swap"],
      validUntil: "Limited Time",
      category: "Subscription"
    }
  ];

  return (
    <div className="bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-badge">
            <Gift className="w-5 h-5" />
            <span className="font-semibold">Limited Time Offers</span>
          </div>
          <h2 className="section-title">
            Special <span className="text-gradient">Deals & Offers</span>
          </h2>
          <p className="section-subtitle">
            Take advantage of our exclusive promotions and save big on your next rental
          </p>
        </div>

        {/* Offers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {offers.map((offer) => (
            <div
              key={offer.id}
              className="group relative bg-white rounded-2xl shadow-lg overflow-hidden transform hover:scale-105 transition-all duration-500 hover:shadow-2xl"
            >
              {/* Badge */}
              <div className="absolute top-4 left-4 z-10">
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ${
                  offer.badge === 'POPULAR' ? 'bg-red-500 text-white' :
                  offer.badge === 'BEST VALUE' ? 'bg-green-500 text-white' :
                  'bg-blue-500 text-white'
                }`}>
                  {offer.badge === 'POPULAR' && <Zap className="w-3 h-3 mr-1" />}
                  {offer.badge === 'BEST VALUE' && <Star className="w-3 h-3 mr-1" />}
                  {offer.badge === '25% OFF' && <Percent className="w-3 h-3 mr-1" />}
                  {offer.badge}
                </span>
              </div>

              {/* Category Badge */}
              <div className="absolute top-4 right-4 z-10">
                <span className="bg-white/90 backdrop-blur-sm text-gray-700 px-3 py-1 rounded-full text-xs font-medium">
                  {offer.category}
                </span>
              </div>

              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={offer.image}
                  alt={offer.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="mb-4">
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                    {offer.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {offer.description}
                  </p>
                </div>

                {/* Features */}
                <div className="mb-4">
                  <div className="flex flex-wrap gap-2">
                    {offer.features.map((feature, index) => (
                      <span
                        key={index}
                        className="inline-flex items-center text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded-full"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Price */}
                <div className="mb-4">
                  <div className="flex items-baseline space-x-2">
                    <span className="text-3xl font-bold text-gray-900">
                      ${offer.price}
                    </span>
                    <span className="text-gray-500">/{offer.period}</span>
                    {offer.originalPrice && (
                      <span className="text-lg text-gray-400 line-through">
                        ${offer.originalPrice}
                      </span>
                    )}
                  </div>
                </div>

                {/* Valid Until */}
                <div className="flex items-center text-sm text-gray-500 mb-4">
                  <Clock className="w-4 h-4 mr-1" />
                  <span>Valid until {offer.validUntil}</span>
                </div>

                {/* Action Button */}
                <Link
                  to="/fleet"
                  className="block w-full btn-primary text-center"
                >
                  Book Now & Save
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">
              Don't See What You're Looking For?
            </h3>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
              Contact our team and we'll create a custom package tailored to your specific needs
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="btn-white"
              >
                Get Custom Quote
              </Link>
              <Link
                to="/fleet"
                className="btn-outline"
              >
                View All Vehicles
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Offers;