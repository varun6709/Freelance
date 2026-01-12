import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Signup() {
  const [userType, setUserType] = useState(null);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match!');
      return;
    }
    // Here you would typically send the data to your backend
    console.log('Signup data:', { ...formData, userType });
    
    // Navigate to appropriate dashboard
    if (userType === 'freelancer') {
      navigate('/freelancer-dashboard');
    } else {
      navigate('/client-dashboard');
    }
  };

  if (!userType) {
    return (
      <div className="py-20 min-h-screen flex items-center">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-6 text-gray-800">Join FreelanceHub</h1>
            <p className="text-xl text-gray-600 mb-16">Choose how you want to get started</p>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div 
                onClick={() => setUserType('freelancer')}
                className="bg-white rounded-2xl p-12 shadow-xl hover:shadow-2xl transition transform hover:-translate-y-2 cursor-pointer border-4 border-transparent hover:border-purple-500"
              >
                <div className="text-7xl mb-6">💼</div>
                <h2 className="text-3xl font-bold mb-4 text-gray-800">I'm a Freelancer</h2>
                <p className="text-gray-600 mb-8 text-lg">
                  Find great projects and build your career working with top clients worldwide
                </p>
                <ul className="text-left space-y-3 mb-8">
                  <li className="flex items-center text-gray-700">
                    <span className="text-green-500 mr-3 text-xl">✓</span>
                    <span>Access unlimited projects</span>
                  </li>
                  <li className="flex items-center text-gray-700">
                    <span className="text-green-500 mr-3 text-xl">✓</span>
                    <span>Set your own rates</span>
                  </li>
                  <li className="flex items-center text-gray-700">
                    <span className="text-green-500 mr-3 text-xl">✓</span>
                    <span>Work on your schedule</span>
                  </li>
                  <li className="flex items-center text-gray-700">
                    <span className="text-green-500 mr-3 text-xl">✓</span>
                    <span>Build your portfolio</span>
                  </li>
                </ul>
                <button className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:opacity-90 transition">
                  Sign Up as Freelancer
                </button>
              </div>

              <div 
                onClick={() => setUserType('client')}
                className="bg-white rounded-2xl p-12 shadow-xl hover:shadow-2xl transition transform hover:-translate-y-2 cursor-pointer border-4 border-transparent hover:border-blue-500"
              >
                <div className="text-7xl mb-6">🏢</div>
                <h2 className="text-3xl font-bold mb-4 text-gray-800">I'm a Client</h2>
                <p className="text-gray-600 mb-8 text-lg">
                  Hire expert freelancers to bring your projects to life
                </p>
                <ul className="text-left space-y-3 mb-8">
                  <li className="flex items-center text-gray-700">
                    <span className="text-green-500 mr-3 text-xl">✓</span>
                    <span>Access 50,000+ freelancers</span>
                  </li>
                  <li className="flex items-center text-gray-700">
                    <span className="text-green-500 mr-3 text-xl">✓</span>
                    <span>Post projects for free</span>
                  </li>
                  <li className="flex items-center text-gray-700">
                    <span className="text-green-500 mr-3 text-xl">✓</span>
                    <span>Secure payment protection</span>
                  </li>
                  <li className="flex items-center text-gray-700">
                    <span className="text-green-500 mr-3 text-xl">✓</span>
                    <span>24/7 customer support</span>
                  </li>
                </ul>
                <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-xl font-bold text-lg hover:opacity-90 transition">
                  Sign Up as Client
                </button>
              </div>
            </div>

            <p className="mt-8 text-gray-600">
              Already have an account? 
              <button className="text-purple-600 font-semibold ml-2 hover:text-purple-700">
                Log In
              </button>
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-16 min-h-screen">
      <div className="container mx-auto px-6">
        <div className="max-w-md mx-auto">
          <button 
            onClick={() => setUserType(null)}
            className="text-purple-600 font-semibold mb-6 hover:text-purple-700 flex items-center"
          >
            ← Back
          </button>

          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="text-center mb-8">
              <div className="text-6xl mb-4">{userType === 'freelancer' ? '💼' : '🏢'}</div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">
                Sign Up as {userType === 'freelancer' ? 'Freelancer' : 'Client'}
              </h1>
              <p className="text-gray-600">Create your account to get started</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Full Name</label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="Enter your full name"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="Enter your email"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">Password</label>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  required
                  minLength="8"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="Create a password"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">Confirm Password</label>
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  required
                  minLength="8"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="Confirm your password"
                />
              </div>

              <div className="flex items-start">
                <input
                  type="checkbox"
                  required
                  className="mt-1 mr-3"
                />
                <span className="text-sm text-gray-600">
                  I agree to the <a href="#" className="text-purple-600 hover:text-purple-700">Terms of Service</a> and <a href="#" className="text-purple-600 hover:text-purple-700">Privacy Policy</a>
                </span>
              </div>

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-4 rounded-lg font-bold text-lg hover:opacity-90 transition shadow-lg"
              >
                Create Account
              </button>
            </form>

            <p className="mt-6 text-center text-gray-600">
              Already have an account? 
              <button className="text-purple-600 font-semibold ml-2 hover:text-purple-700">
                Log In
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Signup;