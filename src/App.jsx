
import React from 'react';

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