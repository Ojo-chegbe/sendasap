import React from 'react';
import { AcademicCapIcon, UserIcon, ClockIcon } from '@heroicons/react/24/outline';

const TrainingAcademy = () => {
  const programs = [
    {
      title: 'Importation Masterclass',
      price: '₦75,000',
      duration: '8 weeks',
      level: 'Advanced',
      icon: AcademicCapIcon,
      description: 'Comprehensive program covering all aspects of international trade and importation business.',
      modules: [
        'International trade fundamentals',
        'Customs and documentation',
        'Risk management strategies',
        'Supplier relationship building',
        'Quality control processes'
      ]
    },
    {
      title: 'Advanced Importation Training',
      price: '₦45,000',
      duration: '6 weeks',
      level: 'Intermediate',
      icon: ClockIcon,
      description: 'Focused training on practical importation skills and business operations.',
      modules: [
        'Import/export procedures',
        'Documentation requirements',
        'Shipping methods and costs',
        'Payment solutions',
        'Legal compliance'
      ]
    },
    {
      title: 'One-on-One Mentorship',
      price: '₦100,000',
      duration: '12 weeks',
      level: 'Personal',
      icon: UserIcon,
      description: 'Personalized mentorship program with direct access to import/export experts.',
      modules: [
        'Personalized business analysis',
        'Custom strategy development',
        'Direct mentor access',
        'Real-time problem solving',
        'Ongoing support and guidance'
      ]
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">SendASAP Training Academy</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Master international trade with our comprehensive training programs designed by industry experts
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {programs.map((program) => (
            <div key={program.title} className="bg-gray-50 rounded-xl p-8 border border-gray-200 transition-all duration-300 hover:border-blue-400">
              <div className="flex justify-center mb-6">
                <div className="bg-gradient-accent p-4 rounded-full">
                  <program.icon className="h-8 w-8 text-white" />
                </div>
              </div>
              
              <h3 className="text-2xl font-bold text-gray-900 mb-2 text-center">{program.title}</h3>
              
              <div className="flex justify-center items-center space-x-4 mb-4">
                <span className="text-3xl font-bold text-primary-600">{program.price}</span>
                <div className="text-sm text-gray-500">
                  <div>{program.duration}</div>
                  <div>{program.level} Level</div>
                </div>
              </div>
              
              <p className="text-gray-600 text-center mb-6 leading-relaxed">{program.description}</p>
              
              <div className="mb-8">
                <h4 className="font-semibold text-gray-900 mb-3">Course Modules:</h4>
                <ul className="space-y-2">
                  {program.modules.map((module, index) => (
                    <li key={index} className="flex items-start text-sm text-gray-600">
                      <span className="bg-primary-100 text-primary-600 rounded-full p-1 mr-3 mt-0.5 text-xs">
                        ✓
                      </span>
                      {module}
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="text-center">
                <a
                  href="https://wa.me/2348144374266?text=Hello,%20I'm%20interested%20in%20the%20training%20programs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-gradient-primary text-white px-6 py-3 rounded-lg font-semibold transition-all duration-200 inline-block"
                >
                  Enroll Now
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrainingAcademy;