import React from 'react';
import { Users, Briefcase, DoorOpen, Settings, Star, MapPin, Calendar, ChevronLeft, ChevronRight, Car } from 'lucide-react';
import product1 from '../images/product-1-720x480.jpg';
import product2 from '../images/product-2-720x480.jpg';
import product3 from '../images/product-3-720x480.jpg';
import product4 from '../images/product-4-720x480.jpg';
import product5 from '../images/product-5-720x480.jpg';
import product6 from '../images/product-6-720x480.jpg';
import BookingModal from './BookingModal.jsx';

const Fleet = ({ filters = {} }) => {
  const vehicles = [
    {
      id: 1,
      name: "Luxury Sedan",
      type: "Premium",
      price: 120,
      image: product1,
      passengers: 5,
      luggage: 4,
      doors: 4,
      transmission: "Automatic",
      rating: 4.8,
      features: ["Leather Seats", "GPS", "Bluetooth"]
    },
    {
      id: 2,
      name: "SUV Elite",
      type: "SUV",
      price: 150,
      image: product2,
      passengers: 7,
      luggage: 6,
      doors: 5,
      transmission: "Automatic",
      rating: 4.9,
      features: ["AWD", "Panoramic Roof", "Premium Audio"]
    },
    {
      id: 3,
      name: "Sports Coupe",
      type: "Sports",
      price: 200,
      image: product3,
      passengers: 2,
      luggage: 2,
      doors: 2,
      transmission: "Manual",
      rating: 4.7,
      features: ["Turbo Engine", "Sport Mode", "Carbon Fiber"]
    },
    {
      id: 4,
      name: "Family Van",
      type: "Minivan",
      price: 100,
      image: product4,
      passengers: 8,
      luggage: 8,
      doors: 5,
      transmission: "Automatic",
      rating: 4.6,
      features: ["Sliding Doors", "Entertainment System", "Extra Storage"]
    },
    {
      id: 5,
      name: "Electric Compact",
      type: "Eco",
      price: 80,
      image: product5,
      passengers: 4,
      luggage: 3,
      doors: 4,
      transmission: "Automatic",
      rating: 4.5,
      features: ["Zero Emissions", "Fast Charging", "Smart Display"]
    },
    {
      id: 6,
      name: "Convertible",
      type: "Luxury",
      price: 250,
      image: product6,
      passengers: 4,
      luggage: 2,
      doors: 2,
      transmission: "Automatic",
      rating: 4.9,
      features: ["Hard Top", "Premium Sound", "Cruise Control"]
    }
  ];

  return ( 
    <div className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-badge">
            <Car className="w-5 h-5" />
            <span className="font-semibold">Our Vehicles</span>
          </div>
          <h2 className="section-title">Our Premium <span className="text-gradient">Fleet</span></h2>
          <p className="section-subtitle">
            Choose from our wide selection of well-maintained vehicles. From economy to luxury, we have the perfect ride for your needs.
          </p>
        </div>

        {/* Vehicle Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {vehicles.map((vehicle) => (
            <div
              key={vehicle.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden transform hover:scale-105 transition-all duration-300 hover:shadow-2xl"
            >
              {/* Image Container */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={vehicle.image}
                  alt={vehicle.name}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {vehicle.type}
                  </span>
                </div>
                <div className="absolute top-4 right-4">
                  <div className="flex items-center bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full">
                    <Star className="w-4 h-4 text-yellow-500 fill-current" />
                    <span className="text-sm font-medium ml-1">{vehicle.rating}</span>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-1">{vehicle.name}</h3>
                    <div className="flex items-center text-gray-600">
                      <MapPin className="w-4 h-4 mr-1" />
                      <span className="text-sm">Available Now</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-blue-600">
                      ${vehicle.price}
                    </div>
                    <div className="text-sm text-gray-500">per day</div>
                  </div>
                </div>

                {/* Vehicle Specs */}
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="flex items-center text-gray-600">
                    <Users className="w-4 h-4 mr-2 text-blue-500" />
                    <span className="text-sm">{vehicle.passengers} Passengers</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Briefcase className="w-4 h-4 mr-2 text-blue-500" />
                    <span className="text-sm">{vehicle.luggage} Luggage</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <DoorOpen className="w-4 h-4 mr-2 text-blue-500" />
                    <span className="text-sm">{vehicle.doors} Doors</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Settings className="w-4 h-4 mr-2 text-blue-500" />
                    <span className="text-sm">{vehicle.transmission}</span>
                  </div>
                </div>

                {/* Features */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {vehicle.features.map((feature, index) => (
                    <span
                      key={index}
                      className="bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-xs font-medium"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <button
                    data-bs-toggle="modal"
                    data-bs-target="#exampleModal"
                    className="flex-1 btn-primary"
                  >
                    Book Now
                  </button>
                  <button className="flex-1 btn-outline">
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex justify-center mt-12">
          <nav className="flex items-center space-x-2" aria-label="Fleet pagination">
            <button className="p-2 rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button className="px-4 py-2 rounded-lg bg-blue-600 text-white font-medium">1</button>
            <button className="px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors">2</button>
            <button className="px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors">3</button>
            <button className="p-2 rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors">
              <ChevronRight className="w-5 h-5" />
            </button>
          </nav>
        </div>
      </div>
      <BookingModal />
    </div>
  );
};

export default Fleet;