import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from '../utils/axios';
import requests from '../utils/requests';
import { FaPlay, FaPlus, FaCheck, FaThumbsUp, FaArrowLeft, FaTimes } from 'react-icons/fa';
import { GlobalContext } from '../context/GlobalContext';
import { useContext } from 'react';
import './MovieDetails.css';

const MovieDetails = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showTrailer, setShowTrailer] = useState(false);
  const [trailerUrl, setTrailerUrl] = useState('');
  const [matchPercentage, setMatchPercentage] = useState(90);
  
  const { myList, addToList, removeFromList } = useContext(GlobalContext);

  useEffect(() => {
    setMatchPercentage(Math.floor(Math.random() * 20 + 80));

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

  const handlePlayTrailer = async () => {
    try {
      let url = requests.fetchMovieVideos(id);
      if (movie.first_air_date) {
        url = requests.fetchTvVideos(id);
      }
      const response = await axios.get(url);
      const trailer = response.data.results.find(
        (vid) => vid.type === 'Trailer' && vid.site === 'YouTube'
      ) || response.data.results.find((vid) => vid.site === 'YouTube');
      
      if (trailer) {
        setTrailerUrl(`https://www.youtube.com/embed/${trailer.key}?autoplay=1`);
        setShowTrailer(true);
      } else {
        alert('Trailer not available for this title.');
      }
    } catch (error) {
      console.error('Error fetching trailer:', error);
      alert('Error loading trailer.');
    }
  };

  const isAdded = movie ? myList.some((item) => item.id === movie.id) : false;

  const handleListToggle = () => {
    if (isAdded) {
      removeFromList(movie.id);
    } else {
      addToList(movie);
    }
  };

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
          <span className="match">{matchPercentage}% Match</span>
          <span>{releaseYear}</span>
          <span className="age-rating">{movie.adult ? 'TV-MA' : 'TV-14'}</span>
          {seasons && <span>{seasons}</span>}
          <span className="hd">HD</span>
        </div>
        <p className="details-overview">{movie.overview}</p>
        
        <div className="details-actions">
          <button className="btn-play" onClick={handlePlayTrailer}><FaPlay /> Play</button>
          <button className="btn-circle" onClick={handleListToggle}>
            {isAdded ? <FaCheck /> : <FaPlus />}
          </button>
          <button className="btn-circle"><FaThumbsUp /></button>
        </div>
      </div>

      {showTrailer && (
        <div className="trailer-modal">
          <div className="trailer-modal-content">
            <button className="trailer-close" onClick={() => setShowTrailer(false)}>
              <FaTimes />
            </button>
            <iframe
              width="100%"
              height="100%"
              src={trailerUrl}
              title="Trailer"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}
    </div>
  );
};

export default MovieDetails;
