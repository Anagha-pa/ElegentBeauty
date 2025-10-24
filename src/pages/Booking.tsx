import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, User, Phone, Mail, MessageSquare } from 'lucide-react';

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

const Booking: React.FC = () => {
  // Available services
  const services = [
    { id: 'facial', name: 'Facial Treatment' },
    { id: 'hairspa', name: 'Hair Spa' },
    { id: 'bridal', name: 'Bridal Makeup' },
    { id: 'eyebrow', name: 'Eyebrow Styling' },
    { id: 'hairstyling', name: 'Hair Styling' },
    { id: 'manicure', name: 'Manicure & Pedicure' },
    { id: 'massage', name: 'Relaxation Massage' },
    { id: 'waxing', name: 'Waxing Services' }
  ];

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    service: '',
    stylist: '',
    notes: ''
  });
  
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Handle form input changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real application, you would send this data to a server
    console.log('Booking submitted:', formData);
    setFormSubmitted(true);
    
    // Reset form after submission
    setTimeout(() => {
      setFormData({
        name: '',
        email: '',
        phone: '',
        date: '',
        time: '',
        service: '',
        stylist: '',
        notes: ''
      });
      setFormSubmitted(false);
    }, 3000);
  };

  // Get tomorrow's date as the minimum date for booking
  const getTomorrowDate = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  };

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
            <h1 className="text-4xl md:text-5xl font-serif font-bold mb-6">Book Your Appointment</h1>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Schedule your beauty session with our expert stylists and enjoy a luxurious experience.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Booking Form Section */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeIn}
              className="bg-white p-8 rounded-lg shadow-md"
            >
              {formSubmitted ? (
                <div className="bg-green-100 text-green-700 p-6 rounded-md text-center">
                  <h3 className="text-2xl font-serif font-bold mb-3">Thank You!</h3>
                  <p className="text-lg mb-4">Your appointment request has been received.</p>
                  <p>We'll confirm your booking via email or phone shortly.</p>
                </div>
              ) : (
                <>
                  <h2 className="text-2xl font-serif font-bold mb-6 text-center">Schedule Your Visit</h2>
                  
                  <form onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                      <div>
                        <label htmlFor="name" className="flex items-center text-gray-700 mb-2">
                          <User size={16} className="mr-2 text-salon-gold" />
                          Your Name
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-salon-pink"
                          required
                        />
                      </div>
                      
                      <div>
                        <label htmlFor="email" className="flex items-center text-gray-700 mb-2">
                          <Mail size={16} className="mr-2 text-salon-gold" />
                          Email Address
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-salon-pink"
                          required
                        />
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                      <div>
                        <label htmlFor="phone" className="flex items-center text-gray-700 mb-2">
                          <Phone size={16} className="mr-2 text-salon-gold" />
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-salon-pink"
                          required
                        />
                      </div>
                      
                      <div>
                        <label htmlFor="service" className="block text-gray-700 mb-2">Service Type</label>
                        <select
                          id="service"
                          name="service"
                          value={formData.service}
                          onChange={handleChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-salon-pink"
                          required
                        >
                          <option value="">Select a service</option>
                          {services.map(service => (
                            <option key={service.id} value={service.id}>
                              {service.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                      <div>
                        <label htmlFor="date" className="flex items-center text-gray-700 mb-2">
                          <Calendar size={16} className="mr-2 text-salon-gold" />
                          Preferred Date
                        </label>
                        <input
                          type="date"
                          id="date"
                          name="date"
                          value={formData.date}
                          onChange={handleChange}
                          min={getTomorrowDate()}
                          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-salon-pink"
                          required
                        />
                      </div>
                      
                      <div>
                        <label htmlFor="time" className="flex items-center text-gray-700 mb-2">
                          <Clock size={16} className="mr-2 text-salon-gold" />
                          Preferred Time
                        </label>
                        <select
                          id="time"
                          name="time"
                          value={formData.time}
                          onChange={handleChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-salon-pink"
                          required
                        >
                          <option value="">Select a time</option>
                          <option value="09:00">9:00 AM</option>
                          <option value="10:00">10:00 AM</option>
                          <option value="11:00">11:00 AM</option>
                          <option value="12:00">12:00 PM</option>
                          <option value="13:00">1:00 PM</option>
                          <option value="14:00">2:00 PM</option>
                          <option value="15:00">3:00 PM</option>
                          <option value="16:00">4:00 PM</option>
                          <option value="17:00">5:00 PM</option>
                          <option value="18:00">6:00 PM</option>
                          <option value="19:00">7:00 PM</option>
                        </select>
                      </div>
                    </div>
                    
                    <div className="mb-6">
                      <label htmlFor="stylist" className="block text-gray-700 mb-2">Preferred Stylist (Optional)</label>
                      <select
                        id="stylist"
                        name="stylist"
                        value={formData.stylist}
                        onChange={handleChange}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-salon-pink"
                      >
                        <option value="">No preference</option>
                        <option value="sophia">Sophia Reynolds</option>
                        <option value="isabella">Isabella Martinez</option>
                        <option value="emma">Emma Thompson</option>
                        <option value="olivia">Olivia Chen</option>
                      </select>
                    </div>
                    
                    <div className="mb-6">
                      <label htmlFor="notes" className="flex items-center text-gray-700 mb-2">
                        <MessageSquare size={16} className="mr-2 text-salon-gold" />
                        Special Requests or Notes
                      </label>
                      <textarea
                        id="notes"
                        name="notes"
                        value={formData.notes}
                        onChange={handleChange}
                        rows={4}
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-salon-pink"
                      ></textarea>
                    </div>
                    
                    <div className="text-center">
                      <button
                        type="submit"
                        className="btn-primary px-8"
                      >
                        Book Appointment
                      </button>
                    </div>
                  </form>
                </>
              )}
            </motion.div>
            
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6"
            >
              <motion.div
                variants={fadeIn}
                className="bg-white p-6 rounded-lg shadow-md text-center"
              >
                <div className="bg-salon-pink bg-opacity-20 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Calendar className="text-salon-pink" size={24} />
                </div>
                <h3 className="text-lg font-serif font-semibold mb-2">Flexible Scheduling</h3>
                <p className="text-gray-600 text-sm">
                  Choose from a wide range of available time slots that fit your schedule.
                </p>
              </motion.div>
              
              <motion.div
                variants={fadeIn}
                className="bg-white p-6 rounded-lg shadow-md text-center"
              >
                <div className="bg-salon-pink bg-opacity-20 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                  <User className="text-salon-pink" size={24} />
                </div>
                <h3 className="text-lg font-serif font-semibold mb-2">Expert Stylists</h3>
                <p className="text-gray-600 text-sm">
                  Select your preferred stylist or let us match you with the best expert for your needs.
                </p>
              </motion.div>
              
              <motion.div
                variants={fadeIn}
                className="bg-white p-6 rounded-lg shadow-md text-center"
              >
                <div className="bg-salon-pink bg-opacity-20 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MessageSquare className="text-salon-pink" size={24} />
                </div>
                <h3 className="text-lg font-serif font-semibold mb-2">Personalized Service</h3>
                <p className="text-gray-600 text-sm">
                  Share your preferences and special requests to receive a customized beauty experience.
                </p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Booking;