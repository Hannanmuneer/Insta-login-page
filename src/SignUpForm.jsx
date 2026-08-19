import React, { useState } from 'react';
import { FiHelpCircle, FiChevronDown } from 'react-icons/fi';

const SignUpForm = () => {


  return (
    <div className="bg-[#121212]  text-white  rounded-2xl w-full ">
      <form className="space-y-4">
      
        <div>
          <label className="block text-sm font-semibold mb-2">
            Mobile number or email
          </label>
          <input
            type="text"
            name="contact"
            placeholder="Mobile number or email"
            className="w-full bg-[#1c1c1d] border border-[#363636] rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-gray-400"
          />
          <p className="text-xs text-gray-400 mt-2 leading-relaxed">
            You may receive notifications from us.{' '}
            <a href="#" className="text-[#0095f6] hover:underline font-semibold">
              Learn why we ask for your contact information
            </a>
          </p>
        </div>

      
        <div>
          <label className="block text-sm font-semibold mb-2">Password</label>
          <input
            type="password"
            name="password"
            placeholder="Password"
            className="w-full bg-[#1c1c1d] border border-[#363636] rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-gray-400"
          />
        </div>

       
        <div>
          <div className="flex items-center gap-1.5 mb-2">
            <label className="text-sm font-semibold">Birthday</label>
            <FiHelpCircle className="text-gray-300 text-base cursor-pointer" />
          </div>

          <div className="grid grid-cols-3 gap-3">
           
            <div className="relative">
              <select
                name="month"
                className="w-full bg-[#1c1c1d] border border-[#363636] rounded-xl px-4 py-3 text-sm text-gray-300 appearance-none focus:outline-none focus:border-gray-400 cursor-pointer"
              >
                <option value="">Month</option>
                {Array.from({ length: 12 }, (_, i) => (
                  <option key={i + 1} value={i + 1}>
                    {new Date(0, i).toLocaleString('en', { month: 'short' })}
                  </option>
                ))}
              </select>
              <FiChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-300 pointer-events-none text-lg" />
            </div>

        
            <div className="relative">
              <select
                name="day"
                className="w-full bg-[#1c1c1d] border border-[#363636] rounded-xl px-4 py-3 text-sm text-gray-300 appearance-none focus:outline-none focus:border-gray-400 cursor-pointer"
              >
                <option value="">Day</option>
                {Array.from({ length: 31 }, (_, i) => (
                  <option key={i + 1} value={i + 1}>
                    {i + 1}
                  </option>
                ))}
              </select>
              <FiChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-300 pointer-events-none text-lg" />
            </div>

           
            <div className="relative">
              <select
                name="year"
                className="w-full bg-[#1c1c1d] border border-[#363636] rounded-xl px-4 py-3 text-sm text-gray-300 appearance-none focus:outline-none focus:border-gray-400 cursor-pointer"
              >
                <option value="">Year</option>
                {Array.from({ length: 100 }, (_, i) => 2026 - i).map((yr) => (
                  <option key={yr} value={yr}>
                    {yr}
                  </option>
                ))}
              </select>
              <FiChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-300 pointer-events-none text-lg" />
            </div>
          </div>
        </div>

       
        <div>
          <label className="block text-sm font-semibold mb-2">Name</label>
          <input
            type="text"
            name="fullName"
            placeholder="Full name"
            className="w-full bg-[#1c1c1d] border border-[#363636] rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-gray-400"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2">Username</label>
          <input
            type="text"
            name="username"
            placeholder="Username"
            className="w-full bg-[#1c1c1d] border border-[#363636] rounded-xl px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-gray-400"
          />
        </div>
      </form>
    </div>
  );
};

export default SignUpForm;