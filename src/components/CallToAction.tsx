import React from 'react';
import { Link } from 'react-router-dom';

const CallToAction = () => {
  const stats = [
    { number: '500+', label: 'Happy Customers' },
    { number: '50+', label: 'Countries Served' },
    { number: '99.9%', label: 'Delivery Success Rate' }
  ];

  return (
    <section className="py-20 bg-gradient-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
          Ready to Start Your Import Journey?
        </h2>
        <p className="text-xl text-blue-100 mb-12 max-w-3xl mx-auto">
          Join thousands of successful entrepreneurs who trust SendASAP for their international trade needs
        </p>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-accent-300 mb-2">
                {stat.number}
              </div>
              <div className="text-blue-100 text-lg">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="https://wa.me/2348144374266?text=Hello,%20I%20want%20to%20start%20my%20import%20journey%20with%20SendASAP"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gradient-accent text-white px-8 py-4 rounded-lg font-semibold text-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
          >
            Start Importing Now
          </a>
          <a
            href="https://t.me/Sendasapwholesale"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
          >
            Join Telegram Channel
          </a>
          <Link
            to="/tracking"
            className="bg-white/10 backdrop-blur-sm border border-white/20 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white/20 transition-all duration-300"
          >
            Track Your Shipment
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;