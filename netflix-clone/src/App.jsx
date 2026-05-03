import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import MovieDetails from './pages/MovieDetails';
import Category from './pages/Category';
import Account from './pages/Account';
import Search from './pages/Search';
import { GlobalProvider } from './context/GlobalContext';
import './App.css';

function App() {
  return (
    <GlobalProvider>
      <Router>
        <div className="app">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/movie/:id" element={<MovieDetails />} />
            <Route path="/category/:type" element={<Category />} />
            <Route path="/account" element={<Account />} />
            <Route path="/search" element={<Search />} />
          </Routes>
        </div>
      </Router>
    </GlobalProvider>
  );
}

export default App;
