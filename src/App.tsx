import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Header from './components/Header';
import Footer from './components/Footer';
import Banner from './components/Banner';
import ScrollToTopButton from './components/elements/ScrollToTopButton';

export default function App() {
  // Cookie lasīšana
  const getContrastFromCookie = () => {
    const match = document.cookie.match(/(^|;) ?contrastMode=([^;]*)(;|$)/);
    return match ? match[2] : null;
  };

  // Kontrasta režīma state
  const [contrast, setContrast] = useState(() => {
    const saved = getContrastFromCookie();
    const initial = saved || "default";
    document.documentElement.setAttribute("data-contrast", initial);
    return initial;
  });

  // Funkcija kontrasta maiņai
  const handleContrastChange = (mode: string) => {
    document.documentElement.setAttribute("data-contrast", mode);
    document.cookie = `contrastMode=${mode}; path=/; max-age=${60 * 60 * 24 * 30}`;
    setContrast(mode);
  };




  return (
    <BrowserRouter>
      <Banner />
      <Header contrast={contrast} onContrastChange={handleContrastChange} />
      <Routes>
        <Route path="/*" element={<Home />} />
      </Routes>
      <ScrollToTopButton/>
      <Footer />
    </BrowserRouter>
  );
}
