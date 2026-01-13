import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Homepage } from '../containers/Home';
import LoginPage from '../containers/Auth';
import NavBar from '../components/Navbar';
import Reviews from '../components/Reviews';
import Footer from '../components/Footer';
import CodeSnippet from '../components/CodeSnippet';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/home" element={<Homepage />} />
      <Route path="/" element={<LoginPage />} />
      <Route path="/navbar" element={<NavBar />} />
      <Route path="/reviews" element={<Reviews />} />
      <Route path="/footer" element={<Footer />} />
      <Route path="/code" element={<CodeSnippet />} />
      
    </Routes>
  );
};

export default AppRoutes;
