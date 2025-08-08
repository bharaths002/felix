// src/components/SignInForm.jsx
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import SocialButton from './SocialButton';
import Input from './Input';
import LightningLogo from '../assets/bolt.png';
import GoogleLogo from '../assets/google_logo.png';
import HiddenIcon from '../assets/eye.png';
import EyeIcon from '../assets/eye1.png';


const SignInForm = () => {
 const { register, handleSubmit, formState: { errors } } = useForm();
 const [showPassword, setShowPassword] = useState(false);
  const onSubmit = (data) => {
   console.log(data);
   alert('Sign In successful!');
 };


 return (
   <div className="flex flex-col h-full">
     <div className="flex items-center mb-6">
       <img src={LightningLogo} alt="Felix Logo" className="w-8 h-8" />
       <span className="font-semibold text-lg ml-2 text-gray-800">Felix</span>
     </div>


     <h2 className="text-2xl font-bold text-gray-800">Sign In</h2>
     <p className="mt-2 text-sm text-gray-500">
       Welcome back! Please sign in to your account.
     </p>


     <SocialButton icon={<img src={GoogleLogo} alt="Google Logo" className="w-5 h-5" />}>
       Sign In with Google
     </SocialButton>


     <div className="flex items-center my-6">
       <div className="flex-grow border-t border-gray-300"></div>
       <span className="mx-4 text-sm text-gray-500">or Sign in with Email</span>
       <div className="flex-grow border-t border-gray-300"></div>
     </div>


     <form onSubmit={handleSubmit(onSubmit)}>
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
               minLength: {
                 value: 8,
                 message: "Password must have at least 8 characters"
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


       <div className="flex justify-end mt-4">
         <Link to="/forgot-password" className="text-felix-purple text-sm hover:underline">Forgot Password?</Link>
       </div>


       <button
         type="submit"
         className="w-full mt-6 px-4 py-3 text-sm font-semibold text-white bg-felix-purple rounded-full shadow-md hover:bg-felix-purple/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-felix-purple transition-colors"
       >
         Sign In
       </button>
     </form>


     <div className="mt-8 text-center text-sm text-gray-500">
       Don't have an Account? <Link to="/" className="text-felix-purple font-semibold hover:underline">Sign Up</Link>
     </div>
   </div>
 );
};


export default SignInForm;
