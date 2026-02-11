import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Calendar, 
  User, 
  Clock, 
  ArrowRight,
  BookOpen,
  TrendingUp,
  MapPin,
  Star
} from 'lucide-react';
import blogImage1 from "../images/blog-image-1-940x460.jpg";
import blogImage2 from "../images/blog-image-2-940x460.jpg";
import blogImage3 from "../images/blog-image-3-940x460.jpg";

const Blog = () => {
  const [activeTab, setActiveTab] = useState('tabs-1');

  const handleTabClick = (id) => {
    setActiveTab(id);
  };

  const blogPosts = [
    {
      id: 'tabs-1',
      title: 'Ultimate Guide to Road Trip Planning',
      excerpt: 'Discover the best tips and tricks for planning the perfect road trip, from route selection to vehicle preparation.',
      image: blogImage1,
      author: 'John Doe',
      date: 'October 15, 2024',
      readTime: '5 min read',
      category: 'Travel Tips',
      featured: true
    },
    {
      id: 'tabs-2',
      title: 'Electric vs Gasoline Cars: Which to Rent?',
      excerpt: 'Compare the pros and cons of electric and gasoline vehicles to make the best choice for your next rental.',
      image: blogImage2,
      author: 'Sarah Johnson',
      date: 'October 12, 2024',
      readTime: '7 min read',
      category: 'Vehicle Guide',
      featured: false
    },
    {
      id: 'tabs-3',
      title: 'Top 10 Scenic Routes for Fall Travel',
      excerpt: 'Explore breathtaking autumn landscapes with our curated list of the most scenic driving routes across the country.',
      image: blogImage3,
      author: 'Mike Wilson',
      date: 'October 8, 2024',
      readTime: '6 min read',
      category: 'Destinations',
      featured: false
    }
  ];

  const recentPosts = [
    {
      title: 'How to Save Money on Car Rentals',
      author: 'Emily Chen',
      date: 'October 5, 2024',
      readTime: '4 min read'
    },
    {
      title: 'Best Family-Friendly Rental Cars',
      author: 'David Brown',
      date: 'October 2, 2024',
      readTime: '6 min read'
    },
    {
      title: 'Insurance Guide for Rental Cars',
      author: 'Lisa Anderson',
      date: 'September 28, 2024',
      readTime: '8 min read'
    }
  ];

  const categories = [
    { name: 'Travel Tips', count: 12 },
    { name: 'Vehicle Guide', count: 8 },
    { name: 'Destinations', count: 15 },
    { name: 'Maintenance', count: 6 },
    { name: 'Company News', count: 9 }
  ];

  const activePost = blogPosts.find(post => post.id === activeTab);

  return (
    <div className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 bg-blue-100 text-blue-600 px-4 py-2 rounded-full mb-4">
            <BookOpen className="w-5 h-5" />
            <span className="font-semibold">Latest Articles</span>
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Read Our <span className="text-gradient">Blog</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Stay updated with the latest travel tips, vehicle guides, and industry insights
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Blog Posts List */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Recent Posts</h3>
              
              {/* Tabs */}
              <div className="space-y-4 mb-6">
                {blogPosts.map((post) => (
                  <button
                    key={post.id}
                    onClick={() => handleTabClick(post.id)}
                    className={`w-full text-left p-4 rounded-lg transition-all duration-300 ${
                      activeTab === post.id
                        ? 'bg-blue-50 border-l-4 border-blue-600'
                        : 'hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-start space-x-3">
                      {post.featured && (
                        <div className="bg-yellow-100 text-yellow-700 p-1 rounded">
                          <Star className="w-4 h-4 fill-current" />
                        </div>
                      )}
                      <div className="flex-1">
                        <h4 className={`font-semibold mb-1 line-clamp-2 ${
                          activeTab === post.id ? 'text-blue-600' : 'text-gray-900'
                        }`}>
                          {post.title}
                        </h4>
                        <div className="flex items-center text-sm text-gray-500 space-x-2">
                          <User className="w-3 h-3" />
                          <span>{post.author}</span>
                          <span>•</span>
                          <Calendar className="w-3 h-3" />
                          <span>{post.date}</span>
                        </div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>

              {/* Categories */}
              <div className="border-t pt-6">
                <h4 className="font-semibold text-gray-900 mb-4">Categories</h4>
                <div className="space-y-2">
                  {categories.map((category, index) => (
                    <div key={index} className="flex items-center justify-between py-2 px-3 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
                      <span className="text-sm text-gray-700">{category.name}</span>
                      <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                        {category.count}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <div className="mt-6 pt-6 border-t">
                <Link
                  to="/blog"
                  className="w-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2"
                >
                  <span>View All Posts</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* Active Post Content */}
          <div className="lg:col-span-2">
            {activePost && (
              <article className="bg-white rounded-2xl shadow-lg overflow-hidden">
                {/* Post Image */}
                <div className="relative h-64 md:h-80 overflow-hidden">
                  <img
                    src={activePost.image}
                    alt={activePost.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  
                  {/* Post Meta Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <div className="flex items-center space-x-4 text-white/90 text-sm mb-3">
                      <span className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
                        {activePost.category}
                      </span>
                      {activePost.featured && (
                        <span className="bg-yellow-500 text-white px-3 py-1 rounded-full flex items-center space-x-1">
                          <Star className="w-3 h-3 fill-current" />
                          <span>Featured</span>
                        </span>
                      )}
                    </div>
                    <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">
                      {activePost.title}
                    </h1>
                    <div className="flex items-center text-white/80 text-sm space-x-4">
                      <div className="flex items-center space-x-1">
                        <User className="w-4 h-4" />
                        <span>{activePost.author}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-4 h-4" />
                        <span>{activePost.date}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="w-4 h-4" />
                        <span>{activePost.readTime}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Post Content */}
                <div className="p-6 md:p-8">
                  <div className="prose prose-lg max-w-none">
                    <p className="text-gray-600 leading-relaxed mb-6">
                      {activePost.excerpt}
                    </p>
                    
                    <div className="bg-blue-50 border-l-4 border-blue-600 p-4 mb-6">
                      <p className="text-gray-700">
                        In this comprehensive guide, we'll explore everything you need to know about making the most of your rental experience. From choosing the right vehicle to understanding insurance options, we've got you covered.
                      </p>
                    </div>

                    <h3 className="text-xl font-bold text-gray-900 mb-4">What You'll Learn</h3>
                    <ul className="space-y-3 mb-6">
                      <li className="flex items-start space-x-3">
                        <div className="bg-blue-100 text-blue-600 rounded-full p-1 mt-1">
                          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <span className="text-gray-700">Expert tips for planning your journey</span>
                      </li>
                      <li className="flex items-start space-x-3">
                        <div className="bg-blue-100 text-blue-600 rounded-full p-1 mt-1">
                          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <span className="text-gray-700">Vehicle selection guidance</span>
                      </li>
                      <li className="flex items-start space-x-3">
                        <div className="bg-blue-100 text-blue-600 rounded-full p-1 mt-1">
                          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <span className="text-gray-700">Money-saving strategies</span>
                      </li>
                    </ul>

                    <div className="bg-gray-100 rounded-xl p-6 mb-6">
                      <h4 className="font-semibold text-gray-900 mb-3">Quick Stats</h4>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="text-center">
                          <div className="text-2xl font-bold text-blue-600">95%</div>
                          <div className="text-sm text-gray-600">Customer Satisfaction</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-blue-600">24/7</div>
                          <div className="text-sm text-gray-600">Support Available</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t">
                    <Link
                      to={`/blog/${activePost.id}`}
                      className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 transform hover:scale-105 text-center"
                    >
                      Read Full Article
                    </Link>
                    <button className="flex-1 border border-gray-300 text-gray-700 font-semibold py-3 px-6 rounded-lg hover:bg-gray-50 transition-all duration-300">
                      Share Article
                    </button>
                  </div>
                </div>
              </article>
            )}
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="mt-16">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white text-center">
            <div className="max-w-3xl mx-auto">
              <BookOpen className="w-12 h-12 mx-auto mb-4" />
              <h3 className="text-2xl font-bold mb-4">
                Stay Updated with Our Latest Articles
              </h3>
              <p className="text-blue-100 mb-6">
                Subscribe to our newsletter and never miss out on travel tips, guides, and exclusive offers
              </p>
              <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white"
                />
                <button className="bg-white text-blue-600 font-semibold py-3 px-6 rounded-lg hover:bg-blue-50 transition-all duration-300 transform hover:scale-105">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Blog;
