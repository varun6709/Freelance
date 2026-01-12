import React, { useState } from 'react';

function FreelancerDashboard() {
  const [activeTab, setActiveTab] = useState('overview');

  const stats = {
    activeProjects: 3,
    completedProjects: 45,
    totalEarnings: 12450,
    pendingProposals: 5
  };

  const activeProjects = [
    {
      title: 'E-commerce Website Redesign',
      client: 'TechCorp Inc.',
      budget: 3500,
      progress: 65,
      deadline: '2026-01-25',
      status: 'in-progress'
    },
    {
      title: 'Mobile App UI/UX Design',
      client: 'StartupXYZ',
      budget: 2200,
      progress: 30,
      deadline: '2026-02-10',
      status: 'in-progress'
    },
    {
      title: 'Logo Design Package',
      client: 'Green Solutions',
      budget: 800,
      progress: 90,
      deadline: '2026-01-18',
      status: 'review'
    }
  ];

  const availableProjects = [
    {
      title: 'React Dashboard Development',
      category: 'Web Development',
      budget: '2000-3500',
      duration: '1-2 months',
      postedTime: '2 hours ago',
      proposals: 8
    },
    {
      title: 'Content Writing for Tech Blog',
      category: 'Writing',
      budget: '500-800',
      duration: '2-4 weeks',
      postedTime: '5 hours ago',
      proposals: 15
    },
    {
      title: 'Social Media Graphics Design',
      category: 'Design',
      budget: '300-600',
      duration: '1-2 weeks',
      postedTime: '1 day ago',
      proposals: 23
    }
  ];

  return (
    <div className="py-12 min-h-screen bg-gray-50">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Freelancer Dashboard</h1>
          <p className="text-gray-600">Welcome back! Here's what's happening with your projects</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="text-3xl">💼</div>
              <div className="text-3xl font-bold text-purple-600">{stats.activeProjects}</div>
            </div>
            <div className="font-semibold text-gray-800">Active Projects</div>
            <div className="text-sm text-gray-500">Currently working on</div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="text-3xl">✅</div>
              <div className="text-3xl font-bold text-green-600">{stats.completedProjects}</div>
            </div>
            <div className="font-semibold text-gray-800">Completed</div>
            <div className="text-sm text-gray-500">Total projects done</div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="text-3xl">💰</div>
              <div className="text-3xl font-bold text-blue-600">${stats.totalEarnings}</div>
            </div>
            <div className="font-semibold text-gray-800">Total Earnings</div>
            <div className="text-sm text-gray-500">Lifetime income</div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="text-3xl">📝</div>
              <div className="text-3xl font-bold text-orange-600">{stats.pendingProposals}</div>
            </div>
            <div className="font-semibold text-gray-800">Pending</div>
            <div className="text-sm text-gray-500">Awaiting response</div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl shadow-lg mb-8">
          <div className="flex border-b">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-6 py-4 font-semibold ${
                activeTab === 'overview'
                  ? 'text-purple-600 border-b-2 border-purple-600'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveTab('active')}
              className={`px-6 py-4 font-semibold ${
                activeTab === 'active'
                  ? 'text-purple-600 border-b-2 border-purple-600'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Active Projects ({stats.activeProjects})
            </button>
            <button
              onClick={() => setActiveTab('browse')}
              className={`px-6 py-4 font-semibold ${
                activeTab === 'browse'
                  ? 'text-purple-600 border-b-2 border-purple-600'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Browse Projects
            </button>
            <button
              onClick={() => setActiveTab('proposals')}
              className={`px-6 py-4 font-semibold ${
                activeTab === 'proposals'
                  ? 'text-purple-600 border-b-2 border-purple-600'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              My Proposals ({stats.pendingProposals})
            </button>
          </div>

          <div className="p-6">
            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Recent Activity</h2>
                <div className="space-y-4">
                  <div className="flex items-start p-4 bg-gray-50 rounded-lg">
                    <div className="text-2xl mr-4">🎉</div>
                    <div>
                      <div className="font-semibold text-gray-800">New milestone completed!</div>
                      <div className="text-sm text-gray-600">You've completed milestone 2 for "E-commerce Website Redesign"</div>
                      <div className="text-xs text-gray-500 mt-1">2 hours ago</div>
                    </div>
                  </div>
                  <div className="flex items-start p-4 bg-gray-50 rounded-lg">
                    <div className="text-2xl mr-4">💬</div>
                    <div>
                      <div className="font-semibold text-gray-800">New message from TechCorp Inc.</div>
                      <div className="text-sm text-gray-600">Client has sent you feedback on the latest design</div>
                      <div className="text-xs text-gray-500 mt-1">5 hours ago</div>
                    </div>
                  </div>
                  <div className="flex items-start p-4 bg-gray-50 rounded-lg">
                    <div className="text-2xl mr-4">💵</div>
                    <div>
                      <div className="font-semibold text-gray-800">Payment received!</div>
                      <div className="text-sm text-gray-600">$800 has been deposited to your account</div>
                      <div className="text-xs text-gray-500 mt-1">1 day ago</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Active Projects Tab */}
            {activeTab === 'active' && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-800">Active Projects</h2>
                </div>
                <div className="space-y-6">
                  {activeProjects.map((project, idx) => (
                    <div key={idx} className="border border-gray-200 rounded-xl p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="text-xl font-bold text-gray-800 mb-1">{project.title}</h3>
                          <p className="text-gray-600">Client: {project.client}</p>
                        </div>
                        <span className={`px-4 py-2 rounded-full text-sm font-semibold ${
                          project.status === 'in-progress' 
                            ? 'bg-blue-100 text-blue-700' 
                            : 'bg-yellow-100 text-yellow-700'
                        }`}>
                          {project.status === 'in-progress' ? 'In Progress' : 'In Review'}
                        </span>
                      </div>
                      
                      <div className="grid grid-cols-3 gap-4 mb-4">
                        <div>
                          <div className="text-sm text-gray-500 mb-1">Budget</div>
                          <div className="font-bold text-gray-800">${project.budget}</div>
                        </div>
                        <div>
                          <div className="text-sm text-gray-500 mb-1">Deadline</div>
                          <div className="font-bold text-gray-800">{project.deadline}</div>
                        </div>
                        <div>
                          <div className="text-sm text-gray-500 mb-1">Progress</div>
                          <div className="font-bold text-gray-800">{project.progress}%</div>
                        </div>
                      </div>

                      <div className="mb-4">
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-gradient-to-r from-purple-600 to-blue-600 h-2 rounded-full"
                            style={{ width: `${project.progress}%` }}
                          ></div>
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <button className="flex-1 px-4 py-2 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition">
                          View Details
                        </button>
                        <button className="flex-1 px-4 py-2 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition">
                          Message Client
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Browse Projects Tab */}
            {activeTab === 'browse' && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-800">Available Projects</h2>
                  <input
                    type="text"
                    placeholder="Search projects..."
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>
                <div className="space-y-4">
                  {availableProjects.map((project, idx) => (
                    <div key={idx} className="border border-gray-200 rounded-xl p-6 hover:shadow-lg transition">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="text-xl font-bold text-gray-800 mb-2">{project.title}</h3>
                          <span className="inline-block bg-purple-100 text-purple-600 px-3 py-1 rounded-full text-sm font-semibold">
                            {project.category}
                          </span>
                        </div>
                        <div className="text-right">
                          <div className="text-xl font-bold text-purple-600">${project.budget}</div>
                          <div className="text-sm text-gray-500">{project.duration}</div>
                        </div>
                      </div>
                      
                      <div className="flex justify-between items-center">
                        <div className="text-sm text-gray-600">
                          Posted {project.postedTime} • {project.proposals} proposals
                        </div>
                        <button className="px-6 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-semibold hover:opacity-90 transition">
                          Submit Proposal
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Proposals Tab */}
            {activeTab === 'proposals' && (
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-6">My Proposals</h2>
                <div className="text-center py-12 text-gray-500">
                  <div className="text-6xl mb-4">📝</div>
                  <p>You have {stats.pendingProposals} pending proposals</p>
                  <p className="text-sm mt-2">Your proposals are being reviewed by clients</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default FreelancerDashboard;