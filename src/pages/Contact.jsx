import { motion } from 'framer-motion';
import ContactForm from '../components/sections/ContactForm';

const Contact = () => {
  return (
    <div className="min-h-screen pt-20">
      <div className="container mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-8">
            Contact <span className="text-gradient">Us</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Get in touch with our team. We're here to help you start your tech journey.
          </p>
        </motion.div>
        
        <ContactForm />
      </div>
    </div>
  );
};

export default Contact;