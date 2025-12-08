import { ExternalLink, ShoppingBag, Globe, Star } from 'lucide-react';

const EcommerceStores = () => {
  const stores = [
    {
      name: 'Alibaba',
      description: 'Global B2B marketplace for wholesale products',
      url: 'https://www.alibaba.com',
      category: 'B2B Marketplace',
      icon: '🛒',
      color: 'from-orange-500 to-red-500'
    },
    {
      name: '1688.com',
      description: 'China\'s largest B2B wholesale platform',
      url: 'https://www.1688.com',
      category: 'Wholesale',
      icon: '🏭',
      color: 'from-blue-500 to-purple-500'
    },
    {
      name: 'Taobao',
      description: 'China\'s largest online shopping platform',
      url: 'https://www.taobao.com',
      category: 'Retail',
      icon: '🛍️',
      color: 'from-green-500 to-teal-500'
    },
    {
      name: 'Tmall',
      description: 'Premium B2C platform for branded products',
      url: 'https://www.tmall.com',
      category: 'Premium Retail',
      icon: '👑',
      color: 'from-pink-500 to-rose-500'
    },
    {
      name: 'JD.com',
      description: 'Leading e-commerce platform with fast delivery',
      url: 'https://www.jd.com',
      category: 'E-commerce',
      icon: '📦',
      color: 'from-red-500 to-orange-500'
    },
    {
      name: 'Pinduoduo',
      description: 'Social commerce platform with group buying',
      url: 'https://www.pinduoduo.com',
      category: 'Social Commerce',
      icon: '👥',
      color: 'from-yellow-500 to-orange-500'
    }
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Popular Chinese E-commerce Platforms
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Access the world's largest online marketplaces. We help you navigate and source from these platforms with ease.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {stores.map((store, index) => (
            <a
              key={index}
              href={store.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 overflow-hidden"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${store.color} flex items-center justify-center text-2xl shadow-lg`}>
                    {store.icon}
                  </div>
                  <ExternalLink className="h-5 w-5 text-gray-400 group-hover:text-blue-600 transition-colors" />
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                  {store.name}
                </h3>
                
                <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                  {store.description}
                </p>
                
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                    {store.category}
                  </span>
                  <div className="flex items-center text-yellow-500">
                    <Star className="h-4 w-4 fill-current" />
                    <Star className="h-4 w-4 fill-current" />
                    <Star className="h-4 w-4 fill-current" />
                    <Star className="h-4 w-4 fill-current" />
                    <Star className="h-4 w-4 fill-current" />
                  </div>
                </div>
              </div>
              
              <div className="px-6 py-4 bg-gray-50 border-t border-gray-100">
                <div className="flex items-center text-sm text-gray-600">
                  <Globe className="h-4 w-4 mr-2" />
                  <span>Visit Platform</span>
                  <ExternalLink className="h-3 w-3 ml-2 group-hover:text-blue-600 transition-colors" />
                </div>
              </div>
            </a>
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="bg-white rounded-2xl shadow-lg p-8 max-w-4xl mx-auto">
            <div className="flex items-center justify-center mb-4">
              <ShoppingBag className="h-8 w-8 text-blue-600 mr-3" />
              <h3 className="text-2xl font-bold text-gray-900">Need Help Sourcing?</h3>
            </div>
            <p className="text-gray-600 mb-6 text-lg">
              Our team can help you navigate these platforms, find the best suppliers, and handle the entire procurement process for you.
            </p>
            <a 
              href="https://wa.me/2348144374266?text=Hi! I need help with sourcing from Chinese e-commerce platforms."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-green-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-green-700 transition-colors"
            >
              Get Sourcing Help
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EcommerceStores;
