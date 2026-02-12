import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import { fetchAllCountries } from '../services/api';
import worldGlobe from "../assets/background_removed-world.png";
import compareMap from "../assets/comapre-image-bg-removed.png";
import currencyImg from "../assets/currency-bg-removed.png";
import weatherImg from "../assets/weathe-bg-removed.webp";





import 'swiper/css';
import 'swiper/css/navigation';
import './Home.css';

const Home = () => {
  const navigate = useNavigate();
  const swiperRef = useRef(null);

  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [indianTime, setIndianTime] = useState("");
  const [activeSection, setActiveSection] = useState('countries');
  const [activeIndex, setActiveIndex] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  /* Fetch Countries */
  useEffect(() => {
    setLoading(true);
    fetchAllCountries()
      .then(data => {
        const sorted = [...data].sort((a, b) =>
          (a?.name?.common || '').localeCompare(b?.name?.common || '')
        );
        setCountries(sorted.slice(0, 20));
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching countries:", err);
        setLoading(false);
      });
  }, []);

  /* Indian Clock */
  useEffect(() => {
    const timer = setInterval(() => {
      setIndianTime(new Date().toLocaleTimeString('en-GB', {
        timeZone: 'Asia/Kolkata',
        hour12: false
      }));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  /* Scroll Navigation Logic */
  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if(section){
      section.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(id);
      setMobileMenuOpen(false);
    }
  };

  /* Scroll Spy Observer */
  useEffect(() => {
    const ids = ['countries','favorites','clock','compare','currency','weather'];
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if(entry.isIntersecting) setActiveSection(entry.target.id);
      });
    }, { threshold: 0.45 });

    ids.forEach(id => {
      const el = document.getElementById(id);
      if(el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  /* Handle Previous/Next Navigation */
  const handlePrev = () => {
    if (swiperRef.current && swiperRef.current.swiper) {
      swiperRef.current.swiper.slidePrev();
    }
  };

  const handleNext = () => {
    if (swiperRef.current && swiperRef.current.swiper) {
      swiperRef.current.swiper.slideNext();
    }
  };

  /* Calculate Position Class */
  const getPositionClass = (currentIndex, activeIdx, total) => {
    let position = currentIndex - activeIdx;
    
    // Handle loop wrapping
    if (position > total / 2) position -= total;
    if (position < -total / 2) position += total;

    if (position === 0) return 'pos-0';
    if (position === 1) return 'pos-1';
    if (position === -1) return 'pos--1';
    if (position === 2) return 'pos-2';
    if (position === -2) return 'pos--2';
    
    return 'pos-hidden';
  };
  
  // live clock state
const [time, setTime] = useState(new Date());

useEffect(() => {
  const interval = setInterval(() => {
    setTime(new Date());
  }, 1000);

  return () => clearInterval(interval);
}, []);

const seconds = time.getSeconds();
const minutes = time.getMinutes();
const hours = time.getHours();


  return (
    <div className="home-wrapper">

      {/* MOBILE HAMBURGER */}
      <div className="hamburger" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
        ☰
      </div>

      {/* MOBILE SIDEBAR MENU */}
      <div className={`mobile-menu ${mobileMenuOpen ? 'show' : ''}`}>
        <ul>
          {['countries','favorites','clock','compare','currency','weather'].map(id => (
            <li key={id}>
              <a href={`#${id}`} 
                 className={activeSection === id ? 'active' : ''} 
                 onClick={(e) => { e.preventDefault(); scrollToSection(id); }}>
                {id.charAt(0).toUpperCase() + id.slice(1)}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* DARK OVERLAY FOR MOBILE MENU */}
      <div 
        className={`overlay ${mobileMenuOpen ? 'active' : ''}`} 
        onClick={() => setMobileMenuOpen(false)}
      ></div>

      {/* DESKTOP NAVBAR */}
      <nav className="home-nav">
        <div className="logo" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
          WorldIQ
        </div>
        <div className="nav-links desktop-menu">
          {['countries','favorites','clock','compare','currency','weather'].map(id => (
            <button 
              key={id} 
              className={`nav-link ${activeSection === id ? 'nav-link--active' : ''}`} 
              onClick={() => scrollToSection(id)}
            >
              {id.charAt(0).toUpperCase() + id.slice(1)}
            </button>
          ))}
        </div>
      </nav>

      {/* COUNTRIES CAROUSEL SECTION */}
      <section id="countries" className="home-section countries-carousel">
        <h1 className="large-heading">Country Collections</h1>

        <div className="carousel-container">
          {loading ? (
            <div className="loading-state">
               <div className="spinner"></div>
               <p>Fetching World Data...</p>
            </div>
          ) : (
            <div className="carousel">
              {/* RENDER ALL CARDS IN THE DOM */}
              <div className="cards-container">
                {countries.map((country, index) => {
                  const posClass = getPositionClass(index, activeIndex, countries.length);
                  
                  return (
                    <div 
                      key={country.cca3}
                      className={`carousel-card ${posClass}`} 
                      onClick={() => navigate(`/country/${country.name?.common}`)}
                    >
                      <img 
                        src={country.flags?.svg || country.flags?.png} 
                        alt={country.name?.common} 
                        loading="lazy" 
                      />
                      <div className="card-overlay">
                        <h3>{country.name?.common}</h3>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* HIDDEN SWIPER FOR NAVIGATION ONLY */}
              <Swiper
                ref={swiperRef}
                modules={[Navigation, Autoplay]}
                slidesPerView={1}
                centeredSlides={true}
                loop={true}
                speed={800}
                autoplay={{ delay: 3500, disableOnInteraction: false }}
                onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
                className="carousel-swiper-hidden"
              >
                {countries.map((country) => (
                  <SwiperSlide key={`swiper-${country.cca3}`}>
                    <div></div>
                  </SwiperSlide>
                ))}
              </Swiper>

              {/* ARROW BUTTONS */}
              <button className="nav-btn left" onClick={handlePrev}>‹</button>
              <button className="nav-btn right" onClick={handleNext}>›</button>
            </div>
          )}
        </div>

        <div className="view-more-section">
          <p className="view-more-text">Explore detailed information about countries</p>
          <button className="view-more-btn" onClick={() => navigate('/countries')}>
            View All Countries
          </button>
        </div>
      </section>

      {/* FAVORITES SECTION */}
<section id="favorites" className="home-section favorites-section">

  <div className="favorites-content">

    {/* LEFT SIDE TEXT */}
    <div className="favorites-text">
      <h1 className="large-heading">Your Favorite Countries</h1>

      <p className="favorites-desc">
        Save countries you love and quickly access their weather,
        currency, and real-time information anytime.  
        WorldIQ keeps your personal world dashboard ready.
      </p>

      <button
        className="main-btn"
        onClick={() => navigate('/favorites')}
      >
        Open Favorites
      </button>
    </div>

    {/* RIGHT SIDE IMAGE */}
    <div className="favorites-image">
      <img src={worldGlobe} alt="World Globe" />
    </div>

  </div>

</section>


{/* CLOCK SECTION */}
<section id="clock" className="home-section clock-section">

  <div className="clock-content">

    {/* LEFT SIDE ANALOG CLOCK */}
    <div className="analog-clock">
      <div className="dial">

        <div
          className="hand hour"
          style={{ transform: `rotate(${hours * 30 + minutes * 0.5}deg)` }}
        />

        <div
          className="hand minute"
          style={{ transform: `rotate(${minutes * 6}deg)` }}
        />

        <div
          className="hand second"
          style={{ transform: `rotate(${seconds * 6}deg)` }}
        />

        <div className="center-dot"></div>

      </div>
    </div>

    {/* RIGHT SIDE TEXT */}
    <div className="clock-text">
      <h1 className="large-heading">World Clock</h1>

      <p className="clock-desc">
        Track time across different countries instantly.  
        WorldIQ lets you monitor global time zones and stay synchronized
        with international locations in real-time.
      </p>

      <div className="indian-clock-display">{indianTime}</div>

      <button className="main-btn" onClick={() => navigate('/clock')}>
        Open Clock
      </button>
    </div>

  </div>

</section>


{/* COMPARE SECTION */}
<section id="compare" className="home-section compare-section">

  <div className="compare-content">

    {/* LEFT TEXT */}
    <div className="compare-text">
      <h1 className="large-heading">Compare Countries</h1>

      <p className="compare-desc">
        Analyze countries side-by-side and explore differences in
        population, currency, region, and economic indicators.
        WorldIQ helps you understand global data in a simple,
        visual and interactive way.
      </p>

      <button
        className="main-btn"
        onClick={() => navigate('/compare')}
      >
        Start Comparing
      </button>
    </div>

    {/* RIGHT IMAGE */}
    <div className="compare-image">
      <img src={compareMap} alt="Compare Countries Map" />
    </div>

  </div>

</section>


{/* CURRENCY SECTION */}
<section id="currency" className="home-section currency-section">

  <div className="currency-content">

    {/* LEFT IMAGE */}
    <div className="currency-image">
      <img src={currencyImg} alt="Currency Converter Illustration" />
    </div>

    {/* RIGHT TEXT */}
    <div className="currency-text">
      <h1 className="large-heading">Currency Converter</h1>

      <p className="currency-desc">
        Instantly convert currencies between countries using live exchange
        rates. WorldIQ provides fast and reliable conversions to help you
        understand international prices and economic differences easily.
      </p>

      <button
        className="main-btn"
        onClick={() => navigate('/currency')}
      >
        Open Converter
      </button>
    </div>

  </div>

</section>


{/* WEATHER SECTION */}
<section id="weather" className="home-section weather-section">

  <div className="weather-content">

    {/* LEFT TEXT */}
    <div className="weather-text">
      <h1 className="large-heading">Live Weather</h1>

      <p className="weather-desc">
        Get real-time weather updates for any country in the world.
        WorldIQ provides temperature, conditions, and atmospheric
        information instantly so you always stay prepared before
        planning travel or comparing locations.
      </p>

      <button
        className="main-btn"
        onClick={() => navigate('/weather')}
      >
        Check Weather
      </button>
    </div>

    {/* RIGHT IMAGE */}
    <div className="weather-image">
      <img src={weatherImg} alt="Weather Illustration" />
    </div>

  </div>

</section>


    </div>
  );
};

export default Home;