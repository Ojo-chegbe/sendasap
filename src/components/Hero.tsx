import { ArrowRight, Package, Globe, Zap } from 'lucide-react';

const Hero = () => {
  return (
    <section className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-in">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              Fast, Reliable, and Affordable 
              <span className="text-blue-200 block">Logistics & Procurement</span>
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8 leading-relaxed">
              Your trusted partner for seamless international shipping, procurement, and logistics solutions. 
              From sourcing to delivery, we handle it all.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <a 
                href="https://wa.me/2348144374266?text=Hi! I want to get started with shipping services."
                target="_blank"
                rel="noopener noreferrer"
                className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-xl font-semibold text-lg flex items-center justify-center gap-2 transition-colors shadow-lg"
              >
                Ship Now
                <ArrowRight className="h-5 w-5" />
              </a>
              <a
                href="/track"
                className="bg-white text-blue-700 px-8 py-4 rounded-xl font-semibold text-lg flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors shadow-lg"
              >
                Track Shipment
                <Package className="h-5 w-5" />
              </a>
            </div>

            <div className="flex items-center gap-8 text-blue-100">
              <div className="flex items-center gap-2">
                <Globe className="h-5 w-5" />
                <span className="font-medium">Global Reach</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="h-5 w-5" />
                <span className="font-medium">Fast Delivery</span>
              </div>
              <div className="flex items-center gap-2">
                <Package className="h-5 w-5" />
                <span className="font-medium">Secure Packaging</span>
              </div>
            </div>
          </div>

          <div className="hidden lg:block animate-fade-in">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-blue-600 rounded-3xl blur-2xl opacity-20"></div>
              <img
                src="/Hero.jpg"
                alt="Logistics and shipping"
                className="relative rounded-3xl shadow-2xl w-full h-96 object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;