import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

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

const Services: React.FC = () => {
  // Services data with more detailed information
  const services = [
    {
      id: 'facial',
      title: 'Facial Treatments',
      description: 'Our facial treatments are designed to rejuvenate and nourish your skin, leaving it glowing and refreshed.',
      details: [
        'Deep Cleansing Facial - $80',
        'Anti-Aging Facial - $120',
        'Hydrating Facial - $90',
        'Acne Treatment Facial - $95',
        'Brightening Facial - $110'
      ],
      image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80'
    },
    {
      id: 'hair-spa',
      title: 'Hair Spa',
      description: 'Treat your hair to our luxurious spa treatments that nourish from root to tip, restoring shine and vitality.',
      details: [
        'Deep Conditioning Treatment - $70',
        'Scalp Therapy - $85',
        'Hair Repair Treatment - $95',
        'Oil Therapy - $65',
        'Keratin Treatment - $150'
      ],
      image: 'https://images.unsplash.com/photo-1560706999-c1c1bc4707ea?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80'
    },
    {
      id: 'bridal',
      title: 'Bridal Makeup',
      description: 'Look stunning on your special day with our expert bridal makeup services tailored to complement your style and outfit.',
      details: [
        'Bridal Makeup Trial - $100',
        'Wedding Day Makeup - $250',
        'Bridal Party Makeup - $120/person',
        'Engagement Makeup - $150',
        'Reception Makeup - $200'
      ],
      image: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1780&q=80'
    },
    {
      id: 'eyebrow',
      title: 'Eyebrow Styling',
      description: 'Frame your face perfectly with our precision eyebrow threading and styling services.',
      details: [
        'Eyebrow Threading - $25',
        'Eyebrow Tinting - $35',
        'Eyebrow Lamination - $80',
        'Eyebrow Waxing - $30',
        'Brow Makeover Package - $120'
      ],
      image: 'https://images.unsplash.com/photo-1600442715817-4d9c8b6c729d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80'
    },
    {
      id: 'hair-styling',
      title: 'Hair Styling',
      description: 'Transform your look with our creative and trendy hair styling services performed by expert stylists.',
      details: [
        'Haircut & Style - $65',
        'Blowout - $50',
        'Hair Coloring - $120+',
        'Highlights - $150+',
        'Special Occasion Styling - $85'
      ],
      image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1769&q=80'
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
            <h1 className="text-4xl md:text-5xl font-serif font-bold mb-6">Our Services</h1>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Discover our range of premium beauty services designed to enhance your natural beauty and provide a luxurious experience.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services List */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="space-y-24"
          >
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                id={service.id}
                variants={fadeIn}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                <div className={`${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="rounded-lg shadow-lg w-full h-[400px] object-cover"
                  />
                </div>
                
                <div className={`${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <h2 className="text-3xl font-serif font-bold mb-4">{service.title}</h2>
                  <p className="text-gray-600 mb-6">{service.description}</p>
                  
                  <div className="bg-white p-6 rounded-lg shadow-md mb-6">
                    <h3 className="font-serif font-semibold mb-4">Service Options:</h3>
                    <ul className="space-y-2">
                      {service.details.map((detail, i) => (
                        <li key={i} className="flex items-center">
                          <span className="text-salon-gold mr-2">•</span>
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <Link 
                    to="/booking" 
                    className="btn-primary"
                  >
                    Book This Service
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-salon-pink bg-opacity-10 py-16">
        <div className="container-custom text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <h2 className="text-3xl font-serif font-bold mb-4">Can't Decide?</h2>
            <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
              Check out our specially curated packages that combine our most popular services at great value.
            </p>
            <Link 
              to="/packages" 
              className="btn-primary"
            >
              View Our Packages
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Services;