import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import axios from '../utils/axios';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import './Row.css';

const Row = ({ title, fetchUrl, isLargeRow }) => {
  const [movies, setMovies] = useState([]);
  const rowRef = useRef(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const request = await axios.get(fetchUrl);
        setMovies(request.data.results);
      } catch (error) {
        console.error("Error fetching row data:", error);
      }
    };
    fetchData();
  }, [fetchUrl]);

  const scroll = (direction) => {
    if (rowRef.current) {
      const { scrollLeft, clientWidth } = rowRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      rowRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <div className="row">
      <h2>{title}</h2>
      
      <div className="row-wrapper">
        <div className="slider-arrow left" onClick={() => scroll('left')}>
          <FaChevronLeft />
        </div>
        
        <div className="row-posters" ref={rowRef}>
          {movies.map((movie) => {
            if ((isLargeRow && !movie.poster_path) || (!isLargeRow && !movie.backdrop_path)) {
              return null;
            }
            
            return (
              <Link key={movie.id} to={`/movie/${movie.id}`}>
                <img
                  className={`row-poster ${isLargeRow ? 'row-posterLarge' : ''}`}
                  src={`https://image.tmdb.org/t/p/w500${
                    isLargeRow ? movie.poster_path : movie.backdrop_path
                  }`}
                  alt={movie.name || movie.title}
                />
              </Link>
            );
          })}
        </div>
        
        <div className="slider-arrow right" onClick={() => scroll('right')}>
          <FaChevronRight />
        </div>
      </div>
    </div>
  );
};

export default Row;
