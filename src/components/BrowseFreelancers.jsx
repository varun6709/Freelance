import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';

function BrowseFreelancers() {
  const location = useLocation();
  const initialSearch = location.state?.searchQuery || '';
  
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [priceRange, setPriceRange] = useState('all');
  const [experienceLevel, setExperienceLevel] = useState('all');

  const categories = [
    'All Categories',
    'Web Development',
    'Mobile Development',
    'Design & Creative',
    'Writing & Content',
    'Digital Marketing',
    'Video & Animation',
    'Data Science',
    'Admin Support'
  ];

  const freelancers = [
    { 
      name: 'Sarah Johnson', 
      title: 'Full Stack Developer', 
      rate: 85, 
      rating: 4.9, 
      reviews: 127, 
      skills: ['React', 'Node.js', 'MongoDB', 'AWS'], 
      image: '👩‍💻', 
      completedProjects: 156,
      description: 'Experienced full stack developer specializing in modern web applications. I build scalable, high-performance solutions.',
      availability: 'Available Now',
      successRate: 98
    },
    { 
      name: 'Michael Chen', 
      title: 'UI/UX Designer', 
      rate: 70, 
      rating: 5.0, 
      reviews: 98, 
      skills: ['Figma', 'Adobe XD', 'Prototyping', 'User Research'], 
      image: '👨‍🎨', 
      completedProjects: 143,
      description: 'Award-winning designer creating beautiful, user-centered designs that convert. 8+ years of experience.',
      availability: 'Available Now',
      successRate: 100
    },
    { 
      name: 'Emily Rodriguez', 
      title: 'Content Writer & SEO Specialist', 
      rate: 45, 
      rating: 4.8, 
      reviews: 215, 
      skills: ['SEO Writing', 'Copywriting', 'Blog Posts', 'Technical Writing'], 
      image: '👩‍💼', 
      completedProjects: 289,
      description: 'Professional content writer with expertise in SEO optimization. I create engaging content that ranks.',
      availability: 'Available Now',
      successRate: 96
    },
    { 
      name: 'David Park', 
      title: 'Mobile App Developer', 
      rate: 90, 
      rating: 4.9, 
      reviews: 87, 
      skills: ['React Native', 'Flutter', 'iOS', 'Android'], 
      image: '👨‍💻', 
      completedProjects: 112,
      description: 'Mobile app specialist with 10+ years creating cross-platform applications for startups and enterprises.',
      availability: 'In 2 weeks',
      successRate: 99
    },
    { 
      name: 'Jessica Williams', 
      title: 'Digital Marketing Expert', 
      rate: 65, 
      rating: 4.7, 
      reviews: 143, 
      skills: ['Google Ads', 'Facebook Ads', 'SEO', 'Analytics'], 
      image: '👩‍💼', 
      completedProjects: 178,
      description: 'Results-driven digital marketer helping businesses grow through strategic campaigns and data analysis.',
      availability: 'Available Now',
      successRate: 94
    },
    { 
      name: 'Alex Thompson', 
      title: 'Video Editor & Animator', 
      rate: 55, 
      rating: 4.9, 
      reviews: 92, 
      skills: ['After Effects', 'Premiere Pro', '3D Animation', 'Motion Graphics'], 
      image: '🎬', 
      completedProjects: 134,
      description: 'Creative video editor and animator bringing stories to life. Specializing in promotional and explainer videos.',
      availability: 'Available Now',
      successRate: 97
    },
    { 
      name: 'Rachel Kim', 
      title: 'Data Scientist', 
      rate: 95, 
      rating: 5.0, 
      reviews: 76, 
      skills: ['Python', 'Machine Learning', 'TensorFlow', 'Data Analysis'], 
      image: '📊', 
      completedProjects: 89,
      description: 'PhD in Data Science with expertise in machine learning and predictive analytics for business intelligence.',
      availability: 'In 1 week',
      successRate: 100
    },
    { 
      name: 'James Martinez', 
      title: 'WordPress Developer', 
      rate: 50, 
      rating: 4.8, 
      reviews: 167, 
      skills: ['WordPress', 'PHP', 'WooCommerce', 'Custom Themes'], 
      image: '💻', 
      completedProjects: 203,
      description: 'WordPress specialist creating custom themes and plugins. Expert in e-commerce solutions with WooCommerce.',
      availability: 'Available Now',
      successRate: 95
    }
  ];

  const handleSearch = () => {
    console.log('Searching for:', searchQuery);
  };

  return (
    <div className="py-12">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Browse Freelancers</h1>
          <p className="text-gray-600 text-lg">Find the perfect freelancer for your project</p>
        </div>

        {/* Search Bar */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4">
            <input
              type="text"
              placeholder="Search by skills, name, or keywords..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              className="flex-grow px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
            <button 
              onClick={handleSearch}
              className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition"
            >
              Search
            </button>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className="lg:w-1/4">
            <div className="bg-white rounded-xl shadow-lg p-6 sticky top-24">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Filters</h2>
              
              {/* Category Filter */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-700 mb-3">Category</h3>
                <select 
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat.toLowerCase().replace(/\s+/g, '-')}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              {/* Price Range Filter */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-700 mb-3">Hourly Rate</h3>
                <select 
                  value={priceRange}
                  onChange={(e) => setPriceRange(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="all">All Rates</option>
                  <option value="0-30">$0 - $30</option>
                  <option value="30-60">$30 - $60</option>
                  <option value="60-100">$60 - $100</option>
                  <option value="100+">$100+</option>
                </select>
              </div>

              {/* Experience Level Filter */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-700 mb-3">Experience Level</h3>
                <select 
                  value={experienceLevel}
                  onChange={(e) => setExperienceLevel(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="all">All Levels</option>
                  <option value="entry">Entry Level</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="expert">Expert</option>
                </select>
              </div>

              <button className="w-full bg-gray-100 text-gray-700 py-2 rounded-lg font-semibold hover:bg-gray-200 transition">
                Clear All Filters
              </button>
            </div>
          </div>

          {/* Freelancers Grid */}
          <div className="lg:w-3/4">
            <div className="mb-6 flex justify-between items-center">
              <p className="text-gray-600">
                Showing <span className="font-semibold">{freelancers.length}</span> freelancers
              </p>
              <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500">
                <option>Best Match</option>
                <option>Highest Rated</option>
                <option>Lowest Rate</option>
                <option>Highest Rate</option>
                <option>Most Reviews</option>
              </select>
            </div>

            <div className="grid gap-6">
              {freelancers.map((freelancer, idx) => (
                <div key={idx} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition">
                  <div className="flex flex-col md:flex-row gap-6">
                    {/* Profile Image and Basic Info */}
                    <div className="flex-shrink-0">
                      <div className="text-8xl mb-2">{freelancer.image}</div>
                      <div className="text-center">
                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                          freelancer.availability === 'Available Now' 
                            ? 'bg-green-100 text-green-700' 
                            : 'bg-yellow-100 text-yellow-700'
                        }`}>
                          {freelancer.availability}
                        </span>
                      </div>
                    </div>

                    {/* Main Info */}
                    <div className="flex-grow">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h3 className="text-2xl font-bold text-gray-800">{freelancer.name}</h3>
                          <p className="text-purple-600 font-semibold text-lg">{freelancer.title}</p>
                        </div>
                        <div className="text-right">
                          <div className="text-3xl font-bold text-purple-600">${freelancer.rate}</div>
                          <div className="text-sm text-gray-500">per hour</div>
                        </div>
                      </div>

                      <p className="text-gray-600 mb-4">{freelancer.description}</p>

                      {/* Skills */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {freelancer.skills.map(skill => (
                          <span key={skill} className="bg-gradient-to-r from-purple-100 to-blue-100 text-purple-700 px-3 py-1 rounded-full text-sm font-medium">
                            {skill}
                          </span>
                        ))}
                      </div>

                      {/* Stats */}
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                        <div>
                          <div className="flex items-center mb-1">
                            <span className="text-yellow-500 mr-1">⭐</span>
                            <span className="font-bold text-gray-800">{freelancer.rating}</span>
                          </div>
                          <div className="text-sm text-gray-500">{freelancer.reviews} reviews</div>
                        </div>
                        <div>
                          <div className="font-bold text-gray-800 mb-1">{freelancer.completedProjects}</div>
                          <div className="text-sm text-gray-500">Projects</div>
                        </div>
                        <div>
                          <div className="font-bold text-gray-800 mb-1">{freelancer.successRate}%</div>
                          <div className="text-sm text-gray-500">Success Rate</div>
                        </div>
                        <div>
                          <button className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-2 px-4 rounded-lg font-semibold hover:opacity-90 transition">
                            Hire Now
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            <div className="mt-8 flex justify-center">
              <div className="flex gap-2">
                <button className="px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition">
                  Previous
                </button>
                <button className="px-4 py-2 bg-purple-600 text-white rounded-lg">1</button>
                <button className="px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition">2</button>
                <button className="px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition">3</button>
                <button className="px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition">
                  Next
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BrowseFreelancers;