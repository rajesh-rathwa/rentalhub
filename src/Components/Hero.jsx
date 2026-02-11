import React from 'react';
import { ChevronRight, Home, MapPin, Info } from 'lucide-react';

const Hero = (props) => {
  return (
    <div className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 pt-16">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Ccircle cx='30' cy='30' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>
      
      {/* Overlay Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/20"></div>
      
      <div className="relative container mx-auto px-4 container-overflow-fix">
        <div className="text-center text-overflow-fix">
          {/* Breadcrumb */}
          <nav className="flex flex-wrap items-center justify-center gap-2 text-white/80 text-sm mb-6 px-4">
            <div className="flex items-center space-x-2">
              <Home className="w-4 h-4" />
              <span>Home</span>
            </div>
            <ChevronRight className="w-4 h-4 flex-shrink-0" />
            <div className="flex items-center space-x-2">
              <MapPin className="w-4 h-4" />
              <span>Pages</span>
            </div>
            <ChevronRight className="w-4 h-4 flex-shrink-0" />
            <div className="flex items-center space-x-2">
              <Info className="w-4 h-4" />
              <span className="text-white font-medium">{props.title}</span>
            </div>
          </nav>
          
          {/* Main Title */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            {props.title}
          </h1>
          
          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-white/90 px-4 md:px-0 leading-relaxed">
            {props.subtitle || `Discover everything you need to know about ${props.title.toLowerCase()}`}
          </p>
          
          {/* Optional CTA */}
          {props.showCTA && (
            <div className="mt-8">
              <button className="bg-white text-blue-600 font-semibold py-3 px-8 rounded-lg hover:bg-blue-50 transition-all duration-300 transform hover:scale-105 shadow-xl">
                Get Started
              </button>
            </div>
          )}
        </div>
      </div>
      
     
    </div>
  );
};

export default Hero;