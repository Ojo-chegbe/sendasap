import React, { useState, useEffect } from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline';

const Testimonials = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const testimonials = [
    {
      name: "Adebayo Johnson",
      business: "AJ Electronics Lagos",
      content: "SendASAP transformed my electronics import business. Their procurement service helped me source quality products from Alibaba at amazing prices, and the shipping was incredibly fast. I've saved over 40% on my costs since switching to SendASAP.",
      rating: 5
    },
    {
      name: "Fatima Mohammed",
      business: "Fashion Forward Abuja",
      content: "The training academy was a game-changer for my fashion business. I learned everything about international trade, and now I'm importing directly from China with confidence. The one-on-one mentorship was worth every naira.",
      rating: 5
    },
    {
      name: "Chinedu Okafor",
      business: "Okafor Trading Company",
      content: "Their white labeling service helped me launch my own product line. From design to production monitoring, SendASAP handled everything professionally. My products are now selling in 5 states across Nigeria.",
      rating: 5
    },
    {
      name: "Aisha Bello",
      business: "Belle Beauty Supplies",
      content: "The RMB payment service is fantastic! No more worrying about currency exchange or payment complications. SendASAP handles all my payments to Chinese suppliers seamlessly, and their rates are very competitive.",
      rating: 5
    },
    {
      name: "Emeka Ndubisi",
      business: "Ndubisi Auto Parts",
      content: "I've been using SendASAP for 2 years now for my auto parts business. Their warehousing service is excellent - climate-controlled facilities and perfect inventory management. My goods are always in perfect condition.",
      rating: 5
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">What Our Customers Say</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Join hundreds of satisfied customers who trust SendASAP for their logistics needs
          </p>
        </div>

        <div className="relative">
          <div className="bg-white rounded-2xl border border-gray-200 p-8 md:p-12 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="flex justify-center mb-6">
                {[...Array(testimonials[currentSlide].rating)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-2xl">★</span>
                ))}
              </div>
              
              <blockquote className="text-xl text-gray-700 mb-8 leading-relaxed italic">
                "{testimonials[currentSlide].content}"
              </blockquote>
              
              <div className="border-t pt-6">
                <p className="text-lg font-semibold text-gray-900">
                  {testimonials[currentSlide].name}
                </p>
                <p className="text-primary-600 font-medium">
                  {testimonials[currentSlide].business}
                </p>
              </div>
            </div>
          </div>

          {/* Navigation arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-white border border-gray-200 rounded-full p-3 transition-colors duration-200 hover:bg-gray-50"
          >
            <ChevronLeftIcon className="h-6 w-6 text-gray-600" />
          </button>
          
          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-white border border-gray-200 rounded-full p-3 transition-colors duration-200 hover:bg-gray-50"
          >
            <ChevronRightIcon className="h-6 w-6 text-gray-600" />
          </button>

          {/* Indicators */}
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-colors duration-200 ${
                  index === currentSlide ? 'bg-primary-600' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;