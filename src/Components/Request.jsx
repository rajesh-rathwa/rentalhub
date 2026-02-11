import React from 'react';
import { Calendar, MapPin, Users, Star, Shield, Headphones, Clock, DollarSign } from 'lucide-react';

const Request = () => {
  return (
    <div className="bg-gradient-to-br from-blue-600 to-blue-700 text-white pt-16"> 
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Quick Reservation</h2>
            <p className="text-xl text-blue-100">
              Fill in your details and we'll get back to you within 24 hours
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20">
            <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Pickup Location */}
              <div className="space-y-2">
                <label className="flex items-center text-sm font-medium">
                  <MapPin className="w-4 h-4 mr-2" />
                  Pickup Location
                </label>
                <input
                  type="text"
                  placeholder="Enter pickup location"
                  className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-lg text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-white/50"
                />
              </div>

              {/* Drop-off Location */}
              <div className="space-y-2">
                <label className="flex items-center text-sm font-medium">
                  <MapPin className="w-4 h-4 mr-2" />
                  Drop-off Location
                </label>
                <input
                  type="text"
                  placeholder="Enter drop-off location"
                  className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-lg text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-white/50"
                />
              </div>

              {/* Pickup Date */}
              <div className="space-y-2">
                <label className="flex items-center text-sm font-medium">
                  <Calendar className="w-4 h-4 mr-2" />
                  Pickup Date
                </label>
                <input
                  type="date"
                  className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-white/50"
                />
              </div>

              {/* Return Date */}
              <div className="space-y-2">
                <label className="flex items-center text-sm font-medium">
                  <Calendar className="w-4 h-4 mr-2" />
                  Return Date
                </label>
                <input
                  type="date"
                  className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-white/50"
                />
              </div>

              {/* Vehicle Type */}
              <div className="space-y-2">
                <label className="flex items-center text-sm font-medium">
                  <Users className="w-4 h-4 mr-2" />
                  Vehicle Type
                </label>
                <select className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-white/50">
                  <option value="">Select vehicle type</option>
                  <option value="economy">Economy</option>
                  <option value="compact">Compact</option>
                  <option value="sedan">Sedan</option>
                  <option value="suv">SUV</option>
                  <option value="luxury">Luxury</option>
                  <option value="van">Van</option>
                </select>
              </div>

              {/* Number of Passengers */}
              <div className="space-y-2">
                <label className="flex items-center text-sm font-medium">
                  <Users className="w-4 h-4 mr-2" />
                  Number of Passengers
                </label>
                <select className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-white/50">
                  <option value="">Select passengers</option>
                  <option value="1">1 Passenger</option>
                  <option value="2">2 Passengers</option>
                  <option value="3">3 Passengers</option>
                  <option value="4">4 Passengers</option>
                  <option value="5">5 Passengers</option>
                  <option value="6">6+ Passengers</option>
                </select>
              </div>

              {/* Name */}
              <div className="space-y-2">
                <label className="text-sm font-medium">Full Name</label>
                <input
                  type="text"
                  placeholder="Enter your full name"
                  className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-lg text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-white/50"
                />
              </div>

              {/* Email */}
              <div className="space-y-2">
                <label className="text-sm font-medium">Email Address</label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-lg text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-white/50"
                />
              </div>

              {/* Phone */}
              <div className="space-y-2">
                <label className="text-sm font-medium">Phone Number</label>
                <input
                  type="tel"
                  placeholder="Enter your phone number"
                  className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-lg text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-white/50"
                />
              </div>

              {/* Special Requests */}
              <div className="space-y-2 md:col-span-2">
                <label className="text-sm font-medium">Special Requests (Optional)</label>
                <textarea
                  rows="3"
                  placeholder="Any special requirements or requests..."
                  className="w-full px-4 py-3 bg-white/20 border border-white/30 rounded-lg text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-white/50"
                ></textarea>
              </div>

              {/* Submit Button */}
              <div className="md:col-span-2">
                <button
                  type="submit"
                  className="w-full bg-white text-blue-600 font-semibold py-4 rounded-lg hover:bg-blue-50 transition-all duration-300 transform hover:scale-105 shadow-lg"
                >
                  Submit Reservation Request
                </button>
              </div>
            </form>
          </div>

          {/* Benefits */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-12">
            <div className="text-center">
              <div className="bg-white/20 rounded-full p-3 w-12 h-12 mx-auto mb-3 flex items-center justify-center">
                <Clock className="w-6 h-6" />
              </div>
              <h3 className="font-semibold mb-1">Quick Response</h3>
              <p className="text-sm text-blue-100">Get confirmation within hours</p>
            </div>
            <div className="text-center">
              <div className="bg-white/20 rounded-full p-3 w-12 h-12 mx-auto mb-3 flex items-center justify-center">
                <DollarSign className="w-6 h-6" />
              </div>
              <h3 className="font-semibold mb-1">Best Prices</h3>
              <p className="text-sm text-blue-100">Competitive rates guaranteed</p>
            </div>
            <div className="text-center">
              <div className="bg-white/20 rounded-full p-3 w-12 h-12 mx-auto mb-3 flex items-center justify-center">
                <Shield className="w-6 h-6" />
              </div>
              <h3 className="font-semibold mb-1">Fully Insured</h3>
              <p className="text-sm text-blue-100">Complete coverage included</p>
            </div>
            <div className="text-center">
              <div className="bg-white/20 rounded-full p-3 w-12 h-12 mx-auto mb-3 flex items-center justify-center">
                <Headphones className="w-6 h-6" />
              </div>
              <h3 className="font-semibold mb-1">24/7 Support</h3>
              <p className="text-sm text-blue-100">Always here to help</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Request;