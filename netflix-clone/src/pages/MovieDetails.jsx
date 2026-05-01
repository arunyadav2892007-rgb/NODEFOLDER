import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from '../utils/axios';
import requests from '../utils/requests';
import { FaPlay, FaPlus, FaThumbsUp, FaArrowLeft } from 'react-icons/fa';
import './MovieDetails.css';

const MovieDetails = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        // Try to fetch as a movie first
        const request = await axios.get(requests.fetchMovieDetails(id));
        setMovie(request.data);
      } catch (error) {
        // If it fails (e.g. 404 because it's a TV show), try fetching as a TV show
        try {
          const tvRequest = await axios.get(requests.fetchTvDetails(id));
          setMovie(tvRequest.data);
        } catch (tvError) {
          console.error("Error fetching details:", tvError);
        }
      } finally {
        setLoading(false);
      }
    };
    fetchMovie();
  }, [id]);

  if (loading) {
    return <div className="loader">Loading...</div>;
  }

  if (!movie) {
    return <div className="loader">Details not found</div>;
  }

  const imageUrl = `https://image.tmdb.org/t/p/original${movie.backdrop_path || movie.poster_path}`;
  const releaseYear = movie.release_date ? movie.release_date.substring(0, 4) : movie.first_air_date ? movie.first_air_date.substring(0, 4) : '';
  const seasons = movie.number_of_seasons ? `${movie.number_of_seasons} Season${movie.number_of_seasons > 1 ? 's' : ''}` : '';

  return (
    <div className="movie-details" style={{
      backgroundImage: `linear-gradient(to right, rgba(17,17,17,0.9) 20%, rgba(17,17,17,0.4) 100%), url("${imageUrl}")`
    }}>
      <div className="details-content">
        <Link to="/" className="back-btn">
          <FaArrowLeft /> Back to Browse
        </Link>
        <h1 className="details-title">{movie.title || movie.name || movie.original_name}</h1>
        <div className="details-meta">
          <span className="match">{Math.floor(Math.random() * 20 + 80)}% Match</span>
          <span>{releaseYear}</span>
          <span className="age-rating">{movie.adult ? 'TV-MA' : 'TV-14'}</span>
          {seasons && <span>{seasons}</span>}
          <span className="hd">HD</span>
        </div>
        <p className="details-overview">{movie.overview}</p>
        
        <div className="details-actions">
          <button className="btn-play"><FaPlay /> Play</button>
          <button className="btn-circle"><FaPlus /></button>
          <button className="btn-circle"><FaThumbsUp /></button>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;
