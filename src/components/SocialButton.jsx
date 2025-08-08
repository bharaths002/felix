// src/components/SocialButton.jsx
import React from 'react';

const SocialButton = ({ icon, children }) => {
  return (
    <button className="flex items-center justify-center w-full px-4 py-3 mt-4 text-sm font-medium text-gray-600 bg-white border border-gray-300 rounded-full shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors">
      {icon && <span className="mr-2">{icon}</span>}
      {children}
    </button>
  );
};

export default SocialButton;