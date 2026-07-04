import React from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import Movies from './pages/Movies.jsx';
import MoviesDetails from './pages/Moviedetails.jsx';
import SeatLayout from './components/SeatLayout.jsx';
import Mybooking from './pages/Mybooking.jsx';
import Favorite from './pages/Favorite.jsx';
import { Toaster } from 'react-hot-toast';
import './index.css';

const App = () => {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  return (
    <>
      <Toaster />
      {!isAdminRoute && <Navbar />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movies" element={<Movies />} />
        <Route path="/movies/:id" element={<MoviesDetails />} />
        <Route path="/movies/:id/:date" element={<SeatLayout />} />
        <Route path="/my-bookings" element={<Mybooking />} />
        <Route path="/favorite" element={<Favorite />} />
      </Routes>

      {!isAdminRoute && <Footer />}
    </>
  );
};

export default App;
