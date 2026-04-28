import React from 'react';
import { EyeIcon, BoltIcon, GlobeAltIcon } from '@heroicons/react/24/outline';

const About = () => {
  const values = [
    {
      icon: EyeIcon,
      title: 'Transparency',
      description: 'Real-time tracking and clear pricing ensure you always know the status of your shipments and costs involved.'
    },
    {
      icon: BoltIcon,
      title: 'Speed',
      description: 'Optimized logistics networks and streamlined processes deliver your goods faster than traditional methods.'
    },
    {
      icon: GlobeAltIcon,
      title: 'Global Reach',
      description: 'Extensive network spanning major trading hubs worldwide, connecting businesses across continents seamlessly.'
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose SendASAP</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We're committed to revolutionizing international trade with our core values
          </p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {values.map((value) => (
            <div key={value.title} className="bg-white p-8 rounded-xl border border-gray-100 transition-all duration-300 hover:border-blue-200">
              <div className="flex justify-center mb-6">
                <div className="bg-gradient-primary p-4 rounded-full">
                  <value.icon className="h-8 w-8 text-white" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">{value.title}</h3>
              <p className="text-gray-600 text-center leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;