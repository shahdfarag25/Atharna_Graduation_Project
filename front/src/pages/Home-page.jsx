import React , {useEffect , useState} from 'react';
import '../styles/HomePage.css';
import Navbar from '../components/Navbar';
import { useNavigate } from 'react-router-dom';
import MuseumCard from "../components/MuseumCard";
import CreatePost from '../components/CreatePost';
import axios from 'axios';


function HomePage() {
  const x = useNavigate();
  const [user, setUser] = useState(null);
  
  useEffect(() => {
    const handleStorageChange = () => {
      setUser(localStorage.getItem("user") ? JSON.parse(localStorage.getItem("user")) : null);
    };


    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  const handleNavigation = (path) => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      x(path);
    } else {
      x("/signin");
    }
  };

//to handle cards viewd in  pageee
const [visibleMuseums, setVisibleMuseums] = useState([]);

useEffect(() => {
  const fetchMuseums = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('http://localhost:5000/museum/all', {
        headers: token ? { 'Authorization': `Bearer ${token}` } : {}
      });

      if (response.data.length > 0) {
        const shuffled = [...response.data].sort(() => 0.5 - Math.random());
        setVisibleMuseums(shuffled.slice(0, 3));
      }
    } catch (err) {
      console.error('Failed to fetch museums:', err);
    }
  };

  fetchMuseums();

  const interval = setInterval(() => {
    fetchMuseums();
  }, 5000); //set timee

  return () => clearInterval(interval);
}, []);

const formatGovernorateName = (enumValue) => {
  if (!enumValue) return '';
  return enumValue
    .toLowerCase()
    .split('_')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};


  return (
    <div className="home-page">
      <Navbar />
      
      <section className="hero-section">
        <div className="hero-content">
          <h1>Welcome to Ancient Egypt</h1>
          <p>Explore the wonders of the ancient world through our museum collections, games, and more!</p>
          <button className="cta-button" onClick={() => handleNavigation("/museums")}>Start Exploring</button>
        </div>
      </section>

      <section className="about-section">
        <CreatePost />
        <section className="featured-museums">
          <h2>Featured Museums</h2>
      <div className="museum-cards-container">
        {visibleMuseums.map((museum) => (
          <MuseumCard 
            key={museum.id} 
            museum={{
              ...museum,
              governorate: formatGovernorateName(museum.location),
              type: museum.type.replace(/_/g, ' ')
            }} 
          />
        ))}
      </div>
        </section>

        <h2>About Ancient Egypt</h2>
        <p>Learn about the rich history of one of the world’s greatest civilizations. Ancient Egypt's influence on art, science, and culture continues to be felt today.</p>
      </section>

      <section className="featured-content">
        <div className="card">
          <h3>Museums</h3>
          <p>Explore collections of ancient Egyptian artifacts.</p>
          <button className="cta-button" onClick={() => x("/museums")}>Visit Museums</button>
        </div>
        <div className="card">
          <h3>Games</h3>
          <p>Test your knowledge through fun games.</p>
          <button className="cta-button" onClick={() => handleNavigation("/games")}>Play Now</button>
        </div>
        <div className="card">
          <h3>Suggest Place</h3>
          <p>Get in touch with more information.</p>
          <button className="cta-button" onClick={() => handleNavigation("/chatbot")}>Chat Us</button>
        </div>
      </section>

      <footer className="footer">
        <p>&copy; 2025 Ancient Egypt Exploration. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default HomePage;
