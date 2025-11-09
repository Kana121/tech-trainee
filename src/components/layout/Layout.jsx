import { motion } from 'framer-motion';
import Header from './Header';
import Footer from './Footer';
import WhatsAppFloating from '../../utils/WhatsAppFloating';


const Layout = ({ children }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 flex flex-col">
      <Header />
      <motion.main
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.3 }}
        className="flex-1 pt-16"
      >
        {children}
      </motion.main>
      <Footer />
      <WhatsAppFloating />
    </div>
  );
};

export default Layout;