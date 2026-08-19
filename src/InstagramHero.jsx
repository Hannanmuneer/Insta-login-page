import React from 'react';

const InstagramHero = () => {
    return (
        <div className="bg-[#121212] min-h-screen w-full lg:w-1/2 border-r border-b border-white flex flex-col items-center justify-center px-4 py-8 select-none">
            <div className="max-w-[500px] w-full flex flex-col items-center text-center">

                <div className="w-full flex justify-start mb-6">
                    <div className="w-14 h-14 rounded-[18px] bg-gradient-to-tr from-[#feda75] via-[#d62976] to-[#962fbf] p-[2.5px] shadow-md transition-transform duration-200 hover:scale-105">
                        <div className="w-full h-full bg-[#121212] rounded-[15px] flex items-center justify-center">
                            <svg className="w-8 h-8 text-white fill-none stroke-current stroke-[2]" viewBox="0 0 24 24">
                                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                            </svg>
                        </div>
                    </div>
                </div>

                <h1 className="text-white text-3xl sm:text-4xl font-normal tracking-tight leading-snug mb-6">
                    See everyday moments from <br />
                    your <span className="text-[#ff3040]">close</span> <span className="text-[#c930ff]">friends</span>.
                </h1>

                <div className="relative w-full h-[320px] sm:h-[380px] flex items-center justify-center scale-90 sm:scale-100">

                    <div className="absolute w-[150px] sm:w-[180px] h-[220px] sm:h-[260px] bg-gray-800 rounded-3xl overflow-hidden shadow-2xl -translate-x-16 sm:-translate-x-24 translate-y-6 rotate-[-12deg] border border-gray-700/50">
                        <img
                            src="https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=400"
                            alt="Story background"
                            className="w-full h-full object-cover opacity-80"
                        />
                    </div>

                    <div className="absolute w-[150px] sm:w-[180px] h-[220px] sm:h-[260px] bg-gray-800 rounded-3xl overflow-hidden shadow-2xl translate-x-16 sm:translate-x-24 translate-y-4 rotate-[12deg] border border-gray-700/50">
                        <img
                            src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=400"
                            alt="Story background"
                            className="w-full h-full object-cover opacity-80"
                        />
                    </div>

                    <div className="absolute z-10 w-[180px] sm:w-[210px] h-[280px] sm:h-[330px] bg-neutral-900 rounded-[32px] overflow-hidden shadow-2xl border-4 border-neutral-800 flex flex-col justify-between">
                        <div className="relative w-full h-full">
                            <img
                                src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=500"
                                alt="Close friends moment"
                                className="w-full h-full object-cover"
                            />

                            <div className="absolute top-3 left-4 right-4 h-0.5 bg-white/40 rounded-full overflow-hidden">
                                <div className="w-1/2 h-full bg-white"></div>
                            </div>

                            <div className="absolute bottom-4 right-4 text-white">
                                <svg className="w-6 h-6 fill-none stroke-current stroke-[2]" viewBox="0 0 24 24">
                                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                                </svg>
                            </div>
                        </div>
                    </div>

                    <div className="absolute -left-2 top-24 z-20 bg-white px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1 text-sm">
                        <span>🔥</span>
                        <span>💎</span>
                        <span>💜</span>
                    </div>

                    <div className="absolute left-6 bottom-16 z-20 w-10 h-10 bg-gradient-to-tr from-yellow-400 via-red-500 to-pink-500 rounded-full flex items-center justify-center shadow-lg">
                        <svg className="w-5 h-5 text-white fill-current" viewBox="0 0 24 24">
                            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                        </svg>
                    </div>

                </div>

            </div>
        </div>
    );
};

export default InstagramHero;