import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import TrackingPage from './pages/TrackingPage';
import RmbConversionPage from './pages/RmbConversionPage';
import RatesPage from './pages/RatesPage';
import AdminTrackingPage from './pages/AdminTrackingPage';
import AdminRmbPage from './pages/AdminRmbPage';
import AdminRatesPage from './pages/AdminRatesPage';
import Footer from './components/Footer';

function App() {
  return (
    <Router>
      <div className="font-montserrat min-h-screen bg-gray-50">
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/tracking" element={<TrackingPage />} />
          <Route path="/rmb-conversion" element={<RmbConversionPage />} />
          <Route path="/rates" element={<RatesPage />} />
          <Route path="/admin/tracking" element={<AdminTrackingPage />} />
          <Route path="/admin/rmb" element={<AdminRmbPage />} />
          <Route path="/admin/rates" element={<AdminRatesPage />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;