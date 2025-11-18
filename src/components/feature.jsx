import { motion } from "framer-motion";

export default function NepalDestinations() {
  const destinations = [
    {
      name: "Kathmandu Valley",
      description: "The capital city rich in ancient temples, palaces, and vibrant culture. Explore Durbar Squares, Swayambhunath, and Pashupatinath.",
      icon: "🏛️",
      color: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
      highlights: ["UNESCO Sites", "Ancient Temples", "Rich Culture"]
    },
    {
      name: "Pokhara",
      description: "Nepal's adventure capital with stunning lake views, paragliding, and gateway to Annapurna treks. Phewa Lake offers serene boat rides.",
      icon: "🏔️",
      color: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
      highlights: ["Adventure Sports", "Lake Views", "Mountain Gateway"]
    },
    {
      name: "Chitwan National Park",
      description: "Experience wildlife safari in Nepal's first national park. Spot rhinos, tigers, elephants, and exotic birds in their natural habitat.",
      icon: "🐘",
      color: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
      highlights: ["Wildlife Safari", "Jungle Activities", "Nature Tours"]
    },
    {
      name: "Lumbini",
      description: "The birthplace of Lord Buddha and a UNESCO World Heritage Site. Sacred pilgrimage destination with monasteries from around the world.",
      icon: "🕉️",
      color: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
      highlights: ["Sacred Site", "Peace & Meditation", "Historical"]
    },
    {
      name: "Everest Region",
      description: "Home to Mount Everest, the world's highest peak. Trek through Sherpa villages, visit monasteries, and experience Himalayan majesty.",
      icon: "⛰️",
      color: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      highlights: ["Mt. Everest", "Trekking", "Sherpa Culture"]
    },
    {
      name: "Bandipur",
      description: "A preserved hilltop village with Newari culture, stunning mountain views, and traditional architecture. Perfect for cultural immersion.",
      icon: "🏘️",
      color: "linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)",
      highlights: ["Cultural Village", "Mountain Views", "Traditional Life"]
    }
  ];

  return (
    <div style={{ 
      minHeight: "100vh", 
      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      padding: "80px 20px"
    }}>
      <div className="container">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-5"
        >
          <h1 className="display-4 fw-bold text-white mb-3">
            Discover Nepal 🇳🇵
          </h1>
          <p className="lead text-white-50" style={{ maxWidth: "700px", margin: "0 auto" }}>
            From the highest peaks to ancient temples, explore the incredible diversity of Nepal's landscapes and culture
          </p>
        </motion.div>

        {/* Destinations Grid */}
        <div className="row g-4 mt-4">
          {destinations.map((dest, i) => (
            <div key={i} className="col-12 col-md-6 col-lg-4">
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                whileHover={{ y: -10, transition: { duration: 0.2 } }}
              >
                <div 
                  className="card h-100 border-0 shadow-lg"
                  style={{
                    borderRadius: "20px",
                    overflow: "hidden",
                    background: "rgba(255, 255, 255, 0.95)",
                    backdropFilter: "blur(10px)"
                  }}
                >
                  {/* Gradient Header */}
                  <div 
                    style={{
                      background: dest.color,
                      height: "8px"
                    }}
                  />
                  
                  <div className="card-body p-4">
                    {/* Icon */}
                    <div 
                      className="d-flex align-items-center justify-content-center mb-3"
                      style={{
                        width: "70px",
                        height: "70px",
                        borderRadius: "50%",
                        background: dest.color,
                        fontSize: "2rem",
                        boxShadow: "0 10px 25px rgba(0,0,0,0.1)"
                      }}
                    >
                      {dest.icon}
                    </div>

                    {/* Name */}
                    <h3 className="h4 fw-bold mb-3" style={{ color: "#2d3748" }}>
                      {dest.name}
                    </h3>

                    {/* Description */}
                    <p className="text-muted mb-3" style={{ lineHeight: "1.7", fontSize: "0.95rem" }}>
                      {dest.description}
                    </p>

                    {/* Highlights */}
                    <div className="d-flex flex-wrap gap-2">
                      {dest.highlights.map((highlight, idx) => (
                        <span 
                          key={idx}
                          className="badge"
                          style={{
                            background: dest.color,
                            color: "white",
                            padding: "6px 12px",
                            borderRadius: "20px",
                            fontSize: "0.75rem",
                            fontWeight: "500"
                          }}
                        >
                          {highlight}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Hover Effect Overlay */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    style={{
                      position: "absolute",
                      bottom: 0,
                      left: 0,
                      right: 0,
                      height: "4px",
                      background: dest.color
                    }}
                  />
                </div>
              </motion.div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="text-center mt-5 pt-4"
        >
          <button 
            className="btn btn-light btn-lg px-5 py-3 fw-bold shadow-lg"
            style={{
              borderRadius: "50px",
              fontSize: "1.1rem",
              border: "none"
            }}
          >
            Plan Your Trip to Nepal
          </button>
        </motion.div>
      </div>
    </div>
  );
}