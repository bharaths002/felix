// src/App.jsx
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import SignUpForm from './components/SignUpForm';
import SignInForm from './components/SignInForm';
import ForgotPasswordForm from './components/ForgotPasswordForm';
import AuthBackgroundImage from './assets/auth_background.jpg';


const App = () => {
 const location = useLocation();
 const [isSignIn, setIsSignIn] = useState(false);


 useEffect(() => {
   // The animation is triggered only when navigating to the Sign In page
   setIsSignIn(location.pathname === '/sign-in');
 }, [location.pathname]);


 // If we are on the Sign In page, the image moves right and the form moves left
 const imageTransform = isSignIn ? 'transform translate-x-full' : 'transform translate-x-0';
 const formTransform = isSignIn ? 'transform -translate-x-full' : 'transform translate-x-0';


 return (
   <div className="min-h-screen bg-blue-100 flex items-center justify-center p-4">
     <div
       className="bg-white rounded-xl shadow-2xl overflow-hidden w-full max-w-6xl max-h-[90vh] md:h-[80vh] relative"
     >
       {/* Theme image container */}
       <div
         className={`absolute top-0 left-0 w-full md:w-1/2 h-full flex flex-col items-center justify-center transition-transform duration-700 ease-in-out ${imageTransform}`}
       >
         <img
           src={AuthBackgroundImage}
           alt="Authentication background"
           className="w-full h-full object-cover"
         />
       </div>


       {/* Forms container - wraps all forms to enable animation */}
       <div
         className={`absolute top-0 right-0 w-full md:w-1/2 h-full flex items-center justify-center transition-transform duration-700 ease-in-out ${formTransform}`}
       >
         <div className="w-full h-full p-8 flex flex-col justify-center overflow-y-auto">
           <Routes>
             <Route path="/" element={<SignUpForm />} />
             <Route path="/sign-in" element={<SignInForm />} />
             <Route path="/forgot-password" element={<ForgotPasswordForm />} />
           </Routes>
         </div>
       </div>
     </div>
   </div>
 );
};


const AppWrapper = () => (
 <Router>
   <App />
 </Router>
);


export default AppWrapper;