import React from 'react';
import { Link } from 'react-router-dom';
import Hero from '../Components/Hero.jsx';
import { 
  FileText, 
  Phone, 
  Mail, 
  Clock, 
  Shield, 
  CreditCard, 
  Car, 
  Fuel,
  MapPin,
  CheckCircle,
  AlertCircle,
  Users,
  Calendar
} from 'lucide-react';

const TermsPage = () => {
  const currentYear = new Date().getFullYear();

  const sections = [
    {
      title: '1. Rental Agreement',
      icon: FileText,
      content: [
        'By booking a vehicle with RentalHub, you agree to these terms and conditions.',
        'A valid driver\'s license and credit card are required at pickup.',
        'Minimum age requirement is 21 years old.',
        'Renters are responsible for all traffic violations and parking tickets during the rental period.'
      ]
    },
    {
      title: '2. Payment and Pricing',
      icon: CreditCard,
      content: [
        'All prices are quoted in the local currency and include taxes.',
        'Payment is processed at the time of booking.',
        'Additional charges may apply for optional services or equipment.',
        'Refunds are processed according to our cancellation policy.'
      ]
    },
    {
      title: '3. Vehicle Use and Care',
      icon: Car,
      content: [
        'Vehicles must be returned in the same condition as received, reasonable wear and tear excepted.',
        'Smoking is strictly prohibited in all rental vehicles.',
        'Pets are not allowed unless prior arrangement is made and additional fees are paid.',
        'Vehicles may not be used for illegal activities or racing.'
      ]
    },
    {
      title: '4. Insurance and Liability',
      icon: Shield,
      content: [
        'Basic insurance is included in all rentals.',
        'Renter is responsible for the first $500 of any damage claim.',
        'Personal belongings are not covered by rental insurance.',
        'Renter must report any accidents to local authorities and RentalHub immediately.'
      ]
    },
    {
      title: '5. Cancellation Policy',
      icon: Calendar,
      content: [
        'Free cancellation up to 24 hours before pickup time.',
        'Cancellations within 24 hours incur a fee equal to one day\'s rental.',
        'No-shows (failure to pick up without notice) are charged the full rental amount.',
        'Modifications are subject to availability and may incur additional fees.'
      ]
    },
    {
      title: '6. Fuel Policy',
      icon: Fuel,
      content: [
        'Vehicles must be returned with the same fuel level as received.',
        'Full-to-full option available for an additional fee.',
        'Fuel charges are based on current market rates at time of rental.',
        'Renters are responsible for all fuel costs during the rental period.'
      ]
    },
    {
      title: '7. Mileage Policy',
      icon: MapPin,
      content: [
        'Daily mileage allowance varies by vehicle type.',
        'Additional mileage is charged at competitive per-mile rates.',
        'Unlimited mileage options available for long-term rentals.',
        'Odometer readings are recorded at pickup and return.'
      ]
    },
    {
      title: '8. Privacy and Data Protection',
      icon: Shield,
      content: [
        'Personal information is collected solely for rental purposes.',
        'We do not sell or rent customer information to third parties.',
        'Payment information is encrypted and securely processed.',
        'Customers have the right to access and modify their personal data.'
      ]
    }
  ];

  return (
    <>
      <Hero title="Terms & Conditions" subtitle="Please read our terms and conditions carefully before making a reservation"/>
      
      <div className="py-16 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container mx-auto px-4 container-overflow-fix">
          {/* Section Header */}
          <div className="section-header text-overflow-fix">
            <div className="section-badge">
              <FileText className="w-5 h-5" />
              <span className="font-semibold">Legal Information</span>
            </div>
            <h2 className="section-title">
              Terms & <span className="text-gradient">Conditions</span>
            </h2>
            <p className="section-subtitle">
              Last updated: {currentYear} • Please review these terms carefully before using our services
            </p>
          </div>

          {/* Introduction Card */}
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-12 border-l-4 border-blue-600">
            <div className="flex items-start space-x-4">
              <div className="bg-blue-100 rounded-full p-3 flex-shrink-0">
                <AlertCircle className="w-6 h-6 text-blue-600" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-xl font-bold text-gray-900 mb-3">Important Notice</h3>
                <p className="text-gray-600 leading-relaxed text-overflow-fix">
                  Welcome to RentalHub. Please read these terms and conditions carefully 
                  before making a reservation. By using our services, you agree to be bound 
                  by these terms. These terms govern your use of our vehicle rental services 
                  and constitute a legally binding agreement.
                </p>
              </div>
            </div>
          </div>

          {/* Terms Sections */}
          <div className="space-y-8">
            {sections.map((section, index) => {
              const Icon = section.icon;
              const sectionNumber = section.title.split('.')[0];
              const sectionTitle = section.title.substring(section.title.indexOf('.') + 1).trim();
              
              return (
                <div key={index} className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden">
                  <div className="bg-gradient-to-r from-blue-600 to-blue-700 p-6">
                    <div className="flex items-center space-x-4">
                      <div className="bg-white/20 rounded-full p-3 flex-shrink-0">
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-3">
                          <span className="bg-white/30 text-white font-bold text-lg px-3 py-1 rounded-full flex-shrink-0">
                            {sectionNumber}
                          </span>
                          <h3 className="text-2xl font-bold text-white truncate">{sectionTitle}</h3>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <ul className="space-y-4">
                      {section.content.map((item, itemIndex) => (
                        <li key={itemIndex} className="flex items-start space-x-3">
                          <div className="bg-green-100 rounded-full p-1 mt-1 flex-shrink-0">
                            <CheckCircle className="w-4 h-4 text-green-600" />
                          </div>
                          <span className="text-gray-700 leading-relaxed text-overflow-fix flex-1">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div className="py-16 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="container mx-auto px-4 container-overflow-fix">
          <div className="text-center text-white">
            <div className="section-header text-overflow-fix">
              <div className="section-badge bg-white/20 text-white">
                <Users className="w-5 h-5" />
                <span className="font-semibold">Need Help?</span>
              </div>
              <h2 className="section-title text-white">
                Contact <span className="text-white">Information</span>
              </h2>
              <p className="section-subtitle text-blue-100">
                If you have any questions about these terms, please contact us
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto mt-12">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:bg-white/20 transition-all duration-300">
                <div className="bg-white/20 rounded-full p-4 w-16 h-16 mx-auto mb-6">
                  <Phone className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">Customer Support</h3>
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
                <h3 className="text-xl font-bold text-white mb-3">Legal Support</h3>
                <p className="text-blue-100 text-lg mb-2">legal@rentalhub.com</p>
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

      {/* Footer Notice */}
      <div className="py-8 bg-gray-900 text-white">
        <div className="container mx-auto px-4 container-overflow-fix">
          <div className="text-center text-overflow-fix">
            <p className="text-gray-400">
              © {currentYear} RentalHub. All rights reserved. 
              These terms and conditions are subject to change without notice.
            </p>
            <div className="mt-4 flex flex-wrap justify-center items-center gap-4">
              <Link to="/privacy" className="text-gray-400 hover:text-blue-400 transition-colors text-sm">
                Privacy Policy
              </Link>
              <span className="text-gray-600">•</span>
              <Link to="/faq" className="text-gray-400 hover:text-blue-400 transition-colors text-sm">
                FAQ
              </Link>
              <span className="text-gray-600">•</span>
              <Link to="/contact" className="text-gray-400 hover:text-blue-400 transition-colors text-sm">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default TermsPage;
