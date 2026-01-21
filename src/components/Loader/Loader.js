import React, { useState, useEffect } from 'react';
import './Loader.css';

const Loader = ({ finished }) => {
  const [percent, setPercent] = useState(0);

  // Counter Logic
  useEffect(() => {
    if (percent < 100) {
      const interval = setInterval(() => {
        setPercent(prev => prev + 1);
      }, 20); // Adjust speed here
      return () => clearInterval(interval);
    }
  }, [percent]);

  return (
    <div className={`loader-wrapper ${finished ? 'finished' : ''}`}>
      {/* Background decoration */}
      <div className="loader-bg-text">CREATIVE</div>
      
      <div className="loader-content">
        <div className="text-clip">
          <h1 className="loader-title">
            <span>PORT</span>
            <span className="accent">FOLIO</span>
          </h1>
        </div>
        
        <div className="progress-container">
          <div className="progress-bar" style={{ width: `${percent}%` }}></div>
          <span className="percent-text">{percent}%</span>
        </div>
      </div>
    </div>
  );
};

export default Loader;