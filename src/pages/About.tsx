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

const About: React.FC = () => {
  // Team members data
  const team = [
    {
      id: 1,
      name: 'Sophia Reynolds',
      role: 'Founder & Master Stylist',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1974&q=80',
      bio: 'With over 15 years of experience in the beauty industry, Sophia founded Elegance Beauty with a vision to provide luxury beauty services in a welcoming environment.'
    },
    {
      id: 2,
      name: 'Isabella Martinez',
      role: 'Senior Makeup Artist',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1961&q=80',
      bio: 'Isabella specializes in bridal makeup and has worked with numerous celebrities. Her work has been featured in several fashion magazines.'
    },
    {
      id: 3,
      name: 'Emma Thompson',
      role: 'Hair Specialist',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80',
      bio: 'Emma is known for her creative hair styling techniques and color transformations. She has trained in Paris and New York.'
    },
    {
      id: 4,
      name: 'Olivia Chen',
      role: 'Skincare Expert',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1976&q=80',
      bio: 'Olivia is certified in advanced facial treatments and has extensive knowledge of skincare products and techniques for all skin types.'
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
            <h1 className="text-4xl md:text-5xl font-serif font-bold mb-6">About Us</h1>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Discover the story behind Elegance Beauty and our commitment to excellence in beauty services.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
            >
              <img 
                src="https://images.unsplash.com/photo-1560066984-138dadb4c035?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1674&q=80" 
                alt="Elegance Beauty Salon" 
                className="rounded-lg shadow-lg w-full h-[500px] object-cover"
              />
            </motion.div>
            
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
            >
              <motion.h2 
                variants={fadeIn}
                className="text-3xl font-serif font-bold mb-6"
              >
                Our Story
              </motion.h2>
              
              <motion.p 
                variants={fadeIn}
                className="text-gray-600 mb-4"
              >
                Founded in 2010, Elegance Beauty began with a simple vision: to create a sanctuary where women could experience premium beauty services in a luxurious yet welcoming environment.
              </motion.p>
              
              <motion.p 
                variants={fadeIn}
                className="text-gray-600 mb-4"
              >
                Our founder, Sophia Reynolds, having worked in high-end salons across Europe, wanted to bring that same level of sophistication and expertise to her own establishment, while ensuring that every client feels valued and pampered.
              </motion.p>
              
              <motion.p 
                variants={fadeIn}
                className="text-gray-600 mb-6"
              >
                Over the years, we've grown from a small boutique salon to a renowned beauty destination, but our commitment to personalized care and excellence remains unchanged. We continuously update our techniques and products to offer you the very best in beauty treatments.
              </motion.p>
              
              <motion.div variants={fadeIn}>
                <div className="flex items-center space-x-4">
                  <div className="bg-salon-gold text-white p-3 rounded-full">
                    <span className="font-serif font-bold">10+</span>
                  </div>
                  <p className="text-gray-600">Years of Excellence</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Values Section */}
      <section className="section-padding bg-salon-pink bg-opacity-10">
        <div className="container-custom">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="text-center mb-12"
          >
            <h2 className="section-title">Our Values</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do at Elegance Beauty.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            <motion.div
              variants={fadeIn}
              className="bg-white p-6 rounded-lg shadow-md text-center"
            >
              <div className="bg-salon-beige bg-opacity-30 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">✨</span>
              </div>
              <h3 className="text-xl font-serif font-semibold mb-3">Excellence</h3>
              <p className="text-gray-600">
                We strive for perfection in every service we provide, using premium products and advanced techniques.
              </p>
            </motion.div>

            <motion.div
              variants={fadeIn}
              className="bg-white p-6 rounded-lg shadow-md text-center"
            >
              <div className="bg-salon-beige bg-opacity-30 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">💖</span>
              </div>
              <h3 className="text-xl font-serif font-semibold mb-3">Personalization</h3>
              <p className="text-gray-600">
                We believe in customized beauty solutions that enhance your unique features and address your specific needs.
              </p>
            </motion.div>

            <motion.div
              variants={fadeIn}
              className="bg-white p-6 rounded-lg shadow-md text-center"
            >
              <div className="bg-salon-beige bg-opacity-30 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🌱</span>
              </div>
              <h3 className="text-xl font-serif font-semibold mb-3">Sustainability</h3>
              <p className="text-gray-600">
                We're committed to using eco-friendly products and practices that are kind to both you and the environment.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Meet Our Team Section */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="text-center mb-12"
          >
            <h2 className="section-title">Meet Our Expert Team</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our team of skilled professionals is dedicated to providing you with exceptional beauty services.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {team.map((member) => (
              <motion.div
                key={member.id}
                variants={fadeIn}
                className="bg-white rounded-lg overflow-hidden shadow-md"
              >
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="w-full h-64 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-serif font-semibold mb-1">{member.name}</h3>
                  <p className="text-salon-gold mb-3">{member.role}</p>
                  <p className="text-gray-600 text-sm">{member.bio}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-salon-gold text-white py-16">
        <div className="container-custom text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
          >
            <h2 className="text-3xl font-serif font-bold mb-6">Experience Our Luxury Services</h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Book an appointment today and let our expert team take care of your beauty needs.
            </p>
            <Link 
              to="/booking" 
              className="bg-white text-salon-gold px-8 py-3 rounded-md font-medium hover:bg-opacity-90 transition-all"
            >
              Book Your Appointment
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;