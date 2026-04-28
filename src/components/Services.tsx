import React, { useState } from 'react';
import { 
  ShoppingCartIcon, 
  TruckIcon, 
  BuildingStorefrontIcon,
  CreditCardIcon,
  CogIcon,
  XMarkIcon
} from '@heroicons/react/24/outline';

const Services = () => {
  const [selectedService, setSelectedService] = useState(null);

  const services = [
    {
      id: 'procurement',
      icon: ShoppingCartIcon,
      title: 'Procurement & Sourcing',
      shortDescription: 'Expert sourcing from global suppliers with quality assurance and competitive pricing.',
      fullDescription: 'Our procurement specialists have years of experience in sourcing high-quality products from verified suppliers across China and other major manufacturing hubs.',
      features: [
        'Verified supplier networks',
        'Quality control inspections',
        'Competitive price negotiations',
        'Product specification matching',
        'Sample coordination'
      ]
    },
    {
      id: 'shipping',
      icon: TruckIcon,
      title: 'Shipping & Logistics',
      shortDescription: 'Comprehensive shipping solutions with real-time tracking and secure handling.',
      fullDescription: 'From air freight to sea freight, we offer multiple shipping options to meet your timeline and budget requirements.',
      features: [
        'Air freight and sea freight options',
        'Express delivery services',
        'Comprehensive insurance coverage',
        'Customs clearance assistance',
        'Door-to-door delivery'
      ]
    },
    {
      id: 'warehousing',
      icon: BuildingStorefrontIcon,
      title: 'Warehousing',
      shortDescription: 'Secure storage solutions with inventory management and distribution services.',
      fullDescription: 'Our state-of-the-art warehousing facilities ensure your goods are stored safely with advanced inventory management systems.',
      features: [
        'Climate-controlled facilities',
        'Inventory management systems',
        'Flexible storage terms',
        'Pick and pack services',
        'Distribution coordination'
      ]
    },
    {
      id: 'payments',
      icon: CreditCardIcon,
      title: 'Payments (Pay for Me & RMB Trade)',
      shortDescription: 'Secure payment solutions for international transactions and currency exchange.',
      fullDescription: 'Simplify your international payments with our secure payment gateway and competitive exchange rates.',
      features: [
        'Secure payment processing',
        'Competitive exchange rates',
        'Multiple payment methods',
        'Escrow services',
        'Payment tracking'
      ]
    },
    {
      id: 'manufacturing',
      icon: CogIcon,
      title: 'White Labeling & Manufacturing',
      shortDescription: 'Custom manufacturing and private labeling services for brand development.',
      fullDescription: 'Build your brand with our comprehensive manufacturing and white labeling services, from design to production.',
      features: [
        'Custom product design',
        'Private labeling services',
        'Quality manufacturing partnerships',
        'Production monitoring',
        'Brand compliance assurance'
      ]
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive logistics solutions tailored to your business needs
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div key={service.id} className="bg-gray-50 p-8 rounded-xl border border-gray-200 transition-all duration-300 cursor-pointer transform hover:scale-105 hover:border-blue-400">
              <div className="flex justify-center mb-6">
                <div className="bg-gradient-accent p-4 rounded-full">
                  <service.icon className="h-8 w-8 text-white" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4 text-center">{service.title}</h3>
              <p className="text-gray-600 text-center mb-6 leading-relaxed">{service.shortDescription}</p>
              <div className="text-center">
                <button
                  onClick={() => setSelectedService(service)}
                  className="text-primary-600 hover:text-primary-800 font-semibold transition-colors duration-200"
                >
                  Learn More →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedService && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-96 overflow-y-auto">
            <div className="p-8">
              <div className="flex justify-between items-start mb-6">
                <div className="flex items-center space-x-4">
                  <div className="bg-gradient-accent p-3 rounded-full">
                    <selectedService.icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">{selectedService.title}</h3>
                </div>
                <button
                  onClick={() => setSelectedService(null)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <XMarkIcon className="h-6 w-6" />
                </button>
              </div>
              
              <p className="text-gray-600 mb-6 leading-relaxed">{selectedService.fullDescription}</p>
              
              <h4 className="text-lg font-semibold text-gray-900 mb-4">Key Features:</h4>
              <ul className="space-y-2">
                {selectedService.features.map((feature, index) => (
                  <li key={index} className="flex items-center text-gray-600">
                    <span className="bg-primary-100 text-primary-600 rounded-full p-1 mr-3">
                      ✓
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
              
              <div className="mt-8 text-center">
                <a
                  href="https://wa.me/2348144374266?text=Hello,%20I'm%20interested%20in%20your%20services"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gradient-primary text-white px-6 py-3 rounded-lg font-semibold transition-all duration-200"
                >
                  Get Started
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Services;