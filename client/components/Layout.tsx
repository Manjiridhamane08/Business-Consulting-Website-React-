import { useState } from "react";
import { ArrowRight, Menu, X, Phone, Mail, MapPin, Facebook, Linkedin, Twitter } from "lucide-react";
import { Button } from "@/components/ui/button";
import Logo from "@/components/Logo";

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Top Bar */}
      <div className="bg-gray-900 text-white py-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center text-sm">
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="hidden md:flex items-center space-x-2">
                <Mail className="h-4 w-4" />
                <span>hello@businesspro.com</span>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <span className="hidden md:inline">Follow us:</span>
              <div className="flex space-x-2">
                <a href="#" className="hover:text-brand-400 transition-colors">
                  <Facebook className="h-4 w-4" />
                </a>
                <a href="#" className="hover:text-brand-400 transition-colors">
                  <Linkedin className="h-4 w-4" />
                </a>
                <a href="#" className="hover:text-brand-400 transition-colors">
                  <Twitter className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="bg-white shadow-lg sticky top-0 z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center">
              <a href="/" className="flex-shrink-0">
                <Logo size="md" />
              </a>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                <a href="/" className="text-gray-700 hover:text-brand-600 px-3 py-2 text-sm font-medium transition-colors relative group">
                  Home
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-600 transition-all group-hover:w-full"></span>
                </a>
                <a href="/about" className="text-gray-700 hover:text-brand-600 px-3 py-2 text-sm font-medium transition-colors relative group">
                  About
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-600 transition-all group-hover:w-full"></span>
                </a>
                <a href="/services" className="text-gray-700 hover:text-brand-600 px-3 py-2 text-sm font-medium transition-colors relative group">
                  Services
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-600 transition-all group-hover:w-full"></span>
                </a>
                <a href="/contact" className="text-gray-700 hover:text-brand-600 px-3 py-2 text-sm font-medium transition-colors relative group">
                  Contact
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-600 transition-all group-hover:w-full"></span>
                </a>
              </div>
            </div>
            
            <div className="hidden md:block">
              <Button 
                className="bg-gradient-to-r from-brand-600 to-brand-700 hover:from-brand-700 hover:to-brand-800 text-white shadow-lg hover:shadow-xl transition-all"
                onClick={() => window.location.href = "/get-started"}
              >
                Get Started
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={toggleMenu}
                className="text-gray-700 hover:text-brand-600 focus:outline-none focus:text-brand-600 transition-colors"
              >
                {isMenuOpen ? (
                  <X className="h-6 w-6" />
                ) : (
                  <Menu className="h-6 w-6" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 shadow-lg">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <a href="/" className="text-gray-700 hover:text-brand-600 hover:bg-brand-50 block px-3 py-2 text-base font-medium rounded-lg transition-colors">Home</a>
              <a href="/about" className="text-gray-700 hover:text-brand-600 hover:bg-brand-50 block px-3 py-2 text-base font-medium rounded-lg transition-colors">About</a>
              <a href="/services" className="text-gray-700 hover:text-brand-600 hover:bg-brand-50 block px-3 py-2 text-base font-medium rounded-lg transition-colors">Services</a>
              <a href="/contact" className="text-gray-700 hover:text-brand-600 hover:bg-brand-50 block px-3 py-2 text-base font-medium rounded-lg transition-colors">Contact</a>
              <div className="px-3 py-2">
                <Button 
                  className="w-full bg-gradient-to-r from-brand-600 to-brand-700 hover:from-brand-700 hover:to-brand-800 text-white"
                  onClick={() => window.location.href = "/get-started"}
                >
                  Get Started
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main>{children}</main>

      {/* Enhanced Footer */}
      <footer className="bg-gray-900 text-white">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {/* Company Info */}
              <div className="col-span-1 md:col-span-2">
                <Logo size="lg" className="mb-6" />
                <p className="text-gray-400 mb-6 max-w-md">
                  Transforming businesses through expert consulting and strategic guidance. 
                  We help companies achieve breakthrough growth and sustainable success.
                </p>
                <div className="flex space-x-4">
                  <a href="#" className="w-10 h-10 bg-brand-600 rounded-full flex items-center justify-center hover:bg-brand-700 transition-colors">
                    <Facebook className="h-5 w-5" />
                  </a>
                  <a href="#" className="w-10 h-10 bg-brand-600 rounded-full flex items-center justify-center hover:bg-brand-700 transition-colors">
                    <Linkedin className="h-5 w-5" />
                  </a>
                  <a href="#" className="w-10 h-10 bg-brand-600 rounded-full flex items-center justify-center hover:bg-brand-700 transition-colors">
                    <Twitter className="h-5 w-5" />
                  </a>
                </div>
              </div>
              
              {/* Services */}
              <div>
                <h4 className="font-semibold mb-6 text-lg">Services</h4>
                <ul className="space-y-3 text-gray-400">
                  <li><a href="/services" className="hover:text-white transition-colors hover:text-brand-400">Strategic Consulting</a></li>
                  <li><a href="/services" className="hover:text-white transition-colors hover:text-brand-400">Team Development</a></li>
                  <li><a href="/services" className="hover:text-white transition-colors hover:text-brand-400">Digital Transformation</a></li>
                  <li><a href="/services" className="hover:text-white transition-colors hover:text-brand-400">Growth Acceleration</a></li>
                  <li><a href="/services" className="hover:text-white transition-colors hover:text-brand-400">Risk Management</a></li>
                  <li><a href="/services" className="hover:text-white transition-colors hover:text-brand-400">Operational Excellence</a></li>
                </ul>
              </div>
              
              {/* Contact Info */}
              <div>
                <h4 className="font-semibold mb-6 text-lg">Contact Info</h4>
                <div className="space-y-4 text-gray-400">
                  <div className="flex items-start space-x-3">
                    <Phone className="h-5 w-5 text-brand-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <p>+1 (555) 123-4567</p>
                      <p className="text-sm">Mon-Fri 9AM-6PM</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Mail className="h-5 w-5 text-brand-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <p>hello@businesspro.com</p>
                      <p className="text-sm">24/7 support</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <MapPin className="h-5 w-5 text-brand-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <p>123 Business Street</p>
                      <p>Suite 456, City, ST 12345</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-gray-800 py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="md:flex md:items-center md:justify-between">
              <div className="text-center md:text-left">
                <p className="text-gray-400">
                  &copy; 2024 BusinessPro. All rights reserved.
                </p>
              </div>
              <div className="mt-4 md:mt-0">
                <div className="flex justify-center md:justify-end space-x-6 text-sm text-gray-400">
                  <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                  <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                  <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
