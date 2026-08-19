import React, { useState } from 'react';

const LoginForm = () => {
  

  return (
    <div className="w-full max-w-[350px] flex flex-col items-center">
    
      <div className="w-full bg-white border border-gray-300 rounded-sm p-8 flex flex-col items-center">
       
        <h1 className="font-serif text-4xl mb-8 tracking-wider text-gray-800">
          Instagram
        </h1>

        
        <form  className="w-full flex flex-col gap-2">
          <input
            type="text"
            name="username"
            placeholder="Phone number, username, or email"
            className="w-full px-2 py-2 bg-gray-50 border border-gray-300 rounded text-xs focus:outline-none focus:border-gray-400"
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            className="w-full px-2 py-2 bg-gray-50 border border-gray-300 rounded text-xs focus:outline-none focus:border-gray-400"
          />
          
          <button
            type="submit"
            className="w-full bg-[#4cb5f9] hover:bg-[#1877f2] disabled:opacity-70 text-white font-semibold py-1.5 rounded text-sm mt-2 transition-colors duration-200"
          >
            Log in
          </button>
        </form>

        <div className="flex items-center my-4 w-full">
          <div className="flex-1 border-t border-gray-300"></div>
          <span className="px-4 text-xs font-semibold text-gray-500 uppercase">OR</span>
          <div className="flex-1 border-t border-gray-300"></div>
        </div>

       
        <button className="flex items-center justify-center gap-2 text-[#385185] font-semibold text-sm my-2">
          <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
          </svg>
          Log in with Facebook
        </button>

        
        <a href="#" className="text-xs text-[#00376b] mt-3 hover:underline">
          Forgot password?
        </a>
      </div>

    
      <div className="w-full bg-white border border-gray-300 rounded-sm p-4 mt-2 text-center text-sm">
        <span className="text-gray-600">Don't have an account? </span>
        <a href="#" className="text-[#0095f6] font-semibold hover:underline">
          Sign up
        </a>
      </div>
    </div>
  );
};

export default LoginForm;