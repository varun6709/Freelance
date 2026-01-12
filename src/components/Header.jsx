import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <nav className="container mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">F</span>
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              FreelanceHub
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8">
            <Link 
              to="/"
              className={`${isActive('/') ? 'text-purple-600 font-semibold' : 'text-gray-700'} hover:text-purple-600 transition`}
            >
              Home
            </Link>
            <Link 
              to="/browse-freelancers"
              className={`${isActive('/browse-freelancers') ? 'text-purple-600 font-semibold' : 'text-gray-700'} hover:text-purple-600 transition`}
            >
              Browse Freelancers
            </Link>
            <Link 
              to="/post-project"
              className={`${isActive('/post-project') ? 'text-purple-600 font-semibold' : 'text-gray-700'} hover:text-purple-600 transition`}
            >
              Post Project
            </Link>
            <Link 
              to="/about"
              className={`${isActive('/about') ? 'text-purple-600 font-semibold' : 'text-gray-700'} hover:text-purple-600 transition`}
            >
              About
            </Link>
          </div>

          {/* Desktop Auth Buttons */}
          <div className="hidden md:flex space-x-4">
            <button className="px-4 py-2 text-purple-600 hover:text-purple-700 font-semibold transition">
              Login
            </button>
            <Link 
              to="/signup"
              className="px-6 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg font-semibold hover:opacity-90 transition shadow-lg"
            >
              Sign Up
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-gray-700"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-3">
            <Link 
              to="/" 
              onClick={() => setIsMenuOpen(false)}
              className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded"
            >
              Home
            </Link>
            <Link 
              to="/browse-freelancers" 
              onClick={() => setIsMenuOpen(false)}
              className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded"
            >
              Browse Freelancers
            </Link>
            <Link 
              to="/post-project" 
              onClick={() => setIsMenuOpen(false)}
              className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded"
            >
              Post Project
            </Link>
            <Link 
              to="/about" 
              onClick={() => setIsMenuOpen(false)}
              className="block px-4 py-2 text-gray-700 hover:bg-gray-100 rounded"
            >
              About
            </Link>
            <Link 
              to="/signup" 
              onClick={() => setIsMenuOpen(false)}
              className="block px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded text-center"
            >
              Sign Up
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
}

export default Header;