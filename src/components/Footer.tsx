import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Youtube, Phone, Mail, MapPin, Clock } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-50 pt-16 pb-8">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <h2 className="text-2xl font-serif font-bold text-salon-gold mb-4">
              Elegance<span className="text-salon-pink">Beauty</span>
            </h2>
            <p className="text-gray-600 mb-6">
              Luxury beauty treatments and services for the modern woman. Experience elegance and rejuvenation.
            </p>
            <div className="flex space-x-4">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" 
                className="bg-salon-pink bg-opacity-20 p-2 rounded-full text-salon-pink hover:bg-opacity-30 transition-all">
                <Instagram size={20} />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer"
                className="bg-salon-pink bg-opacity-20 p-2 rounded-full text-salon-pink hover:bg-opacity-30 transition-all">
                <Youtube size={20} />
              </a>
              <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer"
                className="bg-salon-pink bg-opacity-20 p-2 rounded-full text-salon-pink hover:bg-opacity-30 transition-all">
                <Phone size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-600 hover:text-salon-gold transition-colors">Home</Link></li>
              <li><Link to="/services" className="text-gray-600 hover:text-salon-gold transition-colors">Services</Link></li>
              <li><Link to="/packages" className="text-gray-600 hover:text-salon-gold transition-colors">Packages</Link></li>
              <li><Link to="/gallery" className="text-gray-600 hover:text-salon-gold transition-colors">Gallery</Link></li>
              <li><Link to="/about" className="text-gray-600 hover:text-salon-gold transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="text-gray-600 hover:text-salon-gold transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-4">Our Services</h3>
            <ul className="space-y-2">
              <li><Link to="/services#facial" className="text-gray-600 hover:text-salon-gold transition-colors">Facial Treatments</Link></li>
              <li><Link to="/services#hair-spa" className="text-gray-600 hover:text-salon-gold transition-colors">Hair Spa</Link></li>
              <li><Link to="/services#bridal" className="text-gray-600 hover:text-salon-gold transition-colors">Bridal Makeup</Link></li>
              <li><Link to="/services#eyebrow" className="text-gray-600 hover:text-salon-gold transition-colors">Eyebrow Styling</Link></li>
              <li><Link to="/services#hair-styling" className="text-gray-600 hover:text-salon-gold transition-colors">Hair Styling</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-serif text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin size={20} className="text-salon-gold mr-2 mt-1 flex-shrink-0" />
                <span className="text-gray-600">123 Beauty Lane, Elegance City, EC 12345</span>
              </li>
              <li className="flex items-center">
                <Phone size={20} className="text-salon-gold mr-2 flex-shrink-0" />
                <span className="text-gray-600">+1 (234) 567-8900</span>
              </li>
              <li className="flex items-center">
                <Mail size={20} className="text-salon-gold mr-2 flex-shrink-0" />
                <span className="text-gray-600">info@elegancebeauty.com</span>
              </li>
              <li className="flex items-start">
                <Clock size={20} className="text-salon-gold mr-2 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-gray-600">Mon-Fri: 9:00 AM - 8:00 PM</p>
                  <p className="text-gray-600">Sat-Sun: 10:00 AM - 6:00 PM</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 mt-12 pt-8 text-center">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} EleganceBeauty Salon. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;