import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const Navigation = ({ variant = 'default', onNavigate }) => {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  // Course categories dropdown items
  const coursesDropdown = [
    {
      title: 'Frontend Development',
      icon: '💻',
      items: [
        { name: 'React Masterclass', path: '/courses/react' },
        { name: 'Vue.js Fundamentals', path: '/courses/vue' },
        { name: 'Advanced JavaScript', path: '/courses/javascript' },
        { name: 'CSS & Animations', path: '/courses/css' },
      ],
    },
    {
      title: 'Backend Development',
      icon: '⚙️',
      items: [
        { name: 'Node.js & Express', path: '/courses/nodejs' },
        { name: 'Python & Django', path: '/courses/python' },
        { name: 'Database Design', path: '/courses/database' },
        { name: 'API Development', path: '/courses/api' },
      ],
    },
    {
      title: 'Mobile Development',
      icon: '📱',
      items: [
        { name: 'React Native', path: '/courses/react-native' },
        { name: 'Flutter Development', path: '/courses/flutter' },
        { name: 'iOS with Swift', path: '/courses/ios' },
        { name: 'Android with Kotlin', path: '/courses/android' },
      ],
    },
  ];

  const mainNavItems = [
    { 
      path: '/', 
      label: 'Home',
      icon: '🏠'
    },
    { 
      path: '/courses', 
      label: 'Courses',
      icon: '📚',
      hasDropdown: true,
      dropdownContent: coursesDropdown
    },
    { 
      path: '/learning-paths', 
      label: 'Learning Paths',
      icon: '🎯'
    },
    { 
      path: '/about', 
      label: 'About',
      icon: '👥'
    },
    { 
      path: '/contact', 
      label: 'Contact',
      icon: '📞'
    },
  ];

  const utilityNavItems = [
    { path: '/blog', label: 'Blog', icon: '📝' },
    { path: '/pricing', label: 'Pricing', icon: '💰' },
    { path: '/community', label: 'Community', icon: '👨‍👩‍👧‍👦' },
  ];

  // Handle scroll effect for some variants
  useEffect(() => {
    if (variant === 'sticky') {
      const handleScroll = () => {
        setIsScrolled(window.scrollY > 100);
      };
      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
    }
  }, [variant]);

  const handleNavigation = (path, hasDropdown = false) => {
    if (!hasDropdown && onNavigate) {
      onNavigate();
    }
    if (!hasDropdown) {
      navigate(path);
    }
  };

  const handleDropdownToggle = (itemLabel) => {
    setActiveDropdown(activeDropdown === itemLabel ? null : itemLabel);
  };

  const dropdownVariants = {
    hidden: {
      opacity: 0,
      y: -10,
      scale: 0.95,
      transition: {
        duration: 0.2,
        ease: "easeOut"
      }
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.3,
        ease: "easeOut",
        staggerChildren: 0.1
      }
    }
  };

  const dropdownItemVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: { opacity: 1, x: 0 }
  };

  const mobileMenuVariants = {
    closed: {
      opacity: 0,
      height: 0,
      transition: {
        duration: 0.3,
        ease: "easeInOut"
      }
    },
    open: {
      opacity: 1,
      height: "auto",
      transition: {
        duration: 0.4,
        ease: "easeOut",
        staggerChildren: 0.1
      }
    }
  };

  const navItemVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.5,
        ease: "easeOut"
      }
    })
  };

  // Render different navigation variants
  const renderDesktopNavigation = () => (
    <div className="hidden lg:flex items-center space-x-1">
      {mainNavItems.map((item, index) => (
        <motion.div
          key={item.path}
          custom={index}
          variants={navItemVariants}
          initial="hidden"
          animate="visible"
          className="relative"
          onMouseEnter={() => item.hasDropdown && setActiveDropdown(item.label)}
          onMouseLeave={() => item.hasDropdown && setActiveDropdown(null)}
        >
          <Link
            to={item.path}
            onClick={() => handleNavigation(item.path, item.hasDropdown)}
            className={`group flex items-center space-x-2 px-4 py-2 rounded-xl font-medium transition-all duration-200 ${
              location.pathname === item.path
                ? 'text-blue-600 bg-blue-50/80 shadow-sm'
                : 'text-gray-600 hover:text-blue-600 hover:bg-gray-50/50'
            }`}
          >
            <span className="text-lg">{item.icon}</span>
            <span>{item.label}</span>
            
            {item.hasDropdown && (
              <motion.span
                animate={{ rotate: activeDropdown === item.label ? 180 : 0 }}
                transition={{ duration: 0.2 }}
                className="text-xs"
              >
                ▼
              </motion.span>
            )}
          </Link>

          {/* Dropdown Menu */}
          <AnimatePresence>
            {item.hasDropdown && activeDropdown === item.label && (
              <motion.div
                variants={dropdownVariants}
                initial="hidden"
                animate="visible"
                exit="hidden"
                className="absolute top-full left-0 mt-2 w-96 bg-white/95 backdrop-blur-lg rounded-2xl shadow-xl border border-gray-200/50 z-50 overflow-hidden"
              >
                <div className="p-4">
                  <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
                    Browse Courses
                  </h3>
                  
                  <div className="grid gap-4">
                    {item.dropdownContent.map((category, categoryIndex) => (
                      <motion.div
                        key={category.title}
                        variants={dropdownItemVariants}
                        className="space-y-2"
                      >
                        <div className="flex items-center space-x-2">
                          <span className="text-lg">{category.icon}</span>
                          <h4 className="font-semibold text-gray-900 text-sm">
                            {category.title}
                          </h4>
                        </div>
                        
                        <div className="space-y-1 ml-7">
                          {category.items.map((course) => (
                            <Link
                              key={course.path}
                              to={course.path}
                              onClick={() => {
                                handleNavigation(course.path);
                                setActiveDropdown(null);
                              }}
                              className="block py-1 px-2 text-sm text-gray-600 rounded-lg hover:text-blue-600 hover:bg-blue-50/50 transition-all duration-200"
                            >
                              {course.name}
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {/* View All Link */}
                  <motion.div
                    variants={dropdownItemVariants}
                    className="mt-4 pt-3 border-t border-gray-200/50"
                  >
                    <Link
                      to="/courses"
                      onClick={() => {
                        handleNavigation('/courses');
                        setActiveDropdown(null);
                      }}
                      className="flex items-center justify-center w-full py-2 text-sm font-semibold text-blue-600 hover:text-blue-700 hover:bg-blue-50/50 rounded-lg transition-colors duration-200"
                    >
                      View All Courses →
                    </Link>
                  </motion.div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      ))}
    </div>
  );

  const renderMobileNavigation = ({ isOpen, onItemClick }) => (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          variants={mobileMenuVariants}
          initial="closed"
          animate="open"
          exit="closed"
          className="lg:hidden bg-white/95 backdrop-blur-lg rounded-2xl shadow-xl border border-gray-200/50 mt-2 overflow-hidden"
        >
          <div className="py-4">
            {/* Main Navigation */}
            <div className="space-y-1 px-4">
              {mainNavItems.map((item, index) => (
                <motion.div
                  key={item.path}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  {item.hasDropdown ? (
                    <div className="space-y-1">
                      <button
                        onClick={() => handleDropdownToggle(item.label)}
                        className={`w-full flex items-center justify-between p-3 rounded-xl font-medium transition-all duration-200 ${
                          location.pathname.startsWith(item.path)
                            ? 'text-blue-600 bg-blue-50'
                            : 'text-gray-600 hover:text-blue-600 hover:bg-gray-50'
                        }`}
                      >
                        <div className="flex items-center space-x-3">
                          <span className="text-lg">{item.icon}</span>
                          <span>{item.label}</span>
                        </div>
                        <motion.span
                          animate={{ rotate: activeDropdown === item.label ? 180 : 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          ▼
                        </motion.span>
                      </button>

                      <AnimatePresence>
                        {activeDropdown === item.label && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="ml-6 space-y-1 border-l-2 border-gray-200/50 pl-3"
                          >
                            {item.dropdownContent.map((category) => (
                              <div key={category.title} className="space-y-1">
                                <div className="flex items-center space-x-2 pt-2">
                                  <span className="text-sm">{category.icon}</span>
                                  <h4 className="font-semibold text-gray-900 text-sm">
                                    {category.title}
                                  </h4>
                                </div>
                                {category.items.map((course) => (
                                  <Link
                                    key={course.path}
                                    to={course.path}
                                    onClick={() => {
                                      onItemClick();
                                      setActiveDropdown(null);
                                    }}
                                    className="block py-2 px-3 text-sm text-gray-600 rounded-lg hover:text-blue-600 hover:bg-blue-50/50 transition-all duration-200"
                                  >
                                    {course.name}
                                  </Link>
                                ))}
                              </div>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <Link
                      to={item.path}
                      onClick={onItemClick}
                      className={`flex items-center space-x-3 p-3 rounded-xl font-medium transition-all duration-200 ${
                        location.pathname === item.path
                          ? 'text-blue-600 bg-blue-50'
                          : 'text-gray-600 hover:text-blue-600 hover:bg-gray-50'
                      }`}
                    >
                      <span className="text-lg">{item.icon}</span>
                      <span>{item.label}</span>
                    </Link>
                  )}
                </motion.div>
              ))}
            </div>

            {/* Utility Navigation */}
            <div className="border-t border-gray-200/50 mt-4 pt-4 px-4">
              <div className="grid grid-cols-2 gap-2">
                {utilityNavItems.map((item, index) => (
                  <motion.div
                    key={item.path}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                  >
                    <Link
                      to={item.path}
                      onClick={onItemClick}
                      className="flex items-center space-x-2 p-2 text-sm text-gray-600 rounded-lg hover:text-blue-600 hover:bg-gray-50/50 transition-all duration-200"
                    >
                      <span>{item.icon}</span>
                      <span>{item.label}</span>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  // Render based on variant
  switch (variant) {
    case 'desktop':
      return renderDesktopNavigation();
    case 'mobile':
      return renderMobileNavigation({ isOpen: true, onItemClick: () => {} });
    default:
      return (
        <div className="relative">
          {renderDesktopNavigation()}
        </div>
      );
  }
};

// Export with additional utilities
export const useNavigation = () => {
  const navigate = useNavigate();
  
  return {
    navigateTo: (path) => navigate(path),
    goBack: () => navigate(-1),
    goForward: () => navigate(1),
  };
};

export default Navigation;