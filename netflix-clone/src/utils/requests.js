const API_KEY = '0e77ce2e06d87cd769d7774ce744a941';

const requests = {
  fetchTrending: `/trending/all/week?api_key=${API_KEY}&language=en-US`,
  fetchNetflixOriginals: `/discover/tv?api_key=${API_KEY}&with_networks=213`,
  fetchTopRated: `/movie/top_rated?api_key=${API_KEY}&language=en-US`,
  fetchActionMovies: `/discover/movie?api_key=${API_KEY}&with_genres=28`,
  fetchComedyMovies: `/discover/movie?api_key=${API_KEY}&with_genres=35`,
  fetchHorrorMovies: `/discover/movie?api_key=${API_KEY}&with_genres=27`,
  fetchRomanceMovies: `/discover/movie?api_key=${API_KEY}&with_genres=10749`,
  fetchDocumentaries: `/discover/movie?api_key=${API_KEY}&with_genres=99`,
  fetchMovieDetails: (id) => `/movie/${id}?api_key=${API_KEY}&language=en-US`,
  fetchTvDetails: (id) => `/tv/${id}?api_key=${API_KEY}&language=en-US`,
  fetchSearch: (query) => `/search/multi?api_key=${API_KEY}&language=en-US&query=${query}`,
  fetchMovieVideos: (id) => `/movie/${id}/videos?api_key=${API_KEY}&language=en-US`,
  fetchTvVideos: (id) => `/tv/${id}/videos?api_key=${API_KEY}&language=en-US`
};

export default requests;
