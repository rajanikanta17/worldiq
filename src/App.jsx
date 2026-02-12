import React, { Suspense, useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { FavoritesProvider } from './context/FavoritesContext';

import Footer from './components/layout/Footer';
import Loader from './components/layout/Loader';
import ErrorPage from './components/layout/ErrorPage';
import ScrollToTop from './components/layout/ScrollToTop';
import { Moon, SunMedium } from 'lucide-react';

// 🔹 3D Background
import Antigravity from './components/three/Antigravity';
import Iridescence from './components/three/Iridescence';


// Lazy loaded pages
const Home = React.lazy(() => import('./pages/Home'));
const Countries = React.lazy(() => import('./pages/Countries'));
const CountryDetails = React.lazy(() => import('./pages/CountryDetails'));
const Favorites = React.lazy(() => import('./pages/Favorites'));
const Clock = React.lazy(() => import('./pages/Clock'));
const Compare = React.lazy(() => import('./pages/Compare'));
const Currency = React.lazy(() => import('./pages/Currency'));
const Weather = React.lazy(() => import('./pages/Weather'));
const TravelList = React.lazy(() => import('./pages/TravelList'));

import './App.css';

function App() {
const [theme, setTheme] = useState('dark');

useEffect(() => {
document.documentElement.setAttribute('data-theme', theme);
}, [theme]);

const toggleTheme = () => {
setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
};

return ( <FavoritesProvider> <Router> <ScrollToTop />


    <div className="app-wrapper">
{/* DARK MODE BACKGROUND */}
{theme === 'dark' && (
  <div className="global-bg">
    <Antigravity
      count={200}
      magnetRadius={6}
      ringRadius={7}
      waveSpeed={0.4}
      waveAmplitude={1}
      particleSize={1.4}
      lerpSpeed={0.05}
      color="#6C63FF"
      autoAnimate
      particleVariance={1}
      rotationSpeed={0.12}
      depthFactor={1}
      pulseSpeed={3}
      particleShape="capsule"
      fieldStrength={10}
    />
  </div>
)}

{/* LIGHT MODE BACKGROUND */}
{theme === 'light' && (
  <div className="global-bg light-bg">
    <Iridescence
  color={[0.5,0.6,0.8]}
  mouseReact
  amplitude={0.1}
  speed={1}
/>
  </div>
)}

      {/* Theme Toggle Button */}
      <button
        type="button"
        className="theme-toggle"
        onClick={toggleTheme}
        aria-label="Toggle light / dark mode"
      >
        {theme === 'dark' ? <SunMedium size={18} /> : <Moon size={18} />}
      </button>

      {/* MAIN ROUTES */}
      <main className="main-content">
        <Suspense fallback={<Loader />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/countries" element={<Countries />} />
            <Route path="/country/:name" element={<CountryDetails />} />
            <Route path="/favorites" element={<Favorites />} />
            <Route path="/clock" element={<Clock />} />
            <Route path="/compare" element={<Compare />} />
            <Route path="/currency" element={<Currency />} />
            <Route path="/weather" element={<Weather />} />
            <Route path="/travallist" element={<TravelList />} />
            <Route path="*" element={<ErrorPage />} />
          </Routes>
        </Suspense>
      </main>

      <Footer />
    </div>
  </Router>
</FavoritesProvider>


);
}

export default App;
