// src/components/Content.jsx
import React, { useState } from 'react';
import { IoIosHelpCircleOutline, IoIosMail } from 'react-icons/io';
import { motion } from 'framer-motion';

const Content = () => {
  const [showEmail, setShowEmail] = useState(false);
  
  const handleHelpClick = () => {
    setShowEmail(true);
    setTimeout(() => setShowEmail(false), 5000);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="relative w-full max-w-md p-6 rounded-2xl mt-20"
    >
      {/* Decorative elements */}
      <div className="absolute top-3 right-3 w-3 h-3 rounded-full bg-indigo-500/30 animate-pulse"></div>
      <div className="absolute bottom-3 left-3 w-2 h-2 rounded-full bg-purple-500/30 animate-pulse"></div>
      
      <div className="relative z-10">
        <h3 className="text-xl font-bold text-white mb-3">
          Need help with your project?
        </h3>
        
        <div className="mb-4">
          <p className="text-gray-300 text-sm leading-relaxed">
            We're here to answer your questions and help you succeed. 
            Whether you're starting a new project or improving an existing one.
          </p>
        </div>
        
        {/* Help button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleHelpClick}
          className="w-full py-2.5 px-4 bg-indigo-600/20 border border-indigo-500/40 rounded-lg text-white flex items-center justify-center gap-2 group transition-all hover:bg-indigo-600/30"
        >
          <IoIosHelpCircleOutline className="text-indigo-300 text-lg" />
          <span className="font-medium">Ask a Question</span>
        </motion.button>
        
        {/* Email prompt */}
        {showEmail && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-4 p-3 bg-gray-800/50 border border-indigo-500/30 rounded-lg flex items-center gap-3"
          >
            <div className="bg-indigo-500/10 p-2 rounded-lg">
              <IoIosMail className="text-indigo-300 text-lg" />
            </div>
            <div>
              <p className="text-white text-sm font-medium">Email us at:</p>
              <a 
                href="mailto:support@example.com" 
                className="text-indigo-300 hover:text-indigo-200 transition-colors text-sm"
              >
                support@example.com
              </a>
            </div>
          </motion.div>
        )}
      </div>
      
      {/* Floating bubbles */}
      <div className="absolute -top-2 -left-2 w-4 h-4 rounded-full bg-indigo-500/30 animate-float-1"></div>
      <div className="absolute -bottom-2 -right-2 w-3 h-3 rounded-full bg-purple-500/30 animate-float-2"></div>
    </motion.div>
  );
};

export default Content;