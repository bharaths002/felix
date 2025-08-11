// src/components/AuthLayout.jsx
import React from 'react';
import { motion } from 'framer-motion';

const AuthLayout = ({ children }) => {
  const pageVariants = {
    initial: {
      opacity: 0,
      x: "-100vw"
    },
    in: {
      opacity: 1,
      x: 0
    },
    out: {
      opacity: 0,
      x: "100vw"
    }
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-50 text-gray-800">
      
      {/* Theme image section */}
      {/* 'w-full' ensures it always takes up the full width of its container */}
      <div className="flex justify-center items-center w-full md:w-1/2 p-4 md:p-8">
        <img
          src="/src/assets/auth_background.jpg"
          alt="Authentication Background"
          className="w-full h-auto object-cover"
        />
      </div>

      {/* Form section */}
      {/* 'w-full' ensures it always takes up the full width on mobile */}
      {/* 'h-full' ensures it always takes up the full height of its container */}
      <div className="flex justify-center items-center w-full h-full md:w-1/2 p-6 md:p-12">
        <motion.div
          className="w-full max-w-md"
          variants={pageVariants}
          initial="initial"
          animate="in"
          exit="out"
          transition={{ type: "tween", duration: 0.5 }}
        >
          {children}
        </motion.div>
      </div>
    </div>
  );
};

export default AuthLayout;