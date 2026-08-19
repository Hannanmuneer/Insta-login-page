import React from 'react';

const Footer = () => {
    const links = [
        'Meta', 'About', 'Blog', 'Jobs', 'Help', 'API', 'Privacy',
        'Terms', 'Locations', 'Instagram Lite', 'Threads',
        'Contact Uploading & Non-Users', 'Meta Verified'
    ];

    return (
        <footer className="w-full py-6 flex flex-col items-center border-t border-white/20 gap-4 bg-[#121212] text-[11px] sm:text-xs text-gray-400 select-none">
            <div className="flex flex-wrap justify-center gap-x-3 sm:gap-x-4 gap-y-2 max-w-5xl px-4 text-center">
                {links.map((link, idx) => (
                    <a key={idx} href="#" className="hover:underline hover:text-white transition-colors duration-150">
                        {link}
                    </a>
                ))}
            </div>
            <div className="flex flex-wrap items-center justify-center gap-4 text-gray-500">
                <select className="bg-transparent border-none focus:outline-none text-[11px] sm:text-xs text-gray-400 cursor-pointer">
                    <option value="en-gb" className="bg-[#121212] text-white">English (UK)</option>
                    <option value="en-us" className="bg-[#121212] text-white">English (US)</option>
                </select>
                <span>© 2026 Instagram from Meta</span>
            </div>
        </footer>
    );
};

export default Footer;