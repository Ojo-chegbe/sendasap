import React from 'react';
import { ChatBubbleLeftRightIcon, TagIcon, ShoppingBagIcon } from '@heroicons/react/24/outline';

const TelegramChannel = () => {
  return (
    <section className="py-20 bg-gradient-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="flex justify-center mb-6">
            <div className="bg-white/10 p-4 rounded-full">
              <ChatBubbleLeftRightIcon className="h-12 w-12 text-white" />
            </div>
          </div>
          
          <h2 className="text-4xl font-bold text-white mb-6">Join Our Telegram Channel</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-3xl mx-auto">
            Get exclusive access to preorder deals, wholesale opportunities, and retail products directly from China
          </p>
          
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl">
              <TagIcon className="h-8 w-8 text-accent-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-white mb-2">Preorder Deals</h3>
              <p className="text-blue-100 text-sm">Exclusive early access to new products at special prices</p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl">
              <ShoppingBagIcon className="h-8 w-8 text-accent-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-white mb-2">Wholesale Opportunities</h3>
              <p className="text-blue-100 text-sm">Bulk purchasing options with significant discounts</p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl">
              <ChatBubbleLeftRightIcon className="h-8 w-8 text-accent-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-white mb-2">Direct Updates</h3>
              <p className="text-blue-100 text-sm">Real-time notifications on new arrivals and offers</p>
            </div>
          </div>
          
          <a
            href="https://t.me/Sendasapwholesale"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gradient-accent text-white px-8 py-4 rounded-lg font-semibold text-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300 inline-flex items-center space-x-3"
          >
            <ChatBubbleLeftRightIcon className="h-6 w-6" />
            <span>Join Telegram Channel</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default TelegramChannel;