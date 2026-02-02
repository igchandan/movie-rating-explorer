import { useState } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css'; // Bootstrap CSS Import
import './App.css'; // Thoda custom CSS abhi bhi chahiye hoga

// --- Components ---

const Header = () => (
  <nav className="navbar navbar-expand-lg navbar-dark bg-dark fixed-top shadow">
    <div className="container">
      <a className="navbar-brand fw-bold text-warning" href="#">🎬 IMDB Top 100</a>
      <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
        <span className="navbar-toggler-icon"></span>
      </button>
      <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
        <ul className="navbar-nav">
          <li className="nav-item"><a className="nav-link active" href="#home">Home</a></li>
          <li className="nav-item"><a className="nav-link" href="#about">About</a></li>
          <li className="nav-item"><a className="nav-link" href="#contact">Contact</a></li>
        </ul>
      </div>
    </div>
  </nav>
);

const Hero = () => (
  <div className="hero-section text-center text-white d-flex align-items-center justify-content-center" id="home">
    <div className="container">
      <h1 className="display-3 fw-bold">Cinema's Greatest Hits</h1>
      <p className="lead">Discover the masterpieces that defined generations.</p>
    </div>
  </div>
);

const About = () => (
  <div className="container my-5 text-center" id="about">
    <div className="row justify-content-center">
      <div className="col-md-8">
        <h2 className="text-warning mb-3">About IMDB Top 100</h2>
        <p className="text-secondary">
          The IMDb Top 100 is a definitive list of the highest-rated movies of all time, 
          voted by millions of movie lovers worldwide. From timeless classics to modern masterpieces, 
          this collection represents the pinnacle of storytelling.
        </p>
      </div>
    </div>
  </div>
);

const Footer = () => (
  <footer className="bg-dark text-white text-center py-4 mt-5">
    <div className="container">
      <p className="mb-0">&copy; 2024 Project 2. All rights reserved.</p>
      <small className="text-muted">Made with ❤️ using React & Bootstrap</small>
    </div>
  </footer>
);

// --- Main App Component ---

function App() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isListVisible, setIsListVisible] = useState(false);

  const fetchMovies = async () => {
    setLoading(true);
    setError(null);
    setIsListVisible(true);

    const options = {
      method: 'GET',
      url: 'https://imdb-top-100-movies.p.rapidapi.com/',
      headers: {
        'x-rapidapi-key': '107f068ac4mshf23b096325c2589p17166ajsn9bdf3c6a8aaf',
        'x-rapidapi-host': 'imdb-top-100-movies.p.rapidapi.com'
      }
    };

    try {
      const response = await axios.request(options);
      setMovies(response.data); 
    } catch (err) {
      console.error(err);
      setError("Failed to fetch movies. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-black min-vh-100 text-light pt-5">
      <Header />
      <Hero />
      <About />

      {/* Button Section */}
      <div className="container text-center mb-5">
        {!isListVisible && (
          <button className="btn btn-warning btn-lg fw-bold px-5" onClick={fetchMovies}>
            Get Top 100 Movies List
          </button>
        )}
      </div>

      {/* Movie List Section */}
      <div className="container">
        {loading && (
          <div className="text-center my-5">
            <div className="spinner-border text-warning" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="mt-2">Loading Masterpieces...</p>
          </div>
        )}
        
        {error && <div className="alert alert-danger text-center" role="alert">{error}</div>}

        {movies.length > 0 && (
          <div className="row g-4">
            {movies.map((movie) => (
              // Responsive Columns: Mobile (12), Tablet (6), Desktop (3)
              <div key={movie.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
                <div className="card h-100 bg-dark text-white border-secondary shadow-sm movie-card">
                  <div className="position-relative">
                    <img src={movie.image} className="card-img-top" alt={movie.title} style={{height: '350px', objectFit: 'cover'}} />
                    <span className="position-absolute top-0 start-0 badge bg-warning text-dark m-2">
                      Rank #{movie.rank}
                    </span>
                  </div>
                  <div className="card-body d-flex flex-column">
                    <h5 className="card-title text-truncate" title={movie.title}>{movie.title}</h5>
                    <div className="d-flex justify-content-between mb-2 small text-muted">
                      <span>{movie.year}</span>
                      <span className="text-warning">⭐ {movie.rating}</span>
                    </div>
                    <p className="card-text small text-secondary flex-grow-1">
                      {movie.description?.substring(0, 60)}...
                    </p>
                    <a href={movie.imdb_link} target="_blank" rel="noreferrer" className="btn btn-outline-warning btn-sm mt-auto w-100">
                      View on IMDB
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}

export default App;