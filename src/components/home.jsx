import React, { useState } from 'react';
import './homepage.css';
import { MapPin, Mountain, Camera, Heart, Star, Calendar } from 'lucide-react';

export default function NepalTourism() {
  const [liked, setLiked] = useState({});

  const destinations = [
    {
      id: 1,
      name: "Kathmandu",
      description: "The cultural heart of Nepal, filled with ancient temples, UNESCO sites, and vibrant city life.",
      image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800&q=80",
      highlights: ["Swayambhunath", "Durbar Square", "Boudhanath"],
      bestTime: "Oct-Nov, Mar-Apr",
      rating: 4.8
    },
    {
      id: 2,
      name: "Pokhara",
      description: "Adventure capital with stunning lakes, Machhapuchhre views, and paragliding.",
      image: "https://images.unsplash.com/photo-1605640840605-14ac1855827b?w=800&q=80",
      highlights: ["Phewa Lake", "Paragliding", "Peace Pagoda"],
      bestTime: "Oct-Dec, Mar-May",
      rating: 4.9
    },
    {
      id: 3,
      name: "Lumbini",
      description: "Birthplace of Lord Buddha and a peaceful UNESCO spiritual site.",
      image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&q=80",
      highlights: ["Maya Devi Temple", "Ashoka Pillar", "Monasteries"],
      bestTime: "Oct-Mar",
      rating: 4.7
    },
    {
      id: 4,
      name: "Mustang",
      description: "The mystical forbidden kingdom with desert landscapes and Tibetan culture.",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
      highlights: ["Lo Manthang", "Sky Caves", "Kagbeni"],
      bestTime: "Mar-Nov",
      rating: 4.9
    }
  ];

  const toggleLike = (id) => {
    setLiked(prev => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="site-wrapper">

      {/* HERO SECTION */}
      <header className="hero-section">
        <div className="hero-overlay">
          <Mountain className="hero-icon" />
          <h1 className="hero-title">Explore Nepal</h1>
          <p className="hero-subtitle">
            Discover mountains, culture, spirituality, and breathtaking landscapes.
          </p>

          <div className="hero-buttons">
            <button className="primary-btn">Plan Your Trip</button>
            <button className="glass-btn">Watch Video</button>
          </div>
        </div>
      </header>

      {/* POPULAR DESTINATIONS SECTION */}
      <section className="section-container">
        <h2 className="section-title">Popular Destinations</h2>
        <p className="section-subtitle">
          Explore Nepal’s beauty from the Himalayas to ancient cities.
        </p>

        <div className="card-grid">
          {destinations.map((place) => (
            <div key={place.id} className="place-card">
              <div className="place-image-container">
                <img src={place.image} alt={place.name} className="place-image" />

                <button className="like-btn" onClick={() => toggleLike(place.id)}>
                  <Heart className={`heart-icon ${liked[place.id] ? "liked" : ""}`} />
                </button>

                <div className="rating-badge">
                  <Star className="rating-star" />
                  {place.rating}
                </div>
              </div>

              <div className="place-content">
                <h3 className="place-name">
                  <MapPin className="place-pin" /> {place.name}
                </h3>

                <p className="place-desc">{place.description}</p>

                <div className="best-time">
                  <Calendar className="calendar-icon" />
                  Best Time: {place.bestTime}
                </div>

                <div className="tag-container">
                  {place.highlights.slice(0, 2).map((tag, idx) => (
                    <span className="tag" key={idx}>{tag}</span>
                  ))}
                </div>

                <button className="explore-btn">
                  <Camera className="explore-icon" /> Explore More
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <p>© 2025 Explore Nepal — Designed with ❤️</p>
      </footer>
    </div>
  );
}
