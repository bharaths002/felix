// src/components/ForgotPasswordPage.jsx
import React from 'react';

const ForgotPasswordPage = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 p-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-800">Forgot Password Page</h1>
        <p className="mt-4 text-gray-600">This is a placeholder for the forgot password form.</p>
        <p className="mt-2 text-gray-600">
          <a href="/sign-in" className="text-felix-purple hover:underline">Back to Sign In</a>
        </p>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;