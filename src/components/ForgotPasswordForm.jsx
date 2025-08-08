// src/components/ForgotPasswordForm.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import Input from './Input';
import LightningLogo from '../assets/bolt.png';

const ForgotPasswordForm = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  
  const onSubmit = (data) => {
    console.log(data);
    alert('Password reset link sent to your email!');
  };

  return (
    // This outer container centers everything
    <div className="flex items-center justify-center min-h-screen">
      
      {/* This is the container for all your form content. 
          Removed: bg-white, shadow-lg, and rounded-lg to make it blend with the page.
          Added: w-full to ensure it takes up the full width within the centering container.
          Increased max-w to handle a larger screen.
      */}
      <div className="flex flex-col p-10 max-w-xl w-full">
        
        {/* Top logo and name aligned to the left */}
        <div className="flex items-center mb-10">
          <img src={LightningLogo} alt="Felix Logo" className="w-8 h-8" />
          <span className="font-semibold text-lg ml-2 text-gray-800">Felix</span>
        </div>
        
        {/* Form header text */}
        <div className="text-left">
          <h2 className="text-2xl font-bold text-gray-800">Forgot Password?</h2>
          <p className="mt-2 text-sm text-gray-500">
            Enter your email and we'll send you a link to reset your password.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 w-full">
          <Input 
            label="Email*" 
            placeholder="mail@website.com"
            type="email"
            {...register("email", { 
              required: "Email is required", 
              pattern: {
                value: /^\S+@\S+$/i,
                message: "Email must be a valid address"
              }
            })}
          />
          {errors.email && <p className="text-red-500 text-xs mt-1 text-left">{errors.email.message}</p>}
          
          <button 
            type="submit" 
            className="w-full mt-6 px-4 py-3 text-sm font-semibold text-white bg-felix-purple rounded-full shadow-md hover:bg-felix-purple/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-felix-purple transition-colors"
          >
            Send Reset Link
          </button>
        </form>

        <div className="mt-8 text-sm text-gray-500 text-center">
          <Link to="/sign-in" className="text-felix-purple font-semibold hover:underline">Back to Sign In</Link>
        </div>

        <div className="mt-4 text-xs text-gray-400 text-center">
          &copy;2020 Felix All rights reserved.
        </div>
        
      </div>
    </div>
  );
};

export default ForgotPasswordForm;