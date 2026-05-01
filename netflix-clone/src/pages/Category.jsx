import React from 'react';
import { useParams } from 'react-router-dom';
import Row from '../components/Row';
import requests from '../utils/requests';

const Category = () => {
  const { type } = useParams();

  // Create a mapping of route type to a list of rows to display
  const renderContent = () => {
    switch (type) {
      case 'tv':
        return (
          <>
            <h1 className="category-title">TV Shows</h1>
            <Row title="NETFLIX ORIGINALS" fetchUrl={requests.fetchNetflixOriginals} isLargeRow />
            <Row title="Trending TV" fetchUrl={requests.fetchTrending} />
          </>
        );
      case 'movies':
        return (
          <>
            <h1 className="category-title">Movies</h1>
            <Row title="Top Rated" fetchUrl={requests.fetchTopRated} isLargeRow />
            <Row title="Action Movies" fetchUrl={requests.fetchActionMovies} />
            <Row title="Comedy Movies" fetchUrl={requests.fetchComedyMovies} />
            <Row title="Horror Movies" fetchUrl={requests.fetchHorrorMovies} />
            <Row title="Romance Movies" fetchUrl={requests.fetchRomanceMovies} />
          </>
        );
      case 'popular':
        return (
          <>
            <h1 className="category-title">New & Popular</h1>
            <Row title="Trending Now" fetchUrl={requests.fetchTrending} isLargeRow />
            <Row title="Top Rated" fetchUrl={requests.fetchTopRated} />
          </>
        );
      case 'list':
        return (
          <>
            <h1 className="category-title">My List</h1>
            <div style={{ padding: '20px 4%', color: '#999' }}>
              Your list is currently empty. Add movies and TV shows to see them here!
            </div>
          </>
        );
      default:
        return <h1 className="category-title">Category not found</h1>;
    }
  };

  return (
    <div className="category-page" style={{ paddingTop: '100px', minHeight: '100vh' }}>
      <style>{`
        .category-title {
          margin-left: 4%;
          margin-bottom: 2rem;
          font-size: 2.5rem;
          color: white;
        }
      `}</style>
      {renderContent()}
    </div>
  );
};

export default Category;
