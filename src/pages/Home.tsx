import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Star, ChevronRight } from 'lucide-react';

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

const Home: React.FC = () => {
  // Services data
  const services = [
    {
      id: 'facial',
      title: 'Facial Treatments',
      description: 'Rejuvenate your skin with our premium facial treatments tailored to your skin type.',
      icon: '✨'
    },
    {
      id: 'hair-spa',
      title: 'Hair Spa',
      description: 'Nourish and revitalize your hair with our luxurious hair spa treatments.',
      icon: '💆‍♀️'
    },
    {
      id: 'bridal',
      title: 'Bridal Makeup',
      description: 'Look stunning on your special day with our expert bridal makeup services.',
      icon: '👰'
    },
    {
      id: 'eyebrow',
      title: 'Eyebrow Styling',
      description: 'Perfect your look with our precision eyebrow threading and styling.',
      icon: '👁️'
    },
    {
      id: 'hair-styling',
      title: 'Hair Styling',
      description: 'Transform your look with our creative and trendy hair styling services.',
      icon: '💇‍♀️'
    }
  ];

  // Testimonials data
  const testimonials = [
    {
      id: 1,
      name: 'Sarah Johnson',
      role: 'Regular Client',
      content: 'The facial treatment was absolutely divine! My skin has never felt so refreshed and radiant. The staff was professional and attentive to my needs.',
      rating: 5
    },
    {
      id: 2,
      name: 'Emily Parker',
      role: 'Bridal Client',
      content: 'My bridal makeup was flawless! Everyone complimented how beautiful I looked. The makeup artist understood exactly what I wanted and delivered beyond my expectations.',
      rating: 5
    },
    {
      id: 3,
      name: 'Michelle Lee',
      role: 'New Client',
      content: 'First time visiting and Im already planning my next appointment! The hair spa treatment was so relaxing and my hair feels incredibly soft and healthy.',
      rating: 4
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-screen flex items-center">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1560066984-138dadb4c035?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1674&q=80')] bg-cover bg-center">
          <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        </div>
        
        <div className="container-custom relative z-10 text-white">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-2xl"
          >
            <motion.h1 
              variants={fadeIn}
              className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-4"
            >
              Discover Your True Beauty
            </motion.h1>
            
            <motion.p 
              variants={fadeIn}
              className="text-lg md:text-xl mb-8 text-gray-100"
            >
              Experience luxury beauty treatments in an elegant and relaxing environment. Our expert stylists are dedicated to enhancing your natural beauty.
            </motion.p>
            
            <motion.div variants={fadeIn}>
              <Link 
                to="/booking" 
                className="btn-primary inline-flex items-center"
              >
                Book Appointment
                <ChevronRight size={20} className="ml-2" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section-padding bg-salon-beige bg-opacity-30">
        <div className="container-custom">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeIn}
            className="text-center mb-12"
          >
            <h2 className="section-title">Our Premium Services</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Indulge in our range of luxury beauty services designed to pamper and enhance your natural beauty.
            </p>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {services.map((service) => (
              <motion.div
                key={service.id}
                variants={fadeIn}
                className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="text-4xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-serif font-semibold mb-2">{service.title}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <Link 
                  to={`/services#${service.id}`}
                  className="text-salon-gold font-medium inline-flex items-center hover:underline"
                >
                  Learn More
                  <ChevronRight size={16} className="ml-1" />
                </Link>
              </motion.div>
            ))}
          </motion.div>

          <div className="text-center mt-12">
            <Link to="/services" className="btn-primary">
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeIn}
              className="order-2 lg:order-1"
            >
              <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">Experience Luxury Beauty Care</h2>
              <p className="text-gray-600 mb-4">
                At Elegance Beauty, we believe in enhancing your natural beauty through our premium services and expert care. Our salon provides a serene and luxurious environment where you can relax and rejuvenate.
              </p>
              <p className="text-gray-600 mb-6">
                Our team of skilled professionals is dedicated to providing personalized beauty treatments that cater to your unique needs and preferences. With years of experience and a passion for beauty, we ensure that every client leaves our salon feeling beautiful and confident.
              </p>
              <Link to="/about" className="btn-primary">
                About Us
              </Link>
            </motion.div>
            
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeIn}
              className="order-1 lg:order-2"
            >
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1771&q=80" 
                  alt="Elegant salon interior" 
                  className="rounded-lg shadow-lg w-full h-[400px] object-cover"
                />
                <div className="absolute -bottom-6 -right-6 bg-salon-gold text-white p-4 rounded-lg shadow-lg">
                  <p className="font-serif text-lg">10+ Years of Excellence</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section-padding bg-salon-pink bg-opacity-10">
        <div className="container-custom">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeIn}
            className="text-center mb-12"
          >
            <h2 className="section-title">What Our Clients Say</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Discover why our clients love our services and keep coming back for more.
            </p>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {testimonials.map((testimonial) => (
              <motion.div
                key={testimonial.id}
                variants={fadeIn}
                className="bg-white p-6 rounded-lg shadow-md"
              >
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      size={18} 
                      className={i < testimonial.rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"} 
                    />
                  ))}
                </div>
                <p className="text-gray-600 italic mb-4">"{testimonial.content}"</p>
                <div>
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <div className="text-center mt-12">
            <Link to="/testimonials" className="text-salon-gold font-medium inline-flex items-center hover:underline">
              Read More Reviews
              <ChevronRight size={16} className="ml-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-salon-gold text-white">
        <div className="container-custom text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeIn}
          >
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">Ready to Experience Luxury?</h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Book your appointment today and treat yourself to our premium beauty services.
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

export default Home;