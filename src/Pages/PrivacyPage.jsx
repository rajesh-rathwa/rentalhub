import React from 'react';
import { Link } from 'react-router-dom';
import Hero from '../Components/Hero.jsx';
import { 
  Shield, 
  User, 
  Phone, 
  Mail, 
  Clock, 
  Database, 
  Lock, 
  Eye, 
  Share2, 
  CheckCircle, 
  Cookie,
  Globe,
  FileText,
  Users,
  AlertTriangle
} from 'lucide-react';

const PrivacyPage = () => {
  const sections = [
    {
      title: 'Information We Collect',
      icon: Database,
      color: 'blue',
      content: [
        'Personal identification information (name, address, phone, email)',
        'Driver\'s license details and date of birth',
        'Payment information and billing address',
        'Rental history and preferences',
        'IP address and device information',
        'Communication records with our customer service'
      ]
    },
    {
      title: 'How We Use Your Information',
      icon: Eye,
      color: 'purple',
      content: [
        'To process and confirm rental reservations',
        'To provide customer support and service',
        'To process payments and prevent fraud',
        'To improve our services and website functionality',
        'To send promotional communications (with consent)',
        'To comply with legal and regulatory requirements'
      ]
    },
    {
      title: 'Information Sharing',
      icon: Share2,
      color: 'green',
      content: [
        'We do not sell, rent, or trade your personal information',
        'We may share information with service providers (payment processors, insurance companies)',
        'We may disclose information when required by law or to protect our rights',
        'We may share aggregated, anonymized data for analytics purposes',
        'Business partners may receive information for joint marketing purposes (with consent)'
      ]
    },
    {
      title: 'Data Security',
      icon: Lock,
      color: 'red',
      content: [
        'SSL encryption for all online transactions',
        'Secure payment processing through PCI-compliant providers',
        'Regular security audits and vulnerability assessments',
        'Employee training on data protection practices',
        'Limited access to personal information on need-to-know basis',
        'Secure storage and transmission of data'
      ]
    },
    {
      title: 'Your Rights',
      icon: User,
      color: 'indigo',
      content: [
        'Access to your personal information',
        'Ability to correct inaccurate information',
        'Option to opt out of marketing communications',
        'Request deletion of your account and personal data',
        'Data portability to other service providers',
        'Right to file a complaint with data protection authorities',
        'Right to know what personal information we have collected about you'
      ]
    },
    {
      title: 'Cookies and Tracking',
      icon: Cookie,
      color: 'orange',
      content: [
        'Essential cookies for website functionality',
        'Analytics cookies to understand user behavior',
        'Advertising cookies for personalized content',
        'You can control cookies through your browser settings',
        'Cookie consent required for personalized experiences'
      ]
    }
  ];

  const getColorClasses = (color) => {
    const colorMap = {
      blue: 'from-blue-600 to-blue-700',
      purple: 'from-purple-600 to-purple-700',
      green: 'from-green-600 to-green-700',
      red: 'from-red-600 to-red-700',
      indigo: 'from-indigo-600 to-indigo-700',
      orange: 'from-orange-600 to-orange-700'
    };
    return colorMap[color] || colorMap.blue;
  };

  return (
    <>
      <Hero title="Privacy Policy" subtitle="Your privacy is important to us - Learn how we protect your data"/>
      
      <div className="py-16 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container mx-auto px-4">
          {/* Section Header */}
          <div className="section-header">
            <div className="section-badge">
              <Shield className="w-5 h-5" />
              <span className="font-semibold">Privacy Protection</span>
            </div>
            <h2 className="section-title">
              Privacy <span className="text-gradient">Policy</span>
            </h2>
            <p className="section-subtitle">
              At RentalHub, we are committed to protecting your privacy and ensuring the security 
              of your personal information. This policy explains how we collect, use, and safeguard 
              your data when you use our rental services.
            </p>
          </div>

          {/* Privacy Commitment Card */}
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-12 border-l-4 border-green-600">
            <div className="flex items-start space-x-4">
              <div className="bg-green-100 rounded-full p-3 flex-shrink-0">
                <Shield className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Our Privacy Commitment</h3>
                <p className="text-gray-600 leading-relaxed">
                  We take your privacy seriously and implement industry-standard security measures 
                  to protect your personal information. Your trust is important to us, and we're 
                  transparent about how we handle your data.
                </p>
              </div>
            </div>
          </div>

          {/* Privacy Sections */}
          <div className="space-y-8">
            {sections.map((section, index) => {
              const Icon = section.icon;
              const gradientClass = getColorClasses(section.color);
              
              return (
                <div key={index} className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden">
                  <div className={`bg-gradient-to-r ${gradientClass} p-6`}>
                    <div className="flex items-center space-x-4">
                      <div className="bg-white/20 rounded-full p-3">
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-white">{section.title}</h3>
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
                          <span className="text-gray-700 leading-relaxed">{item}</span>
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
        <div className="container mx-auto px-4">
          <div className="text-center text-white">
            <div className="section-header">
              <div className="section-badge bg-white/20 text-white">
                <Users className="w-5 h-5" />
                <span className="font-semibold">Privacy Questions</span>
              </div>
              <h2 className="section-title text-white">
                Contact <span className="text-white">Information</span>
              </h2>
              <p className="section-subtitle text-blue-100">
                Questions about your privacy? We're here to help
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto mt-12">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:bg-white/20 transition-all duration-300">
                <div className="bg-white/20 rounded-full p-4 w-16 h-16 mx-auto mb-6">
                  <User className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">Privacy Officer</h3>
                <p className="text-blue-100 text-lg mb-2">privacy@rentalhub.com</p>
                <p className="text-blue-200 text-sm">Response within 48 hours</p>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:bg-white/20 transition-all duration-300">
                <div className="bg-white/20 rounded-full p-4 w-16 h-16 mx-auto mb-6">
                  <Phone className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">Support Hotline</h3>
                <p className="text-blue-100 text-lg mb-2">+1 (555) 123-4567</p>
                <p className="text-blue-200 text-sm">24/7 Availability</p>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:bg-white/20 transition-all duration-300">
                <div className="bg-white/20 rounded-full p-4 w-16 h-16 mx-auto mb-6">
                  <Mail className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">General Inquiries</h3>
                <p className="text-blue-100 text-lg mb-2">info@rentalhub.com</p>
                <p className="text-blue-200 text-sm">Mon-Fri: 8AM-6PM</p>
              </div>
            </div>

            <div className="mt-12">
              <Link to="/contact" className="btn-white">
                Contact Privacy Team
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Notice */}
      <div className="py-8 bg-gray-900 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <div className="mb-6">
              <div className="flex items-center justify-center space-x-2 mb-2">
                <AlertTriangle className="w-5 h-5 text-yellow-400" />
                <span className="text-gray-300">Policy Updates</span>
              </div>
              <p className="text-gray-400">
                This privacy policy was last updated on {new Date().toLocaleDateString()}.
                We may update this policy periodically to reflect changes in our practices.
              </p>
            </div>
            
            <div className="flex flex-wrap justify-center space-x-6">
              <Link to="/terms" className="text-gray-400 hover:text-blue-400 transition-colors text-sm">
                Terms of Service
              </Link>
              <span className="text-gray-600">•</span>
              <Link to="/faq" className="text-gray-400 hover:text-blue-400 transition-colors text-sm">
                FAQ
              </Link>
              <span className="text-gray-600">•</span>
              <Link to="/contact" className="text-gray-400 hover:text-blue-400 transition-colors text-sm">
                Contact Us
              </Link>
              <span className="text-gray-600">•</span>
              <Link to="/fleet" className="text-gray-400 hover:text-blue-400 transition-colors text-sm">
                Our Services
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default PrivacyPage;
