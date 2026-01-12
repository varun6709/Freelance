import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function PostProject() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    projectTitle: '',
    category: '',
    description: '',
    skills: [],
    budget: '',
    budgetType: 'fixed',
    duration: '',
    experienceLevel: 'intermediate',
    attachments: []
  });

  const [skillInput, setSkillInput] = useState('');

  const categories = [
    'Web Development',
    'Mobile Development',
    'Design & Creative',
    'Writing & Content',
    'Digital Marketing',
    'Video & Animation',
    'Data Science',
    'Admin Support',
    'Customer Service',
    'Sales & Business'
  ];

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const addSkill = () => {
    if (skillInput.trim() && !formData.skills.includes(skillInput.trim())) {
      setFormData({
        ...formData,
        skills: [...formData.skills, skillInput.trim()]
      });
      setSkillInput('');
    }
  };

  const removeSkill = (skillToRemove) => {
    setFormData({
      ...formData,
      skills: formData.skills.filter(skill => skill !== skillToRemove)
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Project data:', formData);
    alert('Project posted successfully! Freelancers will start sending proposals soon.');
    navigate('/');
  };

  return (
    <div className="py-12">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-800 mb-4">Post a Project</h1>
            <p className="text-gray-600 text-lg">
              Tell us about your project and start receiving proposals from talented freelancers
            </p>
          </div>

          {/* Steps Indicator */}
          <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-10 h-10 bg-purple-600 text-white rounded-full flex items-center justify-center font-bold">1</div>
                <span className="ml-3 font-semibold text-gray-800">Project Details</span>
              </div>
              <div className="hidden md:block flex-grow h-1 bg-gray-200 mx-4"></div>
              <div className="flex items-center opacity-50">
                <div className="w-10 h-10 bg-gray-300 text-white rounded-full flex items-center justify-center font-bold">2</div>
                <span className="ml-3 font-semibold text-gray-600 hidden md:inline">Review & Post</span>
              </div>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-lg p-8">
            {/* Project Title */}
            <div className="mb-6">
              <label className="block text-gray-700 font-semibold mb-2">
                Project Title <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="projectTitle"
                value={formData.projectTitle}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="e.g., Build a responsive e-commerce website"
              />
              <p className="text-sm text-gray-500 mt-2">
                Write a clear, descriptive title that explains what you need
              </p>
            </div>

            {/* Category */}
            <div className="mb-6">
              <label className="block text-gray-700 font-semibold mb-2">
                Category <span className="text-red-500">*</span>
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value="">Select a category</option>
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            {/* Description */}
            <div className="mb-6">
              <label className="block text-gray-700 font-semibold mb-2">
                Project Description <span className="text-red-500">*</span>
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                required
                rows="8"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="Describe your project in detail. Include:&#10;• What you want to accomplish&#10;• Specific requirements or features&#10;• Any technical specifications&#10;• Examples or references (if applicable)&#10;• Timeline expectations"
              ></textarea>
              <p className="text-sm text-gray-500 mt-2">
                Minimum 100 characters. Be specific to get better proposals.
              </p>
            </div>

            {/* Skills Required */}
            <div className="mb-6">
              <label className="block text-gray-700 font-semibold mb-2">
                Skills Required <span className="text-red-500">*</span>
              </label>
              <div className="flex gap-2 mb-3">
                <input
                  type="text"
                  value={skillInput}
                  onChange={(e) => setSkillInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())}
                  className="flex-grow px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="e.g., React, Node.js, Figma"
                />
                <button
                  type="button"
                  onClick={addSkill}
                  className="px-6 py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition"
                >
                  Add
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {formData.skills.map(skill => (
                  <span key={skill} className="bg-purple-100 text-purple-700 px-4 py-2 rounded-full flex items-center">
                    {skill}
                    <button
                      type="button"
                      onClick={() => removeSkill(skill)}
                      className="ml-2 text-purple-700 hover:text-purple-900"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
              {formData.skills.length === 0 && (
                <p className="text-sm text-gray-500 mt-2">
                  Add at least 3 skills to help freelancers find your project
                </p>
              )}
            </div>

            {/* Budget Type */}
            <div className="mb-6">
              <label className="block text-gray-700 font-semibold mb-2">
                Budget Type <span className="text-red-500">*</span>
              </label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, budgetType: 'fixed' })}
                  className={`p-4 border-2 rounded-lg transition ${
                    formData.budgetType === 'fixed'
                      ? 'border-purple-600 bg-purple-50'
                      : 'border-gray-300 hover:border-purple-300'
                  }`}
                >
                  <div className="font-semibold text-gray-800 mb-1">Fixed Price</div>
                  <div className="text-sm text-gray-600">Pay a set amount for the entire project</div>
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, budgetType: 'hourly' })}
                  className={`p-4 border-2 rounded-lg transition ${
                    formData.budgetType === 'hourly'
                      ? 'border-purple-600 bg-purple-50'
                      : 'border-gray-300 hover:border-purple-300'
                  }`}
                >
                  <div className="font-semibold text-gray-800 mb-1">Hourly Rate</div>
                  <div className="text-sm text-gray-600">Pay for hours worked with regular updates</div>
                </button>
              </div>
            </div>

            {/* Budget Amount */}
            <div className="mb-6">
              <label className="block text-gray-700 font-semibold mb-2">
                {formData.budgetType === 'fixed' ? 'Project Budget' : 'Hourly Budget Range'} <span className="text-red-500">*</span>
              </label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <input
                  type="number"
                  name="budget"
                  value={formData.budget}
                  onChange={handleInputChange}
                  required
                  className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder={formData.budgetType === 'fixed' ? 'e.g., 5000' : 'Min rate (e.g., 30)'}
                />
                {formData.budgetType === 'hourly' && (
                  <input
                    type="number"
                    className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    placeholder="Max rate (e.g., 60)"
                  />
                )}
              </div>
              <p className="text-sm text-gray-500 mt-2">
                {formData.budgetType === 'fixed' 
                  ? 'Enter your total project budget in USD'
                  : 'Enter your hourly rate range to attract suitable freelancers'
                }
              </p>
            </div>

            {/* Project Duration */}
            <div className="mb-6">
              <label className="block text-gray-700 font-semibold mb-2">
                Project Duration <span className="text-red-500">*</span>
              </label>
              <select
                name="duration"
                value={formData.duration}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              >
                <option value="">Select duration</option>
                <option value="less-1-week">Less than 1 week</option>
                <option value="1-2-weeks">1-2 weeks</option>
                <option value="2-4-weeks">2-4 weeks</option>
                <option value="1-3-months">1-3 months</option>
                <option value="3-6-months">3-6 months</option>
                <option value="more-6-months">More than 6 months</option>
              </select>
            </div>

            {/* Experience Level */}
            <div className="mb-6">
              <label className="block text-gray-700 font-semibold mb-2">
                Freelancer Experience Level <span className="text-red-500">*</span>
              </label>
              <div className="space-y-3">
                <label className="flex items-start p-4 border-2 rounded-lg cursor-pointer hover:border-purple-300 transition">
                  <input
                    type="radio"
                    name="experienceLevel"
                    value="entry"
                    checked={formData.experienceLevel === 'entry'}
                    onChange={handleInputChange}
                    className="mt-1 mr-3"
                  />
                  <div>
                    <div className="font-semibold text-gray-800">Entry Level</div>
                    <div className="text-sm text-gray-600">Looking for someone with basic skills and eager to learn</div>
                  </div>
                </label>
                <label className="flex items-start p-4 border-2 rounded-lg cursor-pointer hover:border-purple-300 transition">
                  <input
                    type="radio"
                    name="experienceLevel"
                    value="intermediate"
                    checked={formData.experienceLevel === 'intermediate'}
                    onChange={handleInputChange}
                    className="mt-1 mr-3"
                  />
                  <div>
                    <div className="font-semibold text-gray-800">Intermediate</div>
                    <div className="text-sm text-gray-600">Looking for substantial experience and proven track record</div>
                  </div>
                </label>
                <label className="flex items-start p-4 border-2 rounded-lg cursor-pointer hover:border-purple-300 transition">
                  <input
                    type="radio"
                    name="experienceLevel"
                    value="expert"
                    checked={formData.experienceLevel === 'expert'}
                    onChange={handleInputChange}
                    className="mt-1 mr-3"
                  />
                  <div>
                    <div className="font-semibold text-gray-800">Expert</div>
                    <div className="text-sm text-gray-600">Looking for comprehensive expertise in my industry or project type</div>
                  </div>
                </label>
              </div>
            </div>

            {/* File Attachments */}
            <div className="mb-8">
              <label className="block text-gray-700 font-semibold mb-2">
                Attachments (Optional)
              </label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-purple-400 transition">
                <div className="text-4xl mb-3">📎</div>
                <p className="text-gray-600 mb-2">Drag and drop files here or click to browse</p>
                <p className="text-sm text-gray-500">Support for documents, images, and PDFs (Max 10MB each)</p>
                <input
                  type="file"
                  multiple
                  className="hidden"
                  accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                />
              </div>
            </div>

            {/* Submit Buttons */}
            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="flex-1 px-6 py-4 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition"
              >
                Save as Draft
              </button>
              <button
                type="submit"
                className="flex-1 px-6 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-semibold hover:opacity-90 transition shadow-lg"
              >
                Post Project
              </button>
            </div>
          </form>

          {/* Info Box */}
          <div className="mt-8 bg-blue-50 border-l-4 border-blue-500 p-6 rounded-lg">
            <h3 className="font-bold text-blue-900 mb-2">💡 Tips for a successful project post:</h3>
            <ul className="space-y-2 text-blue-800">
              <li>• Be specific about what you need and include all relevant details</li>
              <li>• Set a realistic budget based on project complexity</li>
              <li>• List all required skills to attract the right freelancers</li>
              <li>• Include examples or references if you have them</li>
              <li>• Respond promptly to proposals to get started faster</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PostProject;