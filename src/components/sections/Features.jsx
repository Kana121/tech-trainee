import { motion } from 'framer-motion';

const Features = () => {
  const features = [
    {
      icon: '🚀',
      title: 'Project-Based Learning',
      description: 'Learn by building real-world projects that showcase your skills to employers.'
    },
    {
      icon: '👨‍🏫',
      title: 'Expert Mentors',
      description: 'Learn from industry professionals with years of real-world experience.'
    },
    {
      icon: '💼',
      title: 'Career Support',
      description: 'Get help with job placement, resume building, and interview preparation.'
    },
    {
      icon: '🔄',
      title: 'Lifetime Access',
      description: 'Access course materials and updates forever with one-time payment.'
    },
    {
      icon: '👥',
      title: 'Community',
      description: 'Join a vibrant community of learners and professionals for networking.'
    },
    {
      icon: '📱',
      title: 'Flexible Learning',
      description: 'Learn at your own pace with mobile-friendly, on-demand content.'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Why Choose Tech Trainee?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We provide everything you need to succeed in your tech career journey
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="p-6 bg-gray-50 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 group"
            >
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;