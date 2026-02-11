import React from 'react'
import Navbar from '../Components/Navbar.jsx'
import Footer from '../Components/Footer.jsx'
import Hero from '../Components/Hero.jsx'
import FunFacts from '../Components/FunFacts.jsx'
import { 
  TrendingUp, 
  Users, 
  MapPin, 
  Car 
} from 'lucide-react'

const AboutPage = () => {
  const stats = [
    {
      number: '100,000',
      label: 'Miles Driven',
      icon: TrendingUp,
      color: 'blue'
    },
    {
      number: '1,280',
      label: 'Happy Clients',
      icon: Users,
      color: 'green'
    },
    {
      number: '12',
      label: 'Cities',
      icon: MapPin,
      color: 'purple'
    },
    {
      number: '26',
      label: 'Cars',
      icon: Car,
      color: 'orange'
    }
  ]

  const getStatColor = (color) => {
    const colors = {
      blue: 'bg-blue-100 text-blue-600',
      green: 'bg-green-100 text-green-600',
      purple: 'bg-purple-100 text-purple-600',
      orange: 'bg-orange-100 text-orange-600'
    }
    return colors[color] || 'bg-gray-100 text-gray-600'
  }

  return (
    <>
      <Navbar/>
      <Hero 
        title="About RentalHub" 
        subtitle="Your trusted partner for premium vehicle rental services since 2020"
      />
      <FunFacts/>
      
      {/* About Section */}
      <div className="py-16 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container mx-auto px-4">
          {/* Section Header */}
          <div className="section-header text-overflow-fix">
            <div className="section-badge">
              <Users className="w-5 h-5" />
              <span className="font-semibold">Our Story</span>
            </div>
            <h2 className="section-title">
              About <span className="text-gradient">RentalHub</span>
            </h2>
            <p className="section-subtitle">
              Discover our journey and commitment to excellence in vehicle rental services
            </p>
          </div>

          {/* Content Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-6">
              <div className="bg-blue-100 p-4 inline-block">
                <span className="text-blue-600 font-semibold text-sm">Since 2026</span>
              </div>
              <h2 className="text-3xl font-bold text-gray-900 leading-tight">
                Modi esse sapiente tenetur <em className="text-blue-600">impedit laudantium laborum</em>
              </h2>
              <p className="text-gray-600 leading-relaxed text-overflow-fix">
                Pellentesque ultrices at turpis in vestibulum. Aenean pretium elit nec congue elementum. 
                Nulla luctus laoreet porta. Maecenas at nisi tempus, porta metus vitae, faucibus augue.
              </p>
              <p className="text-gray-600 leading-relaxed text-overflow-fix">
                Fusce et venenatis ex. Quisque varius, velit quis dictum sagittis, odio velit molestie nunc, 
                ut posuere ante tortor ut neque.
              </p>
            </div>

            {/* Right Stats */}
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => {
                const Icon = stat.icon
                return (
                  <div key={index} className="bg-white shadow-lg p-6 hover:shadow-xl transition-all duration-300">
                    <div className="flex items-center space-x-3 mb-4">
                      <div className={`p-3 ${getStatColor(stat.color)}`}>
                        <Icon className="w-6 h-6" />
                      </div>
                    </div>
                    <div className="count-digit text-3xl font-bold text-gray-900 mb-2">
                      {stat.number}
                    </div>
                    <div className="count-title text-gray-600 font-medium">
                      {stat.label}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
      
      <Footer/>
    </>
  )
}

export default AboutPage