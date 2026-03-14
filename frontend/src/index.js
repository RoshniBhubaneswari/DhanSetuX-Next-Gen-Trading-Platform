import React from 'react';
import ReactDOM from 'react-dom/client';
import {BrowserRouter, Routes, Route} from "react-router-dom";
import './index.css';
import { ToastContainer} from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


import HomePage from './landing_page/home/HomePage';
import Signup from './landing_page/signup/Signup';
import AboutPage from './landing_page/about/AboutPage';
import ProductPage from './landing_page/product/ProductPage';
import PricingPage from './landing_page/pricing/PricingPage';
import SupportPage from './landing_page/support/SupportPage';
import NotFound from './landing_page/NotFound';
import Navbar from './landing_page/Navbar';
import Footer from './landing_page/Footer';
import ResetPassword from './landing_page/resetpassword/ResetPassword';
import { AppContextProvider } from './context/AppContext';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <BrowserRouter>
  <AppContextProvider>
    <ToastContainer/>
    <Navbar />
    <Routes>
      <Route path="/" element={<HomePage />}/>
      <Route path="/signup" element={<Signup />}/>
      <Route path="/resetpassword" element={<ResetPassword />}/>
      <Route path="/about" element={<AboutPage />}/>
      <Route path="/product" element={<ProductPage />}/>
      <Route path="/pricing" element={<PricingPage />}/>
      <Route path="/support" element={<SupportPage />}/>
      <Route path="*" element={<NotFound />}/>
    </Routes>
    <Footer />
  </AppContextProvider>
  </BrowserRouter>
);