import React from 'react';

function About() {
  return (
    <div className="py-16">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold text-center mb-8 text-gray-800">About FreelanceHub</h1>
          <p className="text-xl text-gray-600 text-center mb-16">
            Connecting talented freelancers with amazing opportunities worldwide
          </p>

          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 mb-12">
            <h2 className="text-3xl font-bold mb-6 text-gray-800">Our Mission</h2>
            <p className="text-gray-600 text-lg mb-6">
              At FreelanceHub, we believe in the power of remote work and the global talent pool. Our mission is to create a seamless platform where businesses can find exceptional freelancers, and talented professionals can discover meaningful projects that match their skills and passions.
            </p>
            <p className="text-gray-600 text-lg">
              We're committed to building a community based on trust, quality, and mutual success. Whether you're a startup looking for your first designer or a seasoned freelancer seeking your next challenge, FreelanceHub is your partner in achieving your goals.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-gradient-to-br from-purple-500 to-blue-500 rounded-2xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-4">For Clients</h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <span className="mr-3 text-xl">✓</span>
                  <span>Access to 50,000+ verified freelancers</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3 text-xl">✓</span>
                  <span>Secure payment protection</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3 text-xl">✓</span>
                  <span>24/7 customer support</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3 text-xl">✓</span>
                  <span>Quality guarantee on all projects</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3 text-xl">✓</span>
                  <span>Easy milestone-based payments</span>
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-4">For Freelancers</h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <span className="mr-3 text-xl">✓</span>
                  <span>Unlimited project applications</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3 text-xl">✓</span>
                  <span>Fair and transparent pricing</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3 text-xl">✓</span>
                  <span>Build your professional portfolio</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3 text-xl">✓</span>
                  <span>Get paid on time, every time</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3 text-xl">✓</span>
                  <span>Access to skill development resources</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 mb-12">
            <h2 className="text-3xl font-bold mb-8 text-gray-800 text-center">Why Choose FreelanceHub?</h2>
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-5xl mb-4">🛡️</div>
                <h3 className="text-xl font-bold mb-3 text-gray-800">Secure Platform</h3>
                <p className="text-gray-600">Your payments and data are protected with enterprise-grade security and encryption</p>
              </div>
              <div>
                <div className="text-5xl mb-4">⚡</div>
                <h3 className="text-xl font-bold mb-3 text-gray-800">Fast Matching</h3>
                <p className="text-gray-600">Our AI-powered system connects you with the right talent quickly and efficiently</p>
              </div>
              <div>
                <div className="text-5xl mb-4">🌟</div>
                <h3 className="text-xl font-bold mb-3 text-gray-800">Quality First</h3>
                <p className="text-gray-600">We verify all freelancers to ensure top-tier professional standards</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
            <h2 className="text-3xl font-bold mb-8 text-gray-800 text-center">Our Values</h2>
            <div className="space-y-6">
              <div className="flex items-start">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                  <span className="text-2xl">💼</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-gray-800">Professionalism</h3>
                  <p className="text-gray-600">We maintain the highest standards of professional conduct and service quality</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                  <span className="text-2xl">🤝</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-gray-800">Trust</h3>
                  <p className="text-gray-600">Building lasting relationships through transparency and reliable service</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                  <span className="text-2xl">🚀</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-gray-800">Innovation</h3>
                  <p className="text-gray-600">Continuously improving our platform to serve you better</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                  <span className="text-2xl">🌍</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-gray-800">Global Community</h3>
                  <p className="text-gray-600">Connecting talent and opportunities across borders and time zones</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;