import React from 'react';
import { motion } from 'framer-motion';

const What = () => {
  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-tr from-black via-gray-900 to-black relative overflow-hidden">
      {/* Glowing Gradient Circle */}
      <div className="absolute w-[300px] h-[300px] bg-purple-700 blur-[120px] opacity-30 rounded-full animate-ping"></div>

      {/* Advanced Gradient ? Symbol */}
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{
          type: 'spring',
          stiffness: 120,
          damping: 14,
          duration: 1
        }}
        whileHover={{
          scale: 1.12,
          transition: { duration: 0.4 }
        }}
        className="text-[8rem] sm:text-[12rem] font-extrabold text-transparent bg-gradient-to-br from-pink-500 via-violet-500 to-cyan-400 bg-clip-text drop-shadow-[0_0_40px_rgba(255,255,255,0.3)] select-none cursor-default"
      >
        ?
      </motion.div>
    </div>
  );
};

export default What;

