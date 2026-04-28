import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center">
              <img src="/Logo.png" alt="SendASAP Logo" className="h-32" />
            </Link>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive('/') 
                  ? 'text-blue-700 bg-blue-50' 
                  : 'text-gray-700 hover:text-blue-700 hover:bg-gray-50'
              }`}
            >
              Home
            </Link>
            <Link
              to="/tracking"
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive('/track') 
                  ? 'text-blue-700 bg-blue-50' 
                  : 'text-gray-700 hover:text-blue-700 hover:bg-gray-50'
              }`}
            >
              Track Shipment
            </Link>
            <Link
              to="/rmb-conversion"
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive('/rmb-conversion') 
                  ? 'text-blue-700 bg-blue-50' 
                  : 'text-gray-700 hover:text-blue-700 hover:bg-gray-50'
              }`}
            >
              RMB Conversion
            </Link>
            <Link
              to="/rates"
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive('/rates') 
                  ? 'text-blue-700 bg-blue-50' 
                  : 'text-gray-700 hover:text-blue-700 hover:bg-gray-50'
              }`}
            >
              Rates
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-blue-700 hover:bg-gray-50 transition-colors"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t border-gray-100">
            <Link
              to="/"
              className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${
                isActive('/') 
                  ? 'text-blue-700 bg-blue-50' 
                  : 'text-gray-700 hover:text-blue-700 hover:bg-gray-50'
              }`}
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/tracking"
              className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${
                isActive('/track') 
                  ? 'text-blue-700 bg-blue-50' 
                  : 'text-gray-700 hover:text-blue-700 hover:bg-gray-50'
              }`}
              onClick={() => setIsOpen(false)}
            >
              Track Shipment
            </Link>
            <Link
              to="/rmb-conversion"
              className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${
                isActive('/rmb-conversion') 
                  ? 'text-blue-700 bg-blue-50' 
                  : 'text-gray-700 hover:text-blue-700 hover:bg-gray-50'
              }`}
              onClick={() => setIsOpen(false)}
            >
              RMB Conversion
            </Link>
            <Link
              to="/rates"
              className={`block px-3 py-2 rounded-md text-base font-medium transition-colors ${
                isActive('/rates') 
                  ? 'text-blue-700 bg-blue-50' 
                  : 'text-gray-700 hover:text-blue-700 hover:bg-gray-50'
              }`}
              onClick={() => setIsOpen(false)}
            >
              Rates
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;