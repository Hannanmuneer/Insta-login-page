// import React from 'react';
// import Footer from './Footer';
// import InstagramHero from './InstagramHero';
// import RightLoginSection from './RightLoginSection';

// function App() {
//   return (
//     <>
//     <div className="w-full min-h-screen bg-[#121212] flex flex-col md:flex-row overflow-x-hidden">
//         <InstagramHero/>
//         <RightLoginSection/>
//     </div>
//       <Footer />
//     </>
//   );
// }

// export default App;


import React from 'react';
import Footer from './Footer';
import InstagramHero from './InstagramHero';
import RightLoginSection from './RightLoginSection';

function App() {
  return (
    <div className="w-full min-h-screen bg-[#121212] flex flex-col justify-between overflow-x-hidden">
      <div className="w-full flex-1 flex flex-col lg:flex-row">
        <InstagramHero />
        <RightLoginSection />
      </div>
      <Footer />
    </div>
  );
}

export default App;