
import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const RightLoginSection = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const isFormValid = username.trim().length > 0 && password.trim().length > 0;

    const handleSubmit = (e) => {
        e.preventDefault();
    };

    return (
        <div className="w-full max-w-[350px] mx-auto flex flex-col justify-between items-center px-4 py-6 my-auto">

            <div className="w-full flex justify-center mb-6">
                <select className="bg-transparent text-xs text-gray-400 font-medium border-none focus:outline-none cursor-pointer">
                    <option value="en" className="bg-[#121212] text-white">English</option>
                    <option value="es" className="bg-[#121212] text-white">Español</option>
                    <option value="fr" className="bg-[#121212] text-white">Français</option>
                </select>
            </div>


            <div className="w-full flex flex-col items-center">


                <h1 className="font-serif text-3xl sm:text-4xl mb-6 tracking-wide text-white">
                    Instagram
                </h1>


                <button
                    type="button"
                    className="w-full bg-[#1877f2] hover:bg-[#166fe5] text-white font-semibold py-2.5 px-4 rounded-lg text-sm flex items-center justify-center gap-2 transition-colors duration-150 cursor-pointer"
                >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                    Continue with Facebook
                </button>


                <div className="flex items-center my-5 w-full">
                    <div className="flex-1 border-t border-gray-800"></div>
                    <span className="px-4 text-xs font-semibold text-gray-500">OR</span>
                    <div className="flex-1 border-t border-gray-800"></div>
                </div>


                <form className="w-full flex flex-col gap-2.5">
                    <input
                        type="text"
                        placeholder="Phone number, username, or email"
                        className="w-full px-3 py-2.5 bg-[#1c1c1c] border border-gray-800 rounded-md text-xs text-white placeholder-gray-500 focus:outline-none focus:border-gray-600"
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        className="w-full px-3 py-2.5 bg-[#1c1c1c] border border-gray-800 rounded-md text-xs text-white placeholder-gray-500 focus:outline-none focus:border-gray-600"
                    />

                    <div className="w-full text-right -mt-1">
                        <a href="#" className="text-[11px] font-medium text-[#0095f6] hover:underline cursor-pointer">
                            Forgot password?
                        </a>
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-[#0095f6] hover:bg-[#1877f2] text-white font-semibold py-2.5 rounded-xl text-sm transition-colors duration-150 cursor-pointer mt-2"
                    >
                        Log In
                    </button>
                </form>

                <div className="mt-8 text-xs text-gray-400 text-center">
                    Don't have an account?{' '}
                    <Link
                        to="/signup"
                        className="text-[#0095f6] font-semibold hover:underline cursor-pointer inline-block relative z-20 py-1 px-0.5"
                    >
                        Sign up
                    </Link>
                </div>

            </div>

            <div className="mt-8 text-center">
                <span className="block text-[10px] uppercase tracking-wider text-gray-500">from</span>
                <span className="block text-xs font-semibold tracking-widest text-gray-400">META</span>
            </div>

        </div>
    );
};

export default RightLoginSection;