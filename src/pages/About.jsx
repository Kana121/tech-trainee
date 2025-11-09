import { motion } from 'framer-motion';

const About = () => {
  return (
    <div className="min-h-screen pt-20">
      <div className="container mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-4xl mx-auto"
        >
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-8">
            About <span className="text-gradient">Tech Trainee</span>
          </h1>
          <p className="text-xl text-gray-600 mb-12 leading-relaxed">
            We're on a mission to make quality tech education accessible to everyone. 
            Our comprehensive training programs are designed to help you master in-demand 
            skills and launch your tech career.
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default About;