// src/components/Input.jsx
import React, { forwardRef } from 'react';

const Input = forwardRef(({ label, type = 'text', placeholder, inputClassName, ...props }, ref) => {
  return (
    <div className="mb-4">
      <label className="block text-sm font-semibold text-gray-700 mb-1">
        {label}
      </label>
      <input
        ref={ref}
        autoComplete="off" 
        type={type}
        placeholder={placeholder}
        className={`mt-1 block w-full px-4 py-3 rounded-full border-gray-300 shadow-sm focus:border-felix-purple focus:ring focus:ring-felix-purple focus:ring-opacity-50 text-sm placeholder-gray-400 ${inputClassName}`}
        {...props}
      />
    </div>
  );
});

export default Input;