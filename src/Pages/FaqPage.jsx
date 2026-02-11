import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Hero from '../Components/Hero.jsx';
import { 
  HelpCircle, 
  CreditCard, 
  Car, 
  Shield, 
  FileText, 
  ChevronDown, 
  ChevronUp, 
  Phone, 
  Mail, 
  Clock,
  MessageCircle,
  Star
} from 'lucide-react';

const FaqPage = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [expandedItems, setExpandedItems] = useState([]);

  const categories = [
    { 
      id: 'all', 
      name: 'All Questions', 
      icon: HelpCircle,
      description: 'View all frequently asked questions'
    },
    { 
      id: 'booking', 
      name: 'Booking & Payment', 
      icon: CreditCard,
      description: 'Questions about reservations and payments'
    },
    { 
      id: 'vehicles', 
      name: 'Vehicle Information', 
      icon: Car,
      description: 'Learn about our vehicle fleet'
    },
    { 
      id: 'insurance', 
      name: 'Insurance & Coverage', 
      icon: Shield,
      description: 'Insurance options and coverage details'
    },
    { 
      id: 'policies', 
      name: 'Policies & Terms', 
      icon: FileText,
      description: 'Our rental policies and terms'
    }
  ];

  const faqs = {
    all: [
      {
        question: 'How do I make a reservation?',
        answer: 'You can make a reservation through our website by selecting your desired vehicle, dates, and location. Simply click the "Book Now" button, fill in your details, and confirm your booking. You\'ll receive an instant confirmation via email.',
        category: 'booking'
      },
      {
        question: 'What payment methods do you accept?',
        answer: 'We accept all major credit cards (Visa, MasterCard, American Express), debit cards, and PayPal. Payment is processed securely at the time of booking, and you\'ll only be charged after your reservation is confirmed.',
        category: 'booking'
      },
      {
        question: 'Can I modify or cancel my reservation?',
        answer: 'Yes, you can modify or cancel your reservation up to 24 hours before the pickup time without any penalty. Cancellations made within 24 hours may be subject to a small fee. Modifications can be made through your online account or by calling our customer service.',
        category: 'booking'
      },
      {
        question: 'What documents do I need to rent a vehicle?',
        answer: 'You\'ll need a valid driver\'s license, credit card in your name, and a form of identification. International customers may need an International Driving Permit (IDP) and passport. The minimum age requirement is 21 years old.',
        category: 'booking'
      }
    ],
    booking: [
      {
        question: 'Is insurance included in the rental price?',
        answer: 'Basic insurance is included in all our rental prices. However, we offer additional coverage options for zero deductible and enhanced protection. You can choose the coverage that best suits your needs.',
        category: 'insurance'
      },
      {
        question: 'What happens if I return the vehicle late?',
        answer: 'Late returns are subject to additional charges. Vehicles returned more than 2 hours late may incur a full day\'s rental fee. We recommend returning on time to avoid any extra charges.',
        category: 'booking'
      },
      {
        question: 'Can I add an additional driver?',
        answer: 'Yes, additional drivers can be added for a daily fee. All additional drivers must meet the same age and license requirements as the primary renter and must be present at the time of pickup.',
        category: 'booking'
      }
    ],
    vehicles: [
      {
        question: 'What types of vehicles do you offer?',
        answer: 'We offer a wide range of vehicles including economy cars, sedans, SUVs, luxury vehicles, trucks, and vans. All our vehicles are regularly maintained and equipped with modern features like GPS, air conditioning, and safety systems.',
        category: 'vehicles'
      },
      {
        question: 'Are your vehicles smoke-free?',
        answer: 'Yes, all our vehicles are 100% smoke-free. Smoking is strictly prohibited in any of our rental vehicles. Violation of this policy may result in additional cleaning fees.',
        category: 'vehicles'
      },
      {
        question: 'Can I request a specific vehicle model?',
        answer: 'While we can\'t guarantee a specific model, you can indicate your preference during booking, and we\'ll do our best to accommodate your request based on availability.',
        category: 'vehicles'
      }
    ],
    insurance: [
      {
        question: 'What does the basic insurance cover?',
        answer: 'Basic insurance covers collision damage, liability, and theft protection with a standard deductible. It provides comprehensive coverage for most rental scenarios.',
        category: 'insurance'
      },
      {
        question: 'What is the difference between basic and premium insurance?',
        answer: 'Premium insurance offers zero deductible, enhanced coverage for personal belongings, and includes roadside assistance. It provides complete peace of mind during your rental period.',
        category: 'insurance'
      },
      {
        question: 'Can I use my personal auto insurance?',
        answer: 'Yes, if you have personal auto insurance that covers rental vehicles, you can provide proof of coverage at pickup. However, please check with your insurance provider beforehand to ensure adequate coverage.',
        category: 'insurance'
      }
    ],
    policies: [
      {
        question: 'What is your fuel policy?',
        answer: 'Vehicles should be returned with the same fuel level as received. We offer both full-to-full and full-to-empty options. Fuel charges are based on current market rates at the time of rental.',
        category: 'policies'
      },
      {
        question: 'What is your mileage policy?',
        answer: 'All rentals include a daily mileage allowance. Additional mileage is charged at a competitive per-mile rate. Weekly and monthly rentals offer discounted mileage packages.',
        category: 'policies'
      },
      {
        question: 'What are your age requirements?',
        answer: 'The minimum age to rent a vehicle is 21 years old. Drivers under 25 may be subject to additional young driver fees. A valid driver\'s license must be presented at pickup.',
        category: 'policies'
      },
      {
        question: 'What is your cancellation policy?',
        answer: 'Free cancellation up to 24 hours before pickup. Cancellations within 24 hours may incur a fee equal to one day\'s rental. No-shows are charged the full rental amount.',
        category: 'policies'
      }
    ]
  };

  const toggleExpanded = (index) => {
    setExpandedItems(prev => 
      prev.includes(index) 
        ? prev.filter(item => item !== index)
        : [...prev, index]
    );
  };

  const filteredFaqs = activeCategory === 'all' 
    ? Object.values(faqs).flat()
    : faqs[activeCategory] || [];

  return (
    <>
      <Hero title="FAQ" subtitle="Find answers to common questions about our rental services"/>
      
      <div className="py-16 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container mx-auto px-4">
          {/* Section Header */}
          <div className="section-header">
            <div className="section-badge">
              <HelpCircle className="w-5 h-5" />
              <span className="font-semibold">Help Center</span>
            </div>
            <h2 className="section-title">
              Frequently Asked <span className="text-gradient">Questions</span>
            </h2>
            <p className="section-subtitle">
              Find answers to common questions about our rental services and policies
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Category Filter */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
                <h3 className="text-lg font-semibold text-gray-900 mb-6 flex items-center">
                  <HelpCircle className="w-5 h-5 mr-2 text-blue-600" />
                  Categories
                </h3>
                <div className="space-y-2">
                  {categories.map((category) => {
                    const Icon = category.icon;
                    return (
                      <button
                        key={category.id}
                        onClick={() => setActiveCategory(category.id)}
                        className={`w-full text-left p-3 rounded-xl transition-all duration-300 group ${
                          activeCategory === category.id
                            ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-lg transform scale-105'
                            : 'bg-gray-50 hover:bg-gray-100 text-gray-700 hover:text-blue-600'
                        }`}
                      >
                        <div className="flex items-center space-x-3">
                          <div className={`p-2 rounded-lg ${
                            activeCategory === category.id
                              ? 'bg-white/20'
                              : 'bg-blue-100 group-hover:bg-blue-200'
                          }`}>
                            <Icon className={`w-4 h-4 ${
                              activeCategory === category.id
                                ? 'text-white'
                                : 'text-blue-600'
                            }`} />
                          </div>
                          <div>
                            <div className="font-medium text-sm">{category.name}</div>
                            <div className={`text-xs ${
                              activeCategory === category.id
                                ? 'text-blue-100'
                                : 'text-gray-500'
                            }`}>
                              {category.description}
                            </div>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* FAQ List */}
            <div className="lg:col-span-3">
              <div className="space-y-4">
                {filteredFaqs.map((faq, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden"
                  >
                    <button
                      onClick={() => toggleExpanded(index)}
                      className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors duration-200"
                    >
                      <div className="flex items-center space-x-3 flex-1">
                        <div className="bg-blue-100 rounded-lg p-2">
                          <HelpCircle className="w-5 h-5 text-blue-600" />
                        </div>
                        <span className="font-semibold text-gray-900 text-lg">
                          {faq.question}
                        </span>
                      </div>
                      <div className={`transform transition-transform duration-300 ${
                        expandedItems.includes(index) ? 'rotate-180' : ''
                      }`}>
                        <ChevronDown className="w-5 h-5 text-gray-400" />
                      </div>
                    </button>
                    <div className={`overflow-hidden transition-all duration-300 ${
                      expandedItems.includes(index) ? 'max-h-96' : 'max-h-0'
                    }`}>
                      <div className="px-6 pb-4">
                        <div className="pl-11">
                          <p className="text-gray-600 leading-relaxed">
                            {faq.answer}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {filteredFaqs.length === 0 && (
                <div className="text-center py-12">
                  <div className="bg-gray-100 rounded-full p-4 w-16 h-16 mx-auto mb-4">
                    <HelpCircle className="w-8 h-8 text-gray-400" />
                  </div>
                  <p className="text-gray-500">No questions found in this category.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Still Have Questions Section */}
      <div className="py-16 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="container mx-auto px-4">
          <div className="text-center text-white">
            <div className="section-header">
              <div className="section-badge bg-white/20 text-white">
                <MessageCircle className="w-5 h-5" />
                <span className="font-semibold">Need More Help?</span>
              </div>
              <h2 className="section-title text-white">
                Still Have <span className="text-white">Questions?</span>
              </h2>
              <p className="section-subtitle text-blue-100">
                Our customer support team is here to help you with any inquiries
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto mt-12">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:bg-white/20 transition-all duration-300">
                <div className="bg-white/20 rounded-full p-4 w-16 h-16 mx-auto mb-6">
                  <Phone className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">Call Us</h3>
                <p className="text-blue-100 text-lg mb-2">+1 (555) 123-4567</p>
                <p className="text-blue-200 text-sm flex items-center justify-center">
                  <Clock className="w-4 h-4 mr-1" />
                  Mon-Fri: 8AM-8PM, Sat: 9AM-5PM
                </p>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:bg-white/20 transition-all duration-300">
                <div className="bg-white/20 rounded-full p-4 w-16 h-16 mx-auto mb-6">
                  <Mail className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">Email Support</h3>
                <p className="text-blue-100 text-lg mb-2">info@rentalhub.com</p>
                <p className="text-blue-200 text-sm">We respond within 24 hours</p>
              </div>
            </div>

            <div className="mt-12">
              <Link to="/contact" className="btn-white">
                Contact Support Team
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default FaqPage;
