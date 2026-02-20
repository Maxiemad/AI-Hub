import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Brain, Code, Target, Layers, Network, MessageSquare, Eye, Rocket, Clock, CheckCircle } from 'lucide-react';
import { courseModules } from '../utils/mock';
import { Card } from './ui/card';

const iconMap = {
  brain: Brain,
  code: Code,
  target: Target,
  layers: Layers,
  network: Network,
  'message-square': MessageSquare,
  eye: Eye,
  rocket: Rocket,
};

const CourseModules = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % courseModules.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + courseModules.length) % courseModules.length);
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  const currentModule = courseModules[currentIndex];
  const IconComponent = iconMap[currentModule.icon] || Brain;

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 via-white to-gray-50 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-blue-100 rounded-full blur-3xl opacity-30 -z-10"></div>
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-purple-100 rounded-full blur-3xl opacity-30 -z-10"></div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block bg-blue-50 text-blue-600 px-4 py-2 rounded-full text-sm font-medium mb-4">
            Course Curriculum
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Explore Our Course Modules
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            A comprehensive 8-module journey from fundamentals to advanced AI/ML concepts
          </p>
        </div>

        {/* Carousel */}
        <div className="relative">
          {/* Main Card */}
          <Card className="bg-white rounded-3xl shadow-2xl border-2 border-gray-100 overflow-hidden">
            <div className="grid md:grid-cols-2 gap-8 p-8 sm:p-12">
              {/* Left: Module Info */}
              <div className="space-y-6">
                {/* Module Number & Icon */}
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg">
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-blue-600">Module {currentModule.id}</p>
                    <p className="text-xs text-gray-500 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {currentModule.duration}
                    </p>
                  </div>
                </div>

                {/* Title & Description */}
                <div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-3">
                    {currentModule.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed text-lg">
                    {currentModule.description}
                  </p>
                </div>

                {/* Navigation Controls */}
                <div className="flex items-center gap-3 pt-4">
                  <button
                    onClick={prevSlide}
                    className="w-12 h-12 bg-gray-100 hover:bg-blue-600 hover:text-white rounded-full flex items-center justify-center transition-all duration-300 group"
                    aria-label="Previous module"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={nextSlide}
                    className="w-12 h-12 bg-blue-600 hover:bg-blue-700 text-white rounded-full flex items-center justify-center transition-all duration-300 shadow-lg hover:shadow-xl"
                    aria-label="Next module"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                  <div className="ml-4 text-sm text-gray-500 font-medium">
                    {currentIndex + 1} / {courseModules.length}
                  </div>
                </div>
              </div>

              {/* Right: Topics List */}
              <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8">
                <h4 className="text-xl font-semibold text-gray-900 mb-6 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-blue-600" />
                  Key Topics Covered
                </h4>
                <ul className="space-y-4">
                  {currentModule.topics.map((topic, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 group"
                    >
                      <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform">
                        <span className="text-white text-xs font-bold">{index + 1}</span>
                      </div>
                      <span className="text-gray-700 leading-relaxed">
                        {topic}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Card>

          {/* Pagination Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {courseModules.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`transition-all duration-300 rounded-full ${
                  index === currentIndex
                    ? 'w-8 h-3 bg-blue-600'
                    : 'w-3 h-3 bg-gray-300 hover:bg-gray-400'
                }`}
                aria-label={`Go to module ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Quick Module Grid */}
        <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {courseModules.map((module, index) => {
            const ModuleIcon = iconMap[module.icon] || Brain;
            return (
              <button
                key={module.id}
                onClick={() => goToSlide(index)}
                className={`p-4 rounded-xl border-2 transition-all duration-300 text-left ${
                  index === currentIndex
                    ? 'bg-blue-50 border-blue-600 shadow-lg scale-105'
                    : 'bg-white border-gray-200 hover:border-blue-300 hover:shadow-md'
                }`}
              >
                <ModuleIcon className={`w-6 h-6 mb-2 ${index === currentIndex ? 'text-blue-600' : 'text-gray-400'}`} />
                <p className={`text-xs font-medium ${index === currentIndex ? 'text-blue-600' : 'text-gray-600'}`}>
                  Module {module.id}
                </p>
                <p className={`text-sm font-semibold mt-1 ${index === currentIndex ? 'text-gray-900' : 'text-gray-700'}`}>
                  {module.title.split(' ').slice(0, 3).join(' ')}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CourseModules;
