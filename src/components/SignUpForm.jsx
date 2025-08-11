// src/components/SignUpForm.jsx
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import SocialButton from './SocialButton';
import Input from './Input';
import LightningLogo from '../assets/bolt.png';
import GoogleLogo from '../assets/google_logo.png';
import HiddenIcon from '../assets/eye.png';
import EyeIcon from '../assets/eye1.png';


const SignUpForm = () => {
  const { register, handleSubmit, formState: { errors }, watch } = useForm();
  const [showPassword, setShowPassword] = useState(false);
  const passwordValue = watch("password", "");

  const passwordRules = [
    { text: 'At least 8 characters long', validator: (p) => p.length >= 8 },
    { text: 'At least one uppercase letter', validator: (p) => /[A-Z]/.test(p) },
    { text: 'At least one lowercase letter', validator: (p) => /[a-z]/.test(p) },
    { text: 'At least one number', validator: (p) => /[0-9]/.test(p) },
    { text: 'At least one special character', validator: (p) => /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(p) },
  ];

  const onSubmit = (data) => {
    console.log(data);
    alert('Form submitted successfully!');
  };

  return (
    // Add the 'overflow-y-auto' and 'scrollbar-hide' classes here
    <div className="flex flex-col h-full overflow-y-auto scrollbar-hide">
      <div className="flex items-center mb-6">
        <img src={LightningLogo} alt="Felix Logo" className="w-8 h-8" />
        <span className="font-semibold text-lg ml-2 text-gray-800">Felix</span>
      </div>

      <h2 className="text-2xl font-bold text-gray-800">Sign Up</h2>
      <p className="mt-2 text-sm text-gray-500">
        See your growth and get consulting support!
      </p>

      <SocialButton icon={<img src={GoogleLogo} alt="Google Logo" className="w-5 h-5" />}>
        Sign up with Google
      </SocialButton>

      <div className="flex items-center my-6">
        <div className="flex-grow border-t border-gray-300"></div>
        <span className="mx-4 text-sm text-gray-500">or Sign up with Email</span>
        <div className="flex-grow border-t border-gray-300"></div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        <Input
          label="Name*"
          placeholder="Name"
          {...register("name", { required: "Name is required" })}
          autoComplete="off"
        />
        {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}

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
          autoComplete="off"
        />
        {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}

        <div className="mb-4">
          <label className="block text-sm font-semibold text-gray-700 mb-1">
            Password*
          </label>
          <div className="relative flex items-center">
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Min. 8 characters"
              className="mt-1 block w-full px-4 py-3 pr-12 rounded-full border-gray-300 shadow-sm focus:border-felix-purple focus:ring focus:ring-felix-purple focus:ring-opacity-50 text-sm placeholder-gray-400"
              {...register("password", {
                required: "Password is required",
                validate: {
                  minLength: (v) => v.length >= 8 || "Password must be at least 8 characters long",
                  oneUpperCase: (v) => /[A-Z]/.test(v) || "Password must contain at least one uppercase letter",
                  oneLowerCase: (v) => /[a-z]/.test(v) || "Password must contain at least one lowercase letter",
                  oneNumber: (v) => /[0-9]/.test(v) || "Password must contain at least one number",
                  oneSpecialChar: (v) => /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(v) || "Password must contain at least one special character",
                }
              })}
              autoComplete="off"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-0 pr-3"
            >
              <img
                src={showPassword ? EyeIcon : HiddenIcon}
                alt={showPassword ? "Hide password" : "Show password"}
                className="w-5 h-5 cursor-pointer"
              />
            </button>
          </div>
          {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>}
        </div>

        <div className="mt-2 text-xs">
          <ul className="list-none space-y-1">
            {passwordRules.map((rule, index) => (
              <li key={index} className={`flex items-center ${rule.validator(passwordValue) ? 'text-green-500' : 'text-gray-500'}`}>
                <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                  {rule.validator(passwordValue) ? (
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  ) : (
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                  )}
                </svg>
                {rule.text}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-start mt-4">
          <input
            type="checkbox"
            className="h-4 w-4 rounded text-felix-purple border-gray-300 focus:ring-felix-purple"
            {...register("terms", { required: "You must accept the terms & conditions" })}
          />
          <label className="ml-2 text-sm text-gray-700">
            I agree to the <a href="#" className="text-felix-purple hover:underline">Terms & Conditions</a>
          </label>
        </div>
        {errors.terms && <p className="text-red-500 text-xs mt-1">{errors.terms.message}</p>}

        <button
          type="submit"
          className="w-full mt-6 px-4 py-3 text-sm font-semibold text-white bg-felix-purple rounded-full shadow-md hover:bg-felix-purple/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-felix-purple transition-colors"
        >
          Sign Up
        </button>
      </form>

      <div className="mt-8 text-center text-sm text-gray-500">
        Already have an Account? <Link to="/sign-in" className="text-felix-purple font-semibold hover:underline">Sign In</Link>
      </div>
      <div className="mt-4 text-center text-xs text-gray-400">
        &copy;2020 Felix All rights reserved.
      </div>
    </div>
  );
};

export default SignUpForm;