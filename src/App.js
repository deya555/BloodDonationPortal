import Home from './pages/Home';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Vision from './pages/Vision';

import Why from './pages/Why';

import Contact from './pages/Contact';

import DonerRequest from './pages/DonerRequest';

import Submit from "./pages/Submit";

import 'bootstrap/dist/css/bootstrap.min.css';

import 'jquery';

import 'popper.js';

import 'bootstrap/dist/js/bootstrap.min.js';



import './App.css';



function App() {

  return (

   <BrowserRouter>

    <Routes>

      <Route path="/" element={<Home />} />

      <Route path="/vision" element={<Vision />} />

      <Route path="/why" element={<Why />} />

      <Route path="/contact" element={<Contact />} />

      <Route path="/doner-request" element={<DonerRequest />} />

      <Route path="/submit" element={<Submit />} />
     

    </Routes>

   </BrowserRouter>

  );

}



export default App; 


