import React from 'react';
import { Server, Zap, Code2, Cog } from 'lucide-react';

interface Service {
  icon: React.ReactNode;
  title: string;
  description: string;
  features: string[];
}

const Services: React.FC = () => {
  const services: Service[] = [
    {
      icon: <Code2 className="w-12 h-12 text-blue-600" />,
      title: "Full Stack Development",
      description: "End-to-end web application development with modern technologies and best practices.",
      features: ["React & Vue.js", "Node.js & Python", "Database Design", "API Development"]
    },
    {
      icon: <Server className="w-12 h-12 text-green-600" />,
      title: "DevOps Engineering",
      description: "Streamline your deployment process with automated CI/CD pipelines and infrastructure.",
      features: ["AWS & Azure", "Docker & Kubernetes", "Infrastructure as Code", "Monitoring Setup"]
    },
    {
      icon: <Zap className="w-12 h-12 text-yellow-600" />,
      title: "Automation & CI/CD",
      description: "Automate your workflows and improve development efficiency with custom solutions.",
      features: ["GitHub Actions", "Jenkins Pipelines", "Testing Automation", "Deployment Scripts"]
    },
    {
      icon: <Cog className="w-12 h-12 text-purple-600" />,
      title: "System Architecture",
      description: "Design scalable and maintainable system architectures for your applications.",
      features: ["Microservices", "Load Balancing", "Performance Optimization", "Security Implementation"]
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">My Services</h2>
          <div className="w-24 h-1 bg-blue-600 mx-auto mb-4"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive solutions to help your business grow and succeed in the digital landscape
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group">
              <div className="p-8">
                <div className="mb-6 group-hover:scale-110 transition-transform duration-300">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">{service.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-gray-700">
                      <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="px-8 pb-8">
                <button className="w-full py-2 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium">
                  Learn More
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;