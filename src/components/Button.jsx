import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Button = ({
  children,
  type = 'button',
  onClick,
  disabled = false,
  isLoading = false,
  className = '',
  fullWidth = false,
}) => {
  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled || isLoading}
      whileHover={{ scale: (disabled || isLoading) ? 1 : 1.02 }}
      whileTap={{ scale: (disabled || isLoading) ? 1 : 0.98 }}
      className={`
        relative flex items-center justify-center
        px-6 py-3.5 font-bold text-white
        bg-gradient-to-r from-primary-600 via-primary-500 to-purple-600
        rounded-xl shadow-[0_0_20px_rgba(139,92,246,0.3)] transition-all duration-300
        hover:shadow-[0_0_25px_rgba(139,92,246,0.5)]
        focus:outline-none focus:ring-2 focus:ring-purple-400 focus:ring-offset-2 focus:ring-offset-background
        disabled:opacity-60 disabled:cursor-not-allowed disabled:shadow-none
        overflow-hidden group
        ${fullWidth ? 'w-full' : ''}
        ${className}
      `}
    >
      {/* Glossy overlay effect */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

      <AnimatePresence mode="wait">
        {isLoading ? (
          <motion.div
            key="loading"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute left-1/2 -translate-x-1/2 flex items-center gap-2"
          >
            <div className="flex space-x-1">
              <motion.div
                animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 1, repeat: Infinity, delay: 0 }}
                className="w-2 h-2 bg-white rounded-full"
              />
              <motion.div
                animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 1, repeat: Infinity, delay: 0.2 }}
                className="w-2 h-2 bg-white rounded-full"
              />
              <motion.div
                animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 1, repeat: Infinity, delay: 0.4 }}
                className="w-2 h-2 bg-white rounded-full"
              />
            </div>
          </motion.div>
        ) : (
          <motion.span
            key="content"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="relative z-10"
          >
            {children}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
};

export default Button;
