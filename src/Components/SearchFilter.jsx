import React, { useState } from 'react';
import { 
  Search, 
  X, 
  Car, 
  DollarSign, 
  Settings, 
  Users,
  Filter,
  ChevronDown
} from 'lucide-react';

const SearchFilter = ({ onFilter }) => {
  const [filters, setFilters] = useState({
    type: '',
    priceRange: '',
    transmission: '',
    seats: '',
    searchTerm: ''
  });

  const vehicleTypes = ['Sedan', 'SUV', 'Truck', 'Van', 'Luxury', 'Convertible'];
  const priceRanges = ['Under $50', '$50-100', '$100-150', '$150-200', 'Over $200'];
  const transmissions = ['Automatic', 'Manual'];
  const seatOptions = ['2-4 seats', '5-7 seats', '8+ seats'];

  const handleChange = (field, value) => {
    const newFilters = { ...filters, [field]: value };
    setFilters(newFilters);
    onFilter(newFilters);
  };

  const clearFilters = () => {
    const clearedFilters = {
      type: '',
      priceRange: '',
      transmission: '',
      seats: '',
      searchTerm: ''
    };
    setFilters(clearedFilters);
    onFilter(clearedFilters);
  };

  const hasActiveFilters = Object.values(filters).some(value => value !== '');

  return (
    <div className="py-8 bg-white border-b border-gray-200">
      <div className="container mx-auto px-4">
        <div className="bg-gray-50 rounded-2xl shadow-lg p-6">
          {/* Filter Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <div className="bg-blue-100 rounded-lg p-3">
                <Filter className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900">Search Vehicles</h3>
                <p className="text-gray-600 text-sm">Find your perfect ride</p>
              </div>
            </div>
            {hasActiveFilters && (
              <button 
                onClick={clearFilters}
                className="flex items-center space-x-2 px-4 py-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors duration-200"
                aria-label="Clear all filters"
              >
                <X className="w-4 h-4" />
                <span className="font-medium">Clear All</span>
              </button>
            )}
          </div>
          
          {/* Filter Body */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {/* Search Term */}
            <div className="lg:col-span-2">
              <label htmlFor="searchTerm" className="block text-sm font-medium text-gray-700 mb-2">
                Search
              </label>
              <div className="relative">
                <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  id="searchTerm"
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                  placeholder="Search by make, model..."
                  value={filters.searchTerm}
                  onChange={(e) => handleChange('searchTerm', e.target.value)}
                />
              </div>
            </div>

            {/* Vehicle Type */}
            <div>
              <label htmlFor="type" className="block text-sm font-medium text-gray-700 mb-2">
                Vehicle Type
              </label>
              <div className="relative">
                <Car className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                <select
                  id="type"
                  className="w-full pl-10 pr-10 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 appearance-none"
                  value={filters.type}
                  onChange={(e) => handleChange('type', e.target.value)}
                >
                  <option value="">All Types</option>
                  {vehicleTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-3 w-5 h-5 text-gray-400 pointer-events-none" />
              </div>
            </div>

            {/* Price Range */}
            <div>
              <label htmlFor="priceRange" className="block text-sm font-medium text-gray-700 mb-2">
                Price Range
              </label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                <select
                  id="priceRange"
                  className="w-full pl-10 pr-10 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 appearance-none"
                  value={filters.priceRange}
                  onChange={(e) => handleChange('priceRange', e.target.value)}
                >
                  <option value="">Any Price</option>
                  {priceRanges.map(range => (
                    <option key={range} value={range}>{range}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-3 w-5 h-5 text-gray-400 pointer-events-none" />
              </div>
            </div>

            {/* Transmission */}
            <div>
              <label htmlFor="transmission" className="block text-sm font-medium text-gray-700 mb-2">
                Transmission
              </label>
              <div className="relative">
                <Settings className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                <select
                  id="transmission"
                  className="w-full pl-10 pr-10 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 appearance-none"
                  value={filters.transmission}
                  onChange={(e) => handleChange('transmission', e.target.value)}
                >
                  <option value="">Any</option>
                  {transmissions.map(trans => (
                    <option key={trans} value={trans}>{trans}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-3 w-5 h-5 text-gray-400 pointer-events-none" />
              </div>
            </div>

            {/* Seats */}
            <div>
              <label htmlFor="seats" className="block text-sm font-medium text-gray-700 mb-2">
                Seats
              </label>
              <div className="relative">
                <Users className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                <select
                  id="seats"
                  className="w-full pl-10 pr-10 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 appearance-none"
                  value={filters.seats}
                  onChange={(e) => handleChange('seats', e.target.value)}
                >
                  <option value="">Any</option>
                  {seatOptions.map(option => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-3 w-5 h-5 text-gray-400 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Active Filters Display */}
          {hasActiveFilters && (
            <div className="mt-6 pt-6 border-t border-gray-200">
              <div className="flex flex-wrap gap-2">
                {Object.entries(filters).map(([key, value]) => {
                  if (value) {
                    return (
                      <span
                        key={key}
                        className="inline-flex items-center space-x-2 px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium"
                      >
                        <span>{value}</span>
                        <button
                          onClick={() => handleChange(key, '')}
                          className="text-blue-500 hover:text-blue-700"
                          aria-label={`Remove ${key} filter`}
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    );
                  }
                  return null;
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchFilter;
