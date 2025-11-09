import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Card = ({ 
  children, 
  className = '', 
  hoverable = true,
  ...props 
}) => {
  return (
    <motion.div
      whileHover={hoverable ? { y: -5 } : {}}
      className={`bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
};

// WhatsApp function for course enquiries
const openWhatsAppCourse = (courseTitle) => {
  const message = `Hello! I'm interested in the "${courseTitle}" course. Can you provide more details?`;
  const phoneNumber = '+919177587609';
  const encodedMessage = encodeURIComponent(message);
  const url = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
  window.open(url, '_blank');
};

export const CourseCard = ({ course }) => {
  return (
    <Card>
      <div className="h-48 bg-gradient-to-br from-blue-500 to-purple-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-300" />
        <div className="absolute bottom-4 left-4">
          <span className="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-sm font-semibold text-gray-900">
            {course.level}
          </span>
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          {course.title}
        </h3>
        <p className="text-gray-600 mb-4 line-clamp-2">
          {course.description}
        </p>

        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-1">
            <span className="text-yellow-400">⭐</span>
            <span className="text-sm font-semibold text-gray-900">
              {course.rating}
            </span>
            <span className="text-sm text-gray-500">
              ({course.students} students)
            </span>
          </div>
          <span className="text-lg font-bold text-gray-900">
            ${course.price}
          </span>
        </div>

        <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
          <span>📅 {course.duration}</span>
          <span>👥 {course.category}</span>
        </div>

        <div className="flex gap-2">
          <Link to={`/courses/${course.id}`} className="flex-1">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-3 bg-gray-100 text-gray-700 font-semibold rounded-lg hover:bg-gray-200 transition-all duration-300"
            >
              View Details
            </motion.button>
          </Link>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => openWhatsAppCourse(course.title)}
            className="flex-1 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-all duration-300"
          >
            Enquire
          </motion.button>
        </div>
      </div>
    </Card>
  );
};

export default Card;