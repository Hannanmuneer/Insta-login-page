import React from 'react'
import { FaChevronLeft } from "react-icons/fa6";
import { FaMeta } from "react-icons/fa6";
import SignUpForm from './SignUpForm';
import Footer from './Footer';
import RightLoginSection from './RightLoginSection';
import { useNavigate } from 'react-router-dom';

const Singup = () => {
    const navigate = useNavigate();
    return (
        <div className="bg-[#121212] min-h-screen  text-white flex justify-center py-6 px-4">
            <div className="w-full  max-w-lg space-y-6">

                
                <div>
                    <button onClick={() => navigate('/')} className="p-2 -ml-2 rounded-full hover:bg-zinc-800 transition-colors">
                        <FaChevronLeft size={20} className="text-gray-200" />
                    </button>
                </div>

                <div className="flex items-center gap-2">
                    <FaMeta size={28} className="text-white" />
                    <span className="text-2xl font-bold tracking-tight">Meta</span>
                </div>

                <div className="space-y-2">
                    <h1 className="text-2xl sm:text-3xl font-bold leading-tight">
                        Get started on Instagram with a Meta Account
                    </h1>
                    <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                        A Meta Account lets you access multiple Meta technologies, like Instagram, easily and securely.
                    </p>
                </div>

              
                <div className=''>
                    <SignUpForm />
                </div>
                <div className=''>
                    <p className='mt-2'>People who use our service may have uploaded your contact information to Instagram. <span className='text-blue-600'>Learn more</span></p>
                    <p className='mt-2'>By tapping Submit, you agree to create an account and to Instagram's <span className='text-blue-600'>Terms Privacy Plolicy </span> and <span className='text-blue-600'>Cookies Policy</span></p>
                    <p className='mt-2'>The <span className='text-blue-600'>Terms Privacy Plolicy </span> describes the ways we can use the information we  when you create an account. For example, we use this information to provide, personalize and improve our products, including ads.</p>
                </div>.
                <div className="flex flex-col gap-3 w-full mt-6">
                  
                    <button
                        type="submit"
                        className="w-full bg-[#0095f6] hover:bg-[#1877f2] text-white font-semibold py-3 px-4 rounded-xl transition-colors duration-200 cursor-pointer"
                    >
                        Submit
                    </button>

                  
                    <button
                        type="button"
                        className="w-full bg-transparent border border-[#363636] hover:bg-zinc-800 text-white font-semibold py-3 px-4 rounded-xl transition-colors duration-200 cursor-pointer"
                    >
                        I already have an account
                    </button>
                </div>
                <Footer/>
            </div>
        </div>
    )
}

export default Singup