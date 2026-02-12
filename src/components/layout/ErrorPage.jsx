import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Globe } from 'lucide-react'; // Using lucide-react for a consistent icon look
import './ErrorPage.css';

const ErrorPage = () => {
  const navigate = useNavigate();

  return (
    <div className="error-container">
      <div className="error-content">
        <div className="icon-wrapper">
          <Globe size={100} strokeWidth={1} className="floating-globe" />
          <h1 className="error-code">404</h1>
        </div>
        <h2>Lost in Space?</h2>
        <p>
          The page or country you are looking for has drifted off the map. 
          Don't worry, even the best explorers lose their way sometimes.
        </p>
        <button className="home-btn" onClick={() => navigate('/')}>
          Return to Base Camp
        </button>
      </div>
    </div>
  );
};

export default ErrorPage;