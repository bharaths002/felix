// src/components/AuthLayout.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import authBackground from '../assets/auth_background.jpg';

const AuthLayout = ({ children }) => {
  const location = useLocation();
  const isSignInPage = location.pathname === '/sign-in';

  const panels = [
    <motion.div
      key="form-panel"
      layout
      className={`flex flex-col w-full md:w-1/2 p-4 sm:p-6 lg:p-8 ${isSignInPage ? 'order-2 md:order-none' : 'order-2 md:order-none'}`}
    >
      {children}
    </motion.div>,
    <motion.div
      key="bg-panel"
      layout
      className={`relative hidden md:flex flex-col items-center justify-center w-full md:w-1/2 bg-cover bg-center bg-no-repeat`}
      style={{ backgroundImage: `url(${authBackground})` }}
    />,
  ];

  return (
    <div className="flex flex-col md:flex-row w-full h-[80vh] bg-white">
      {isSignInPage ? panels.reverse() : panels}
    </div>
  );
};

export default AuthLayout;