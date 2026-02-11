import React, { useState } from "react";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Link } from 'react-router-dom';
import Hero from "../Components/Hero.jsx";
import { 
  Mail, 
  MessageCircle, 
  Phone, 
  MapPin, 
  Clock, 
  Send, 
  User, 
  Building,
  HelpCircle,
  CheckCircle,
  Star,
  ArrowRight
} from "lucide-react";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeTab, setActiveTab] = useState("contact");

  const contactMethods = [
    {
      id: "contact",
      name: "Contact Form",
      icon: Mail,
      description: "Send us a detailed message",
      hours: "Response within 24 hours",
      color: "blue"
    },
    {
      id: "faq",
      name: "Quick FAQ",
      icon: HelpCircle,
      description: "Find quick answers",
      hours: "Available anytime",
      color: "purple"
    },
  ];

  const contactInfo = [
    {
      title: "Main Office",
      address: "123 Rental Street, Vehicle City, VC 12345",
      phone: "+1 (555) 123-4567",
      email: "main@rentalhub.com",
      hours: "Mon-Fri: 8AM-8PM, Sat: 9AM-5PM",
      icon: Building
    },
    {
      title: "24/7 Support",
      address: "Available Worldwide",
      phone: "+1 (555) 987-6543",
      email: "support@rentalhub.com",
      hours: "24/7 Availability",
      icon: Phone
    }
  ];

  const faqs = [
    {
      question: "How quickly can I get a quote?",
      answer: "You can get an instant quote online through our website or by contacting our support team. Most quotes are provided immediately."
    },
    {
      question: "What documents are required to rent a vehicle?",
      answer: "You'll need a valid driver's license, credit card in your name, and a form of identification. International customers may need an International Driving Permit."
    },
    {
      question: "Can I modify or cancel my reservation?",
      answer: "Yes, you can modify or cancel your reservation up to 24 hours before pickup without any penalty. Changes within 24 hours may incur fees."
    },
    {
      question: "Do you offer long-term rentals?",
      answer: "Yes, we offer weekly and monthly rental packages with discounted rates. Contact our team for custom long-term rental solutions."
    }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      toast.error("Please fill all required fields");
      return;
    }

    setIsSubmitting(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      toast.success("Message sent successfully! We'll get back to you soon.");
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const getTabColor = (color) => {
    const colorMap = {
      blue: 'from-blue-600 to-blue-700',
      purple: 'from-purple-600 to-purple-700'
    };
    return colorMap[color] || colorMap.blue;
  };

  return (
    <>
      <Hero title="Contact Us" subtitle="We're here to help you - Get in touch with our team"/>

      <div className="py-16 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container mx-auto px-4">
          {/* Section Header */}
          <div className="section-header">
            <div className="section-badge">
              <MessageCircle className="w-5 h-5" />
              <span className="font-semibold">Get in Touch</span>
            </div>
            <h2 className="section-title">
              Contact <span className="text-gradient">Our Team</span>
            </h2>
            <p className="section-subtitle">
              Have questions? Need support? We're here to help you with all your rental needs
            </p>
          </div>

          {/* Contact Tabs */}
          <div className="flex justify-center mb-12">
            <div className="bg-white rounded-2xl shadow-lg p-2 flex space-x-2">
              {contactMethods.map((tab) => {
                const Icon = tab.icon;
                const gradientClass = getTabColor(tab.color);
                
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center space-x-3 px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                      activeTab === tab.id
                        ? `bg-gradient-to-r ${gradientClass} text-white shadow-lg transform scale-105`
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{tab.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Contact Form */}
          {activeTab === "contact" && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Main Form */}
              <div className="lg:col-span-2">
                <div className="bg-white rounded-2xl shadow-lg p-8">
                  <div className="flex items-center space-x-3 mb-6">
                    <div className="bg-blue-100 rounded-lg p-3">
                      <Mail className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900">Send us a Message</h3>
                      <p className="text-gray-600 text-sm">We'll respond within 24 hours</p>
                    </div>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Full Name <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <User className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                          <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                            placeholder="John Doe"
                            required
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Email <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                          <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                            placeholder="john@example.com"
                            required
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Phone Number
                        </label>
                        <div className="relative">
                          <Phone className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                          <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleInputChange}
                            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                            placeholder="+1 (555) 123-4567"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Subject
                        </label>
                        <select
                          name="subject"
                          value={formData.subject}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                        >
                          <option value="">Select a subject</option>
                          <option value="General">General Inquiry</option>
                          <option value="Booking">Booking Question</option>
                          <option value="Support">Technical Support</option>
                          <option value="Feedback">Feedback</option>
                          <option value="Partnership">Partnership Opportunity</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Message <span className="text-red-500">*</span>
                      </label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        rows="5"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 resize-none"
                        placeholder="Tell us how we can help you..."
                        required
                      />
                    </div>

                    <button
                      type="submit"
                      className="btn-primary flex items-center space-x-2"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          <span>Sending...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Send Message</span>
                        </>
                      )}
                    </button>
                  </form>
                </div>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {contactInfo.map((info, index) => {
                  const Icon = info.icon;
                  return (
                    <div key={index} className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-all duration-300">
                      <div className="flex items-center space-x-3 mb-4">
                        <div className="bg-blue-100 rounded-lg p-3">
                          <Icon className="w-6 h-6 text-blue-600" />
                        </div>
                        <div>
                          <h4 className="font-bold text-gray-900">{info.title}</h4>
                          <p className="text-sm text-gray-600">{info.hours}</p>
                        </div>
                      </div>
                      
                      <div className="space-y-3">
                        <div className="flex items-start space-x-3">
                          <MapPin className="w-4 h-4 text-gray-400 mt-1 flex-shrink-0" />
                          <span className="text-sm text-gray-600">{info.address}</span>
                        </div>
                        <div className="flex items-center space-x-3">
                          <Phone className="w-4 h-4 text-gray-400 flex-shrink-0" />
                          <span className="text-sm text-gray-600">{info.phone}</span>
                        </div>
                        <div className="flex items-center space-x-3">
                          <Mail className="w-4 h-4 text-gray-400 flex-shrink-0" />
                          <span className="text-sm text-gray-600">{info.email}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}

                <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-6 text-white">
                  <div className="flex items-center space-x-2 mb-4">
                    <Star className="w-5 h-5" />
                    <h4 className="font-bold">Why Choose Us?</h4>
                  </div>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-300" />
                      <span>24/7 Customer Support</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-300" />
                      <span>Best Price Guarantee</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-300" />
                      <span>Free Cancellation</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-300" />
                      <span>Quality Vehicles</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* FAQ Section */}
          {activeTab === "faq" && (
            <div className="max-w-4xl mx-auto">
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <div className="flex items-center space-x-3 mb-8">
                  <div className="bg-purple-100 rounded-lg p-3">
                    <HelpCircle className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">Frequently Asked Questions</h3>
                    <p className="text-gray-600 text-sm">Quick answers to common questions</p>
                  </div>
                </div>

                <div className="space-y-6">
                  {faqs.map((faq, index) => (
                    <div key={index} className="border-l-4 border-purple-600 pl-6">
                      <h4 className="font-semibold text-gray-900 mb-2">{faq.question}</h4>
                      <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 p-6 bg-purple-50 rounded-xl">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">Still have questions?</h4>
                      <p className="text-gray-600 text-sm">Our support team is here to help</p>
                    </div>
                    <Link to="/faq" className="btn-primary flex items-center space-x-2">
                      <span>View Full FAQ</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Quick Contact CTA */}
      <div className="py-16 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="container mx-auto px-4">
          <div className="text-center text-white">
            <div className="section-header">
              <div className="section-badge bg-white/20 text-white">
                <Phone className="w-5 h-5" />
                <span className="font-semibold">Need Immediate Help?</span>
              </div>
              <h2 className="section-title text-white">
                Call Us <span className="text-white">Now</span>
              </h2>
              <p className="section-subtitle text-blue-100">
                Our friendly support team is ready to assist you
              </p>
            </div>

            <div className="mt-8">
              <a href="tel:+15551234567" className="btn-white text-lg px-8 py-4">
                <Phone className="w-5 h-5 mr-2" />
                +1 (555) 123-4567
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ContactPage;
