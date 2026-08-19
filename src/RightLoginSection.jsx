import React, { useState } from 'react';

const RightLoginSection = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const isFormValid = username.trim().length > 0 && password.trim().length > 0;

    const handleSubmit = (e) => {
        e.preventDefault();
    };

    return (
        <div className="w-full lg:w-1/2 min-h-screen border-t lg:border-t-0 lg:border-l border-b border-white bg-[#121212] flex flex-col justify-between items-center px-4 sm:px-6 py-6 sm:py-8 select-none">

            <div className="w-full flex justify-center pt-2">
                <select className="bg-transparent text-xs text-gray-400 font-medium border-none focus:outline-none cursor-pointer">
                    <option value="en" className="bg-[#121212] text-white">English</option>
                    <option value="es" className="bg-[#121212] text-white">Español</option>
                    <option value="fr" className="bg-[#121212] text-white">Français</option>
                </select>
            </div>

            <div className="w-full max-w-[350px] flex flex-col items-center my-auto py-6">

                <h1 className="font-serif text-3xl sm:text-4xl mb-6 sm:mb-8 tracking-wide text-[#ff3040] select-none">
                    Instagram
                </h1>

                <button className="w-full bg-[#1877f2] hover:bg-[#166fe5] text-white font-semibold py-2.5 px-4 rounded-lg text-sm flex items-center justify-center gap-2 transition-colors duration-150">
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                    Continue with Facebook
                </button>

                <div className="flex items-center my-6 w-full">
                    <div className="flex-1 border-t border-gray-800"></div>
                    <span className="px-4 text-xs font-semibold text-gray-500">OR</span>
                    <div className="flex-1 border-t border-gray-800"></div>
                </div>

                <form onSubmit={handleSubmit} className="w-full flex flex-col gap-2.5">
                    <input
                        type="text"
                        placeholder="phone number, username, or email"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        className="w-full px-3 py-2.5 bg-[#1c1c1c] border border-gray-800 rounded-md text-xs text-white placeholder-gray-500 focus:outline-none focus:border-gray-600"
                    />

                    <input
                        type="password"
                        placeholder="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full px-3 py-2.5 bg-[#1c1c1c] border border-gray-800 rounded-md text-xs text-white placeholder-gray-500 focus:outline-none focus:border-gray-600"
                    />

                    <div className="w-full text-right -mt-1">
                        <a href="#" className="text-[11px] font-medium text-[#0095f6] hover:underline">
                            Forgot password?
                        </a>
                    </div>

                    <button
                        type="submit"
                        disabled={!isFormValid}
                        className={`w-full py-2.5 rounded-lg text-sm font-semibold text-white mt-3 transition-opacity duration-150 ${
                            isFormValid
                                ? 'bg-[#0095f6] opacity-100 cursor-pointer'
                                : 'bg-[#0095f6] opacity-40 cursor-not-allowed'
                        }`}
                    >
                        Log In
                    </button>
                </form>

                <div className="mt-8 text-xs text-gray-400">
                    Don't have an account?{' '}
                    <a href="#" className="text-[#0095f6] font-semibold hover:underline">
                        sign up
                    </a>
                </div>

            </div>

            <div className="pb-2 text-center">
                <span className="block text-[10px] uppercase tracking-wider text-gray-500">from</span>
                <span className="block text-xs font-semibold tracking-widest text-gray-400">FACEBOOK</span>
            </div>

        </div>
    );
};

export default RightLoginSection;