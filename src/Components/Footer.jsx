import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Send, 
  Facebook, 
  Twitter, 
  Instagram, 
  Linkedin, 
  Youtube,
  Car,
  Tag,
  HeadphonesIcon,
  HelpCircle,
  FileText,
  Shield,
  Heart
} from 'lucide-react';

const Footer = () => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [isSubscribing, setIsSubscribing] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLinkClick = (e, path) => {
    e.preventDefault();
    
    // If we're already on the target page, just scroll to top
    if (location.pathname === path) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      // Navigate to the new page
      navigate(path);
      // Multiple attempts to scroll to top for better reliability
      const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        // Fallback for browsers that don't support smooth scrolling
        if (window.pageYOffset > 0) {
          setTimeout(scrollToTop, 50);
        }
      };
      setTimeout(scrollToTop, 100);
    }
  };

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    if (!newsletterEmail || !newsletterEmail.includes('@')) {
      return;
    }

    setIsSubscribing(true);
    
    try {
      // Simulate newsletter subscription
      await new Promise(resolve => setTimeout(resolve, 1000));
      setNewsletterEmail('');
      alert('Thank you for subscribing to our newsletter!');
    } catch (error) {
      alert('Failed to subscribe. Please try again.');
    } finally {
      setIsSubscribing(false);
    }
  };

  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'About Us', href: '/about', icon: HelpCircle },
    { name: 'Our Fleet', href: '/fleet', icon: Car },
    { name: 'Pricing', href: '/pricing', icon: Tag },
    { name: 'Customer Support', href: '/contact', icon: HeadphonesIcon },
    { name: 'FAQ', href: '/faq', icon: HelpCircle },
    { name: 'Terms & Conditions', href: '/terms', icon: FileText },
    { name: 'Privacy Policy', href: '/privacy', icon: Shield }
  ];

  const socialLinks = [
    { name: 'Facebook', href: 'https://facebook.com', icon: Facebook, color: '#1877f2' },
    { name: 'Twitter', href: 'https://twitter.com', icon: Twitter, color: '#1da1f2' },
    { name: 'Instagram', href: 'https://instagram.com', icon: Instagram, color: '#e4405f' },
    { name: 'LinkedIn', href: 'https://linkedin.com', icon: Linkedin, color: '#0077b5' },
    { name: 'YouTube', href: 'https://youtube.com', icon: Youtube, color: '#ff0000' }
  ];

  const contactInfo = {
    address: '123 Rental Street, Vehicle City, VC 12345',
    phone: '+1 (555) 123-4567',
    email: 'info@rentalhub.com',
    hours: 'Mon-Fri: 8AM-8PM, Sat: 9AM-5PM'
  };

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Ccircle cx='30' cy='30' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}></div>
      </div>
      
      <div className="relative container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="mb-8">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl p-3 shadow-lg">
                  <Car className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">RentalHub</h3>
                  <p className="text-blue-300 text-sm">Premium Vehicle Rentals</p>
                </div>
              </div>
              <p className="text-gray-300 mb-8 leading-relaxed text-overflow-fix">
                Your trusted partner for premium vehicle rentals. 
                We offer quality service and competitive prices with a commitment to excellence.
              </p>
              <div className="space-y-4">
                <div className="flex items-start space-x-3 group">
                  <div className="bg-blue-600/20 rounded-lg p-2 group-hover:bg-blue-600/30 transition-colors">
                    <MapPin className="w-5 h-5 text-blue-400" />
                  </div>
                  <span className="text-gray-300 text-sm leading-relaxed">{contactInfo.address}</span>
                </div>
                <div className="flex items-center space-x-3 group">
                  <div className="bg-blue-600/20 rounded-lg p-2 group-hover:bg-blue-600/30 transition-colors">
                    <Phone className="w-5 h-5 text-blue-400" />
                  </div>
                  <span className="text-gray-300 text-sm">{contactInfo.phone}</span>
                </div>
                <div className="flex items-center space-x-3 group">
                  <div className="bg-blue-600/20 rounded-lg p-2 group-hover:bg-blue-600/30 transition-colors">
                    <Mail className="w-5 h-5 text-blue-400" />
                  </div>
                  <span className="text-gray-300 text-sm">{contactInfo.email}</span>
                </div>
                <div className="flex items-center space-x-3 group">
                  <div className="bg-blue-600/20 rounded-lg p-2 group-hover:bg-blue-600/30 transition-colors">
                    <Clock className="w-5 h-5 text-blue-400" />
                  </div>
                  <span className="text-gray-300 text-sm">{contactInfo.hours}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
            <div className="flex items-center space-x-2 mb-6">
              <div className="bg-blue-600 rounded-lg p-2">
                <HelpCircle className="w-4 h-4 text-white" />
              </div>
              <h4 className="text-lg font-semibold text-white">Quick Links</h4>
            </div>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => {
                const Icon = link.icon;
                return (
                  <li key={index}>
                    <button
                      onClick={(e) => handleLinkClick(e, link.href)}
                      className="flex items-center space-x-3 text-gray-300 hover:text-blue-400 hover:bg-blue-600/10 p-2 transition-all duration-300 group w-full text-left"
                    >
                      <div className="bg-gray-700 p-1.5 group-hover:bg-blue-600 transition-colors">
                        <Icon className="w-4 h-4 text-gray-300 group-hover:text-white" />
                      </div>
                      <span className="text-sm font-medium">{link.name}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
            <div className="flex items-center space-x-2 mb-6">
              <div className="bg-blue-600 rounded-lg p-2">
                <Send className="w-4 h-4 text-white" />
              </div>
              <h4 className="text-lg font-semibold text-white">Newsletter</h4>
            </div>
            <p className="text-gray-300 mb-6 text-sm leading-relaxed">
              Subscribe to get exclusive offers and rental tips delivered to your inbox.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="space-y-4">
              <div className="relative">
                <input
                  type="email"
                  className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                  placeholder="Enter your email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  required
                />
              </div>
              <button 
                type="submit" 
                className="w-full btn-primary flex items-center justify-center space-x-2"
                disabled={isSubscribing}
              >
                {isSubscribing ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Subscribing...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Subscribe</span>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Social Media & Support */}
          <div className="space-y-6">
            {/* Social Media */}
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
              <div className="flex items-center space-x-2 mb-6">
                <div className="bg-blue-600 rounded-lg p-2">
                  <Heart className="w-4 h-4 text-white" />
                </div>
                <h4 className="text-lg font-semibold text-white">Follow Us</h4>
              </div>
              <div className="grid grid-cols-3 gap-3 mb-6">
                {socialLinks.map((social, index) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={index}
                      href={social.href}
                      className="group relative overflow-hidden rounded-xl"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Follow us on ${social.name}`}
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      <div 
                        className="relative w-full h-12 bg-gray-700 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                        style={{ backgroundColor: social.color }}
                      >
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>
            
            {/* Support Card */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-6 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
              <div className="relative">
                <div className="flex items-center space-x-2 mb-4">
                  <HeadphonesIcon className="w-6 h-6" />
                  <h5 className="font-bold text-lg">Need Help?</h5>
                </div>
                <p className="text-blue-100 text-sm mb-4 leading-relaxed">
                  Our support team is available 24/7 to assist you with any questions.
                </p>
                <button
                  onClick={(e) => handleLinkClick(e, '/contact')}
                  className="inline-flex items-center space-x-2 bg-white text-blue-600 font-semibold py-2 px-4 hover:bg-blue-50 transition-all duration-300 transform hover:scale-105"
                >
                  <HeadphonesIcon className="w-4 h-4" />
                  <span>Contact Support</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-16 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
            <div className="text-center md:text-left">
              <p className="text-gray-400 text-sm mb-2">
                &copy; {currentYear} RentalHub. All rights reserved.
              </p>
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
                <button
                  onClick={(e) => handleLinkClick(e, '/terms')}
                  className="text-gray-400 hover:text-blue-400 text-sm transition-colors duration-300"
                >
                  Terms of Service
                </button>
                <span className="text-gray-600">•</span>
                <button
                  onClick={(e) => handleLinkClick(e, '/privacy')}
                  className="text-gray-400 hover:text-blue-400 text-sm transition-colors duration-300"
                >
                  Privacy Policy
                </button>
                <span className="text-gray-600">•</span>
                <button
                  onClick={(e) => handleLinkClick(e, '/faq')}
                  className="text-gray-400 hover:text-blue-400 text-sm transition-colors duration-300"
                >
                  FAQ
                </button>
                <span className="text-gray-600">•</span>
                <button
                  onClick={(e) => handleLinkClick(e, '/contact')}
                  className="text-gray-400 hover:text-blue-400 text-sm transition-colors duration-300"
                >
                  Contact Us
                </button>
              </div>
            </div>
            <div className="flex items-center space-x-2 text-gray-400 text-sm">
              <span>Made with</span>
              <Heart className="w-4 h-4 text-red-500 fill-current animate-pulse" />
              <span>by RentalHub Team</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
