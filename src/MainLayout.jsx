import React from 'react'
import InstagramHero from './InstagramHero'
import RightLoginSection from './RightLoginSection'
import Footer from './Footer'

const MainLayout = () => {
  return (
    <div>
      <div className="w-full min-h-screen bg-[#121212] flex flex-col justify-between overflow-x-hidden">
       <div className="w-full flex-1 flex flex-col lg:flex-row">
         <InstagramHero />
         <RightLoginSection />
         
       </div>
       <Footer />
     </div>
    </div>
  )
}

export default MainLayout

// import React from 'react';
// import { Outlet } from 'react-router-dom';
// import InstagramHero from './InstagramHero';
// import Footer from './Footer';

// const MainLayout = () => {
//   return (
//     <div className="w-full min-h-screen bg-[#121212] flex flex-col justify-between overflow-x-hidden">
      
//       {/* Main Content Area */}
//       <div className="w-full flex-1 flex flex-col lg:flex-row items-center justify-center">
//         {/* Left Side: Fixed Hero Animation/Image */}
//         <div className="w-full lg:w-1/2 flex justify-center">
//           <InstagramHero />
//         </div>

//         {/* Right Side: Dynamic Content (Login ya Signup form yahan aayega) */}
//         <div className="w-full lg:w-1/2 flex justify-center">
//           <Outlet />
//         </div>
//       </div>

//       {/* Fixed Bottom Footer */}
//       <Footer />
//     </div>
//   );
// };

// export default MainLayout;