import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import axios from '../utils/axios';
import requests from '../utils/requests';
import './Search.css';

const Search = () => {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const location = useLocation();
  
  // Parse query parameter
  const searchParams = new URLSearchParams(location.search);
  const query = searchParams.get('q') || '';

  useEffect(() => {
    const fetchSearchResults = async () => {
      if (!query) return;
      setLoading(true);
      try {
        const response = await axios.get(requests.fetchSearch(query));
        setResults(response.data.results);
      } catch (error) {
        console.error('Error fetching search results:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchSearchResults();
  }, [query]);

  return (
    <div className="search-page">
      <div className="search-header">
        <h1>Search Results for "{query}"</h1>
      </div>
      
      {loading ? (
        <div className="search-loading">Loading...</div>
      ) : results.length > 0 ? (
        <div className="search-grid">
          {results.map((movie) => {
            if (!movie.poster_path && !movie.backdrop_path) return null;
            return (
              <Link key={movie.id} to={`/movie/${movie.id}`} className="search-card">
                <img
                  src={`https://image.tmdb.org/t/p/w500${movie.poster_path || movie.backdrop_path}`}
                  alt={movie.title || movie.name}
                />
                <div className="search-card-info">
                  <h3>{movie.title || movie.name}</h3>
                </div>
              </Link>
            );
          })}
        </div>
      ) : (
        <div className="search-empty">
          {query ? (
            <p>No results found for "{query}".</p>
          ) : (
            <p>Please enter a search term.</p>
          )}
          <p>Try searching for a movie, TV show, or person.</p>
        </div>
      )}
    </div>
  );
};

export default Search;
