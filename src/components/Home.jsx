import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const categories = [
    { id: 'web', name: 'Web Development', icon: '💻' },
    { id: 'mobile', name: 'Mobile Apps', icon: '📱' },
    { id: 'design', name: 'Design & Creative', icon: '🎨' },
    { id: 'writing', name: 'Writing & Content', icon: '✍️' },
    { id: 'marketing', name: 'Digital Marketing', icon: '📊' },
    { id: 'video', name: 'Video & Animation', icon: '🎬' },
    { id: 'data', name: 'Data Science', icon: '📈' },
    { id: 'admin', name: 'Admin Support', icon: '📋' }
  ];

  const featuredFreelancers = [
    { 
      name: 'Sarah Johnson', 
      title: 'Full Stack Developer', 
      rate: 85, 
      rating: 4.9, 
      reviews: 127, 
      skills: ['React', 'Node.js', 'MongoDB'], 
      image: '👩‍💻', 
      completedProjects: 156 
    },
    { 
      name: 'Michael Chen', 
      title: 'UI/UX Designer', 
      rate: 70, 
      rating: 5.0, 
      reviews: 98, 
      skills: ['Figma', 'Adobe XD', 'Prototyping'], 
      image: '👨‍🎨', 
      completedProjects: 143 
    },
    { 
      name: 'Emily Rodriguez', 
      title: 'Content Writer', 
      rate: 45, 
      rating: 4.8, 
      reviews: 215, 
      skills: ['SEO Writing', 'Copywriting', 'Blog Posts'], 
      image: '👩‍💼', 
      completedProjects: 289 
    },
    { 
      name: 'David Park', 
      title: 'Mobile App Developer', 
      rate: 90, 
      rating: 4.9, 
      reviews: 87, 
      skills: ['React Native', 'Flutter', 'iOS'], 
      image: '👨‍💻', 
      completedProjects: 112 
    }
  ];

  const recentProjects = [
    { 
      title: 'E-commerce Website Development', 
      budget: '5000-8000', 
      duration: '3 months', 
      category: 'Web Development', 
      proposals: 24 
    },
    { 
      title: 'Logo Design for Tech Startup', 
      budget: '500-1000', 
      duration: '2 weeks', 
      category: 'Design', 
      proposals: 47 
    },
    { 
      title: 'SEO Content Writing (50 Articles)', 
      budget: '2000-3000', 
      duration: '1 month', 
      category: 'Writing', 
      proposals: 31 
    },
    { 
      title: 'Mobile App for Food Delivery', 
      budget: '10000-15000', 
      duration: '4 months', 
      category: 'Mobile Development', 
      proposals: 18 
    }
  ];

  const handleSearch = () => {
    if (searchQuery.trim()) {
      navigate('/browse-freelancers', { state: { searchQuery } });
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-purple-600 to-blue-600 text-white py-20">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
            Hire Expert Freelancers<br />
            <span className="text-blue-200">For Your Dream Projects</span>
          </h1>
          <p className="text-xl mb-12 text-purple-100 max-w-2xl mx-auto">
            Connect with top-rated professionals worldwide. Get quality work delivered on time, every time.
          </p>

          {/* Search Bar */}
          <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-2xl p-3 flex flex-col md:flex-row gap-3">
            <input
              type="text"
              placeholder="Search for freelancers, skills, or services..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              className="flex-grow px-6 py-4 text-gray-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
            <button 
              onClick={handleSearch}
              className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-8 py-4 rounded-xl font-semibold hover:opacity-90 transition shadow-lg"
            >
              Search Freelancers
            </button>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <span className="text-purple-100">Popular:</span>
            {['Web Development', 'Graphic Design', 'Content Writing', 'Mobile Apps', 'SEO'].map(skill => (
              <button 
                key={skill}
                onClick={() => navigate('/browse-freelancers', { state: { searchQuery: skill } })}
                className="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-full text-sm transition"
              >
                {skill}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-purple-600 mb-2">50K+</div>
              <div className="text-gray-600">Active Freelancers</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-purple-600 mb-2">100K+</div>
              <div className="text-gray-600">Projects Completed</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-purple-600 mb-2">30K+</div>
              <div className="text-gray-600">Happy Clients</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-purple-600 mb-2">98%</div>
              <div className="text-gray-600">Satisfaction Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">
            Browse by Category
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => navigate('/browse-freelancers', { state: { category: cat.id } })}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition transform hover:-translate-y-1 text-center"
              >
                <div className="text-4xl mb-3">{cat.icon}</div>
                <h3 className="font-semibold text-gray-800">{cat.name}</h3>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Freelancers */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="flex justify-between items-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800">Top Rated Freelancers</h2>
            <button 
              onClick={() => navigate('/browse-freelancers')}
              className="text-purple-600 font-semibold hover:text-purple-700 transition"
            >
              View All →
            </button>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredFreelancers.map((freelancer, idx) => (
              <div key={idx} className="bg-white border-2 border-gray-100 rounded-2xl p-6 hover:shadow-xl transition transform hover:-translate-y-2">
                <div className="text-6xl mb-4 text-center">{freelancer.image}</div>
                <h3 className="text-xl font-bold text-gray-800 mb-1 text-center">{freelancer.name}</h3>
                <p className="text-purple-600 font-semibold mb-3 text-center">{freelancer.title}</p>
                <div className="flex items-center justify-center mb-4">
                  <span className="text-yellow-500 mr-1">⭐</span>
                  <span className="font-bold text-gray-800">{freelancer.rating}</span>
                  <span className="text-gray-500 ml-1">({freelancer.reviews})</span>
                </div>
                <div className="flex flex-wrap gap-2 mb-4 justify-center">
                  {freelancer.skills.map(skill => (
                    <span key={skill} className="bg-gradient-to-r from-purple-600 to-blue-600 text-white text-xs px-3 py-1 rounded-full">
                      {skill}
                    </span>
                  ))}
                </div>
                <div className="border-t pt-4 mt-4">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-gray-600 text-sm">Hourly Rate</span>
                    <span className="text-2xl font-bold text-purple-600">${freelancer.rate}</span>
                  </div>
                  <div className="text-sm text-gray-500 text-center">
                    {freelancer.completedProjects} projects completed
                  </div>
                </div>
                <button className="w-full mt-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white py-3 rounded-xl font-semibold hover:opacity-90 transition">
                  Hire Now
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Projects */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="flex justify-between items-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800">Recent Projects</h2>
            <button 
              onClick={() => navigate('/post-project')}
              className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition"
            >
              Post a Project
            </button>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {recentProjects.map((project, idx) => (
              <div key={idx} className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition transform hover:-translate-y-1">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">{project.title}</h3>
                    <span className="inline-block bg-purple-100 text-purple-600 px-3 py-1 rounded-full text-sm font-semibold">
                      {project.category}
                    </span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <div className="text-gray-500 text-sm mb-1">Budget</div>
                    <div className="font-bold text-gray-800">${project.budget}</div>
                  </div>
                  <div>
                    <div className="text-gray-500 text-sm mb-1">Duration</div>
                    <div className="font-bold text-gray-800">{project.duration}</div>
                  </div>
                </div>
                <div className="flex justify-between items-center pt-4 border-t">
                  <span className="text-gray-600 text-sm">{project.proposals} proposals</span>
                  <button className="text-purple-600 font-semibold hover:text-purple-700 transition">
                    View Details →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-16 text-gray-800">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-600 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 text-3xl text-white">
                1
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Post Your Project</h3>
              <p className="text-gray-600">Describe your project requirements, budget, and timeline. It's free to post!</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-600 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 text-3xl text-white">
                2
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Choose Freelancer</h3>
              <p className="text-gray-600">Review proposals from qualified freelancers and select the best fit for your needs.</p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-600 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 text-3xl text-white">
                3
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Get Work Done</h3>
              <p className="text-gray-600">Collaborate, track progress, and release payment when satisfied with the results.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-blue-600 text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-xl mb-10 text-purple-100 max-w-2xl mx-auto">
            Join thousands of businesses and freelancers connecting on FreelanceHub
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <button 
              onClick={() => navigate('/signup')}
              className="bg-white text-purple-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-100 transition shadow-lg"
            >
              Start Hiring
            </button>
            <button 
              onClick={() => navigate('/signup')}
              className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/10 transition"
            >
              Find Work
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;