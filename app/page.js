"use client";

import React from 'react';
import {
  Brain,
  Rocket,
  MessageSquare,
  Route,
  Sparkles,
} from 'lucide-react';
import Link from 'next/link';
import { UserButton } from '@clerk/nextjs';

export default function AILearningPlatform() {
  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-100 min-h-screen">
      {/* Navigation */}
      <nav className="bg-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Left Side - Logo */}
            <div className="flex items-center">
              <Brain className="text-indigo-600 w-8 h-8 mr-3" />
              <span className="text-2xl font-bold text-gray-800">AI Learn</span>
            </div>

            {/* Right Side - Links and User */}
            <div className="flex items-center space-x-6">
              <Link
                href="/workspace"
                className="text-indigo-600 font-semibold hover:text-indigo-800 transition"
              >
                Dashboard
              </Link>
              <UserButton afterSignOutUrl="/" />
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6">
            <div className="inline-flex items-center px-4 py-2 bg-indigo-100 text-indigo-700 rounded-full text-sm font-semibold">
              <Sparkles className="w-4 h-4 mr-2" />
              AI-Powered Learning
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
              Learn Smarter with{' '}
              <span className="text-indigo-600">AI Technology</span>
            </h1>
            <p className="text-xl text-gray-600">
              Personalized learning paths, intelligent assessments, and
              real-time feedback powered by advanced AI to accelerate your
              success.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/workspace">
                <button className="inline-flex items-center px-8 py-4 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                  <Rocket className="w-5 h-5 mr-2" />
                  Get Started Free
                </button>
              </Link>
            </div>
            <div className="flex items-center space-x-8 pt-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-indigo-600">50K+</div>
                <div className="text-sm text-gray-600">Active Learners</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-indigo-600">200+</div>
                <div className="text-sm text-gray-600">AI Courses</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-indigo-600">95%</div>
                <div className="text-sm text-gray-600">Success Rate</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Why Choose AI Learn?
          </h2>
          <p className="text-xl text-gray-600">
            Experience the future of education with cutting-edge AI technology
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Feature 1 */}
          <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2">
            <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mb-4">
              <Brain className="text-indigo-600 w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">
              Adaptive Learning
            </h3>
            <p className="text-gray-600">
              AI analyzes your progress and adapts content difficulty to match
              your learning pace perfectly.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
              <MessageSquare className="text-green-600 w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">
              Real-time Feedback
            </h3>
            <p className="text-gray-600">
              Get instant, personalized feedback on assignments and quizzes to
              improve faster.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-4">
              <Route className="text-purple-600 w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">
              Custom Paths
            </h3>
            <p className="text-gray-600">
              Follow personalized learning paths designed specifically for your
              goals and interests.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
