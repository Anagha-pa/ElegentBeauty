import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';

// Animation variants
const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6 }
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const Packages: React.FC = () => {
  // Packages data
  const packages = [
    {
      id: 'essential',
      title: 'Essential Beauty',
      price: 149,
      description: 'Perfect for a quick refresh and basic beauty needs.',
      features: [
        'Express Facial Treatment',
        'Eyebrow Threading',
        'Basic Makeup Application',
        'Hair Styling (Blowout)',
        '15% Off Next Booking'
      ],
      popular: false,
      color: 'bg-salon-beige'
    },
    {
      id: 'premium',
      title: 'Premium Glow',
      price: 249,
      description: 'Our most popular package for complete beauty transformation.',
      features: [
        'Deep Cleansing Facial',
        'Hair Spa Treatment',
        'Full Makeup Application',
        'Eyebrow Styling & Tinting',
        'Manicure & Pedicure',
        'Complimentary Product Sample Kit',
        '20% Off Next Booking'
      ],
      popular: true,
      color: 'bg-salon-gold'
    },
    {
      id: 'luxury',
      title: 'Luxury Retreat',
      price: 399,
      description: 'The ultimate luxury beauty experience for special occasions.',
      features: [
        'Anti-Aging Facial Treatment',
        'Premium Hair Spa & Styling',
        'Professional Makeup Application',
        'Eyebrow Lamination',
        'Gel Manicure & Pedicure',
        'Complimentary Full-Size Product',
        'Champagne & Refreshments',
        '25% Off Next Booking'
      ],
      popular: false,
      color: 'bg-salon-pink'
    }
  ];

  // Bridal packages
  const bridalPackages = [
    {
      id: 'bridal-basic',
      title: 'Bridal Essentials',
      price: 499,
      description: 'Essential bridal beauty services for your special day.',
      features: [
        'Bridal Makeup Trial',
        'Wedding Day Makeup',
        'Hair Styling',
        'Touch-up Kit',
        'Complimentary Lipstick'
      ]
    },
    {
      id: 'bridal-premium',
      title: 'Bridal Premium',
      price: 799,
      description: 'Complete bridal beauty package for a flawless look.',
      features: [
        'Bridal Makeup Trial',
        'Wedding Day Makeup',
        'Hair Styling with Trial',
        'Pre-Wedding Facial',
        'Eyebrow & Lash Treatment',
        'Manicure & Pedicure',
        'Touch-up Kit',
        'Complimentary Beauty Products'
      ]
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-salon-beige bg-opacity-30 py-16 md:py-24">
        <div className="container-custom">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeIn}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-serif font-bold mb-6">Beauty Packages</h1>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Discover our carefully curated beauty packages designed to provide the ultimate pampering experience at great value.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Regular Packages */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.h2 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="section-title"
          >
            Signature Packages
          </motion.h2>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12"
          >
            {packages.map((pkg) => (
              <motion.div
                key={pkg.id}
                variants={fadeIn}
                className={`rounded-lg overflow-hidden shadow-lg transition-transform hover:transform hover:scale-105 ${
                  pkg.popular ? 'ring-2 ring-salon-gold relative' : ''
                }`}
              >
                {pkg.popular && (
                  <div className="absolute top-0 right-0 bg-salon-gold text-white px-4 py-1 text-sm font-medium">
                    Most Popular
                  </div>
                )}
                <div className={`${pkg.color} ${pkg.popular ? 'text-white' : 'text-gray-800'} p-6 text-center`}>
                  <h3 className="text-2xl font-serif font-bold mb-2">{pkg.title}</h3>
                  <div className="flex justify-center items-baseline my-4">
                    <span className="text-4xl font-bold">${pkg.price}</span>
                  </div>
                  <p className={`${pkg.popular ? 'text-white' : 'text-gray-600'} mb-6`}>{pkg.description}</p>
                </div>
                <div className="p-6 bg-white">
                  <ul className="space-y-3 mb-6">
                    {pkg.features.map((feature, index) => (
                      <li key={index} className="flex items-start">
                        <Check size={18} className="text-salon-gold mr-2 mt-1 flex-shrink-0" />
                        <span className="text-gray-600">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="text-center mt-8">
                    <Link 
                      to="/booking" 
                      className={`${
                        pkg.popular 
                          ? 'bg-salon-gold text-white' 
                          : 'bg-white text-salon-gold border border-salon-gold'
                      } px-6 py-2 rounded-md font-medium transition-all hover:opacity-90 inline-block w-full`}
                    >
                      Book Now
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Bridal Packages */}
      <section className="section-padding bg-salon-pink bg-opacity-10">
        <div className="container-custom">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="text-center mb-12"
          >
            <h2 className="section-title">Bridal Packages</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Special packages designed to make you look stunning on your wedding day.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto"
          >
            {bridalPackages.map((pkg) => (
              <motion.div
                key={pkg.id}
                variants={fadeIn}
                className="bg-white rounded-lg overflow-hidden shadow-lg"
              >
                <div className="bg-salon-gold text-white p-6 text-center">
                  <h3 className="text-2xl font-serif font-bold mb-2">{pkg.title}</h3>
                  <div className="flex justify-center items-baseline my-4">
                    <span className="text-4xl font-bold">${pkg.price}</span>
                  </div>
                  <p className="text-white mb-6">{pkg.description}</p>
                </div>
                <div className="p-6">
                  <ul className="space-y-3 mb-6">
                    {pkg.features.map((feature, index) => (
                      <li key={index} className="flex items-start">
                        <Check size={18} className="text-salon-gold mr-2 mt-1 flex-shrink-0" />
                        <span className="text-gray-600">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="text-center mt-8">
                    <Link 
                      to="/booking" 
                      className="btn-primary w-full inline-block"
                    >
                      Book Consultation
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Custom Package */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="bg-white rounded-lg shadow-lg p-8 md:p-12 text-center max-w-4xl mx-auto"
          >
            <h2 className="text-3xl font-serif font-bold mb-4">Create Your Custom Package</h2>
            <p className="text-gray-600 mb-8">
              Can't find what you're looking for? We offer personalized packages tailored to your specific beauty needs.
            </p>
            <Link 
              to="/contact" 
              className="btn-primary"
            >
              Contact Us for Custom Package
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Packages;