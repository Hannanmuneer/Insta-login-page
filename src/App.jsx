
import React from 'react';
import Footer from './Footer';
import InstagramHero from './InstagramHero';
import RightLoginSection from './RightLoginSection';
import Singup from './Singup';
import { Route, Routes } from 'react-router-dom';
import MainLayout from './MainLayout.jsx';

function App() {
  return (
    <>

    <Routes>
    <Route path='/' element={<MainLayout/>}/>
    <Route path='/signup' element={<Singup/>}/>
    </Routes>

    </>
  );
}

export default App;