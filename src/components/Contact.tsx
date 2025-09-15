import React from 'react';
import { Mail, Phone, Linkedin, Github, MapPin } from 'lucide-react';

const Contact: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact" className="bg-gray-900 text-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Get In Touch</h2>
          <div className="w-24 h-1 bg-blue-500 mx-auto mb-4"></div>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Ready to collaborate on your next project? Let's discuss how we can work together to bring your ideas to life.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <div className="text-center">
            <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Mail className="w-8 h-8" />
            </div>
            <h3 className="font-semibold mb-2">Email</h3>
            <a href="mailto:john.smith@example.com" className="text-gray-300 hover:text-blue-400 transition-colors">
              john.smith@example.com
            </a>
          </div>
          
          <div className="text-center">
            <div className="bg-green-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Phone className="w-8 h-8" />
            </div>
            <h3 className="font-semibold mb-2">Phone</h3>
            <a href="tel:+1234567890" className="text-gray-300 hover:text-green-400 transition-colors">
              +1 (234) 567-8900
            </a>
          </div>
          
          <div className="text-center">
            <div className="bg-blue-700 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Linkedin className="w-8 h-8" />
            </div>
            <h3 className="font-semibold mb-2">LinkedIn</h3>
            <a 
              href="https://linkedin.com/in/johnsmith" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-300 hover:text-blue-400 transition-colors"
            >
              linkedin.com/in/johnsmith
            </a>
          </div>
          
          <div className="text-center">
            <div className="bg-gray-700 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Github className="w-8 h-8" />
            </div>
            <h3 className="font-semibold mb-2">GitHub</h3>
            <a 
              href="https://github.com/johnsmith" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-300 hover:text-gray-400 transition-colors"
            >
              github.com/johnsmith
            </a>
          </div>
        </div>
        
        <div className="text-center">
          <div className="flex items-center justify-center mb-4">
            <MapPin className="w-5 h-5 mr-2 text-gray-400" />
            <span className="text-gray-300">San Francisco, CA</span>
          </div>
          
          <div className="border-t border-gray-700 pt-8">
            <p className="text-gray-400">
              &copy; {currentYear} John Smith. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Contact;