import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function ClientDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const navigate = useNavigate();

  const stats = {
    activeProjects: 4,
    completedProjects: 12,
    totalSpent: 23750,
    hiredFreelancers: 8
  };

  const activeProjects = [
    {
      title: 'E-commerce Website Development',
      freelancer: 'Sarah Johnson',
      budget: 5500,
      progress: 45,
      deadline: '2026-02-15',
      proposals: 24,
      status: 'in-progress'
    },
    {
      title: 'Mobile App UI/UX Design',
      freelancer: 'Michael Chen',
      budget: 3200,
      progress: 70,
      deadline: '2026-01-30',
      proposals: 18,
      status: 'in-progress'
    },
    {
      title: 'Content Writing - 50 Articles',
      freelancer: 'Emily Rodriguez',
      budget: 2500,
      progress: 85,
      deadline: '2026-01-20',
      proposals: 31,
      status: 'review'
    },
    {
      title: 'Logo Design Package',
      freelancer: null,
      budget: 800,
      progress: 0,
      deadline: '2026-02-05',
      proposals: 15,
      status: 'open'
    }
  ];

  return (
    <div className="py-12 min-h-screen bg-gray-50">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold text-gray-800 mb-2">Client Dashboard</h1>
            <p className="text-gray-600">Manage your projects and hired freelancers</p>
          </div>
          <button 
            onClick={() => navigate('/post-project')}
            className="px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-semibold hover:opacity-90 transition shadow-lg"
          >
            + Post New Project
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="text-3xl">📊</div>
              <div className="text-3xl font-bold text-purple-600">{stats.activeProjects}</div>
            </div>
            <div className="font-semibold text-gray-800">Active Projects</div>
            <div className="text-sm text-gray-500">Currently running</div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="text-3xl">✅</div>
              <div className="text-3xl font-bold text-green-600">{stats.completedProjects}</div>
            </div>
            <div className="font-semibold text-gray-800">Completed</div>
            <div className="text-sm text-gray-500">Successfully finished</div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="text-3xl">💰</div>
              <div className="text-3xl font-bold text-blue-600">${stats.totalSpent}</div>
            </div>
            <div className="font-semibold text-gray-800">Total Spent</div>
            <div className="text-sm text-gray-500">All-time investment</div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="text-3xl">👥</div>
              <div className="text-3xl font-bold text-orange-600">{stats.hiredFreelancers}</div>
            </div>
            <div className="font-semibold text-gray-800">Freelancers</div>
            <div className="text-sm text-gray-500">Total hired</div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl shadow-lg mb-8">
          <div className="flex border-b overflow-x-auto">
            <button
              onClick={() => setActiveTab('overview')}
              className={`px-6 py-4 font-semibold whitespace-nowrap ${
                activeTab === 'overview'
                  ? 'text-purple-600 border-b-2 border-purple-600'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setActiveTab('projects')}
              className={`px-6 py-4 font-semibold whitespace-nowrap ${
                activeTab === 'projects'
                  ? 'text-purple-600 border-b-2 border-purple-600'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              My Projects ({stats.activeProjects})
            </button>
            <button
              onClick={() => setActiveTab('proposals')}
              className={`px-6 py-4 font-semibold whitespace-nowrap ${
                activeTab === 'proposals'
                  ? 'text-purple-600 border-b-2 border-purple-600'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Proposals Received
            </button>
            <button
              onClick={() => setActiveTab('freelancers')}
              className={`px-6 py-4 font-semibold whitespace-nowrap ${
                activeTab === 'freelancers'
                  ? 'text-purple-600 border-b-2 border-purple-600'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              Hired Freelancers
            </button>
          </div>

          <div className="p-6">
            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Recent Activity</h2>
                <div className="space-y-4">
                  <div className="flex items-start p-4 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                    <div className="text-2xl mr-4">📝</div>
                    <div>
                      <div className="font-semibold text-gray-800">New proposal received!</div>
                      <div className="text-sm text-gray-600">5 freelancers submitted proposals for "Logo Design Package"</div>
                      <div className="text-xs text-gray-500 mt-1">1 hour ago</div>
                    </div>
                  </div>
                  <div className="flex items-start p-4 bg-green-50 rounded-lg border-l-4 border-green-500">
                    <div className="text-2xl mr-4">✅</div>
                    <div>
                      <div className="font-semibold text-gray-800">Milestone approved!</div>
                      <div className="text-sm text-gray-600">Emily Rodriguez completed "Content Writing - 50 Articles" milestone 3</div>
                      <div className="text-xs text-gray-500 mt-1">3 hours ago</div>
                    </div>
                  </div>
                  <div className="flex items-start p-4 bg-purple-50 rounded-lg border-l-4 border-purple-500">
                    <div className="text-2xl mr-4">💬</div>
                    <div>
                      <div className="font-semibold text-gray-800">New message from Sarah Johnson</div>
                      <div className="text-sm text-gray-600">Your freelancer sent an update on the E-commerce Website project</div>
                      <div className="text-xs text-gray-500 mt-1">5 hours ago</div>
                    </div>
                  </div>
                  <div className="flex items-start p-4 bg-orange-50 rounded-lg border-l-4 border-orange-500">
                    <div className="text-2xl mr-4">⏰</div>
                    <div>
                      <div className="font-semibold text-gray-800">Deadline reminder</div>
                      <div className="text-sm text-gray-600">"Content Writing - 50 Articles" is due in 8 days</div>
                      <div className="text-xs text-gray-500 mt-1">1 day ago</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Projects Tab */}
            {activeTab === 'projects' && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-800">My Projects</h2>
                  <div className="flex gap-3">
                    <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500">
                      <option>All Projects</option>
                      <option>Active</option>
                      <option>In Review</option>
                      <option>Completed</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-6">
                  {activeProjects.map((project, idx) => (
                    <div key={idx} className="border border-gray-200 rounded-xl p-6 hover:shadow-lg transition">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="text-xl font-bold text-gray-800 mb-2">{project.title}</h3>
                          {project.freelancer ? (
                            <p className="text-gray-600">Freelancer: <span className="font-semibold">{project.freelancer}</span></p>
                          ) : (
                            <p className="text-orange-600 font-semibold">Awaiting selection • {project.proposals} proposals</p>
                          )}
                        </div>
                        <span className={`px-4 py-2 rounded-full text-sm font-semibold ${
                          project.status === 'in-progress' 
                            ? 'bg-blue-100 text-blue-700' 
                            : project.status === 'review'
                            ? 'bg-yellow-100 text-yellow-700'
                            : 'bg-gray-100 text-gray-700'
                        }`}>
                          {project.status === 'in-progress' ? 'In Progress' : project.status === 'review' ? 'In Review' : 'Open'}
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

                      {project.freelancer && (
                        <div className="mb-4">
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-gradient-to-r from-purple-600 to-blue-600 h-2 rounded-full"
                              style={{ width: `${project.progress}%` }}
                            ></div>
                          </div>
                        </div>
                      )}

                      <div className="flex gap-3">
                        {project.freelancer ? (
                          <>
                            <button className="flex-1 px-4 py-2 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition">
                              View Details
                            </button>
                            <button className="flex-1 px-4 py-2 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition">
                              Message Freelancer
                            </button>
                          </>
                        ) : (
                          <button className="flex-1 px-4 py-2 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition">
                            View {project.proposals} Proposals
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Proposals Tab */}
            {activeTab === 'proposals' && (
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Proposals Received</h2>
                <div className="text-center py-12 text-gray-500">
                  <div className="text-6xl mb-4">📬</div>
                  <p className="text-lg">You have proposals waiting for review</p>
                  <p className="text-sm mt-2">Review and hire the best freelancers for your projects</p>
                  <button className="mt-6 px-6 py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition">
                    View All Proposals
                  </button>
                </div>
              </div>
            )}

            {/* Freelancers Tab */}
            {activeTab === 'freelancers' && (
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Hired Freelancers</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  {['Sarah Johnson', 'Michael Chen', 'Emily Rodriguez'].map((name, idx) => (
                    <div key={idx} className="border border-gray-200 rounded-xl p-6">
                      <div className="flex items-center mb-4">
                        <div className="text-5xl mr-4">👤</div>
                        <div>
                          <h3 className="text-xl font-bold text-gray-800">{name}</h3>
                          <p className="text-gray-600">
                            {idx === 0 ? 'Full Stack Developer' : idx === 1 ? 'UI/UX Designer' : 'Content Writer'}
                          </p>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4 mb-4">
                        <div>
                          <div className="text-sm text-gray-500">Projects</div>
                          <div className="font-bold text-gray-800">{idx + 1}</div>
                        </div>
                        <div>
                          <div className="text-sm text-gray-500">Rating</div>
                          <div className="font-bold text-gray-800">⭐ {4.8 + idx * 0.1}</div>
                        </div>
                      </div>
                      <button className="w-full px-4 py-2 border-2 border-purple-600 text-purple-600 rounded-lg font-semibold hover:bg-purple-50 transition">
                        View Profile
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ClientDashboard;