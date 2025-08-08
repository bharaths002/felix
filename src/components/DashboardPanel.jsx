// src/components/DashboardPanel.jsx
import React from 'react';
import theme from '../assets/auth_background.jpg';

const DashboardPanel = () => {
  return (
    <div className="w-full h-full flex items-center justify-center p-4">
      <img src={theme} alt="Dashboard Theme" className="w-full h-auto rounded-xl shadow-2xl" />
    </div>
  );
};

export default DashboardPanel;