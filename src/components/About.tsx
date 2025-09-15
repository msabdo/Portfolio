import React from 'react';
import { Code, Coffee, Users } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">About Me</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto"></div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-lg text-gray-700 leading-relaxed">
              I'm a passionate software engineer with over 6 years of experience in building 
              scalable web applications and leading development teams. My journey started with 
              a Computer Science degree, and I've since worked with startups and enterprise 
              companies to deliver innovative solutions.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              I specialize in full-stack development, DevOps practices, and automation. 
              When I'm not coding, you'll find me exploring new technologies, contributing to 
              open-source projects, or mentoring fellow developers. I believe in writing clean, 
              maintainable code and creating exceptional user experiences.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <span className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                Problem Solver
              </span>
              <span className="px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                Team Leader
              </span>
              <span className="px-4 py-2 bg-purple-100 text-purple-800 rounded-full text-sm font-medium">
                Innovation Focused
              </span>
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="text-center p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <Code className="w-12 h-12 text-blue-600 mx-auto mb-4" />
              <h3 className="font-semibold text-gray-900 mb-2">Clean Code</h3>
              <p className="text-gray-600 text-sm">Writing maintainable and scalable solutions</p>
            </div>
            <div className="text-center p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <Users className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <h3 className="font-semibold text-gray-900 mb-2">Team Work</h3>
              <p className="text-gray-600 text-sm">Collaborating effectively with cross-functional teams</p>
            </div>
            <div className="text-center p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <Coffee className="w-12 h-12 text-amber-600 mx-auto mb-4" />
              <h3 className="font-semibold text-gray-900 mb-2">Continuous Learning</h3>
              <p className="text-gray-600 text-sm">Always staying updated with latest technologies</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;