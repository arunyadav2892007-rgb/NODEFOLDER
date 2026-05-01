import React, { useState, useEffect } from 'react';
import axios from '../utils/axios';
import requests from '../utils/requests';
import { FaPlay, FaInfoCircle } from 'react-icons/fa';
import './Hero.css';

const Hero = () => {
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const request = await axios.get(requests.fetchNetflixOriginals);
        const results = request.data.results;
        setMovie(results[Math.floor(Math.random() * results.length)]);
      } catch (error) {
        console.error("Error fetching hero movie:", error);
      }
    };
    fetchData();
  }, []);

  if (!movie) {
    return <header className="hero-skeleton"></header>;
  }

  const imageUrl = `https://image.tmdb.org/t/p/original${movie?.backdrop_path}`;

  // Helper to truncate long descriptions
  const truncate = (str, n) => {
    return str?.length > n ? str.substr(0, n - 1) + "..." : str;
  };

  return (
    <header 
      className="hero"
      style={{
        backgroundImage: `url("${imageUrl}")`,
        backgroundSize: 'cover',
        backgroundPosition: 'center center',
      }}
    >
      <div className="hero-contents">
        <h1 className="hero-title">
          {movie?.title || movie?.name || movie?.original_name}
        </h1>
        
        <div className="hero-buttons">
          <button className="hero-btn play-btn">
            <FaPlay className="btn-icon" /> Play
          </button>
          <button className="hero-btn info-btn">
            <FaInfoCircle className="btn-icon" /> More Info
          </button>
        </div>
        
        <p className="hero-description">
          {truncate(movie?.overview, 150)}
        </p>
      </div>
      
      <div className="hero-fadeBottom" />
    </header>
  );
};

export default Hero;
