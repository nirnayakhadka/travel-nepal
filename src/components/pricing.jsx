import { useState } from "react";
import { motion } from "framer-motion";

export default function PricingPage() {
  const [selectedDestination, setSelectedDestination] = useState("kathmandu");

  const pricingData = {
    kathmandu: {
      name: "Kathmandu Valley",
      icon: "🏛️",
      color: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
      activities: [
        { name: "Pashupatinath Temple Entry", price: "NPR 1,000", duration: "2-3 hours" },
        { name: "Swayambhunath (Monkey Temple)", price: "NPR 200", duration: "1-2 hours" },
        { name: "Boudhanath Stupa Entry", price: "NPR 400", duration: "1-2 hours" },
        { name: "Kathmandu Durbar Square", price: "NPR 1,000", duration: "2-3 hours" },
        { name: "City Sightseeing Tour (Private)", price: "NPR 3,000-5,000", duration: "Full day" },
        { name: "Thamel Shopping & Dining", price: "NPR 1,500-3,000", duration: "Evening" }
      ],
      accommodation: [
        { type: "Budget Hotel", price: "NPR 1,000-2,000/night" },
        { type: "Mid-range Hotel", price: "NPR 3,000-6,000/night" },
        { type: "Luxury Hotel", price: "NPR 10,000+/night" }
      ],
      transportation: [
        { type: "Local Bus", price: "NPR 20-50" },
        { type: "Taxi (per km)", price: "NPR 50-70" },
        { type: "Airport Transfer", price: "NPR 500-1,000" }
      ]
    },
    pokhara: {
      name: "Pokhara",
      icon: "🏔️",
      color: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
      activities: [
        { name: "Paragliding", price: "NPR 8,000-12,000", duration: "30 mins" },
        { name: "Phewa Lake Boating", price: "NPR 500-800", duration: "1 hour" },
        { name: "Sarangkot Sunrise Tour", price: "NPR 1,500-2,500", duration: "3-4 hours" },
        { name: "World Peace Pagoda Visit", price: "Free", duration: "2-3 hours" },
        { name: "Ultralight Flight", price: "NPR 15,000-20,000", duration: "30 mins" },
        { name: "Zip-lining", price: "NPR 8,000-10,000", duration: "2 hours" }
      ],
      accommodation: [
        { type: "Lakeside Guesthouse", price: "NPR 1,500-3,000/night" },
        { type: "Mid-range Hotel", price: "NPR 4,000-7,000/night" },
        { type: "Luxury Resort", price: "NPR 12,000+/night" }
      ],
      transportation: [
        { type: "Local Bus", price: "NPR 20-30" },
        { type: "Taxi (Lakeside area)", price: "NPR 300-500" },
        { type: "Bike Rental", price: "NPR 500-800/day" }
      ]
    },
    chitwan: {
      name: "Chitwan National Park",
      icon: "🐘",
      color: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
      activities: [
        { name: "Jungle Safari (Jeep)", price: "NPR 2,500-4,000", duration: "3-4 hours" },
        { name: "Elephant Breeding Center Visit", price: "NPR 500", duration: "1-2 hours" },
        { name: "Canoe Ride", price: "NPR 1,000-1,500", duration: "1 hour" },
        { name: "Bird Watching Tour", price: "NPR 1,500-2,000", duration: "2-3 hours" },
        { name: "Tharu Cultural Dance", price: "NPR 300-500", duration: "1 hour" },
        { name: "Full Package (2N/3D)", price: "NPR 12,000-20,000", duration: "3 days" }
      ],
      accommodation: [
        { type: "Budget Lodge", price: "NPR 1,000-2,000/night" },
        { type: "Standard Resort", price: "NPR 3,500-6,000/night" },
        { type: "Luxury Jungle Resort", price: "NPR 15,000+/night" }
      ],
      transportation: [
        { type: "Bus from Kathmandu", price: "NPR 500-800" },
        { type: "Private Car", price: "NPR 8,000-12,000" },
        { type: "Local Jeep Transfer", price: "NPR 500-1,000" }
      ]
    },
    everest: {
      name: "Everest Region",
      icon: "⛰️",
      color: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      activities: [
        { name: "Everest Base Camp Trek (12-14 days)", price: "USD 1,200-2,000", duration: "14 days" },
        { name: "Everest View Hotel Helicopter Tour", price: "USD 1,000-1,500", duration: "4 hours" },
        { name: "Lukla Flight (Round Trip)", price: "USD 350-400", duration: "30 mins" },
        { name: "TIMS & Permits", price: "NPR 3,000-5,000", duration: "N/A" },
        { name: "Porter Service", price: "USD 20-25/day", duration: "Per day" },
        { name: "Guide Service", price: "USD 30-40/day", duration: "Per day" }
      ],
      accommodation: [
        { type: "Tea House (Basic)", price: "USD 5-10/night" },
        { type: "Tea House (Better)", price: "USD 15-25/night" },
        { type: "Namche Bazaar Lodge", price: "USD 30-50/night" }
      ],
      transportation: [
        { type: "Kathmandu to Lukla Flight", price: "USD 175-200 (one way)" },
        { type: "Helicopter Charter", price: "USD 3,500-5,000 (full)" },
        { type: "Kathmandu Transfer", price: "NPR 1,000-1,500" }
      ]
    },
    lumbini: {
      name: "Lumbini",
      icon: "🕉️",
      color: "linear-gradient(135deg, #fa709a 0%, #fee140 100%)",
      activities: [
        { name: "Maya Devi Temple Visit", price: "Free", duration: "1-2 hours" },
        { name: "Monastery Zone Tour", price: "Free", duration: "3-4 hours" },
        { name: "Lumbini Museum Entry", price: "NPR 100", duration: "1 hour" },
        { name: "Bicycle Rental (Full day)", price: "NPR 300-500", duration: "Full day" },
        { name: "Guided Pilgrimage Tour", price: "NPR 2,000-3,000", duration: "Full day" },
        { name: "Meditation Session", price: "Free-NPR 500", duration: "1-2 hours" }
      ],
      accommodation: [
        { type: "Budget Guesthouse", price: "NPR 800-1,500/night" },
        { type: "Mid-range Hotel", price: "NPR 2,500-4,000/night" },
        { type: "Monastery Stay", price: "Donation based" }
      ],
      transportation: [
        { type: "Bus from Kathmandu", price: "NPR 800-1,200" },
        { type: "Flight to Bhairahawa", price: "NPR 8,000-12,000" },
        { type: "Taxi from Bhairahawa", price: "NPR 1,500-2,000" }
      ]
    },
    bandipur: {
      name: "Bandipur",
      icon: "🏘️",
      color: "linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)",
      activities: [
        { name: "Village Walking Tour", price: "Free", duration: "2-3 hours" },
        { name: "Siddha Cave Visit", price: "NPR 100", duration: "2 hours" },
        { name: "Sunrise/Sunset Viewpoint", price: "Free", duration: "1 hour" },
        { name: "Cultural Heritage Tour", price: "NPR 1,000-1,500", duration: "Half day" },
        { name: "Thani Mai Temple Hike", price: "Free", duration: "3-4 hours" },
        { name: "Traditional Newari Meal", price: "NPR 500-800", duration: "1 hour" }
      ],
      accommodation: [
        { type: "Traditional Guesthouse", price: "NPR 1,200-2,000/night" },
        { type: "Heritage Hotel", price: "NPR 3,000-5,000/night" },
        { type: "Boutique Resort", price: "NPR 6,000+/night" }
      ],
      transportation: [
        { type: "Bus from Kathmandu", price: "NPR 400-600" },
        { type: "Private Car", price: "NPR 6,000-8,000" },
        { type: "Bus from Pokhara", price: "NPR 200-300" }
      ]
    }
  };

  const currentData = pricingData[selectedDestination];

  return (
    <div style={{ 
      minHeight: "100vh", 
      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      padding: "80px 20px"
    }}>
      <div className="container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-5"
        >
          <h1 className="display-4 fw-bold text-white mb-3">
            Nepal Travel Pricing Guide 💰
          </h1>
          <p className="lead text-white-50" style={{ maxWidth: "700px", margin: "0 auto" }}>
            Estimated costs for activities, accommodation, and transportation across Nepal
          </p>
        </motion.div>

        {/* Destination Selector */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-5"
        >
          <div className="d-flex flex-wrap justify-content-center gap-3">
            {Object.keys(pricingData).map((key) => (
              <button
                key={key}
                onClick={() => setSelectedDestination(key)}
                className={`btn ${selectedDestination === key ? 'btn-light' : 'btn-outline-light'} btn-lg`}
                style={{
                  borderRadius: "50px",
                  padding: "12px 30px",
                  fontSize: "1rem",
                  fontWeight: "600",
                  transition: "all 0.3s"
                }}
              >
                {pricingData[key].icon} {pricingData[key].name}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Pricing Content */}
        <motion.div
          key={selectedDestination}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="row g-4">
            {/* Activities */}
            <div className="col-12 col-lg-6">
              <div 
                className="card border-0 shadow-lg h-100"
                style={{ borderRadius: "20px", overflow: "hidden" }}
              >
                <div style={{ background: currentData.color, height: "8px" }} />
                <div className="card-body p-4">
                  <h3 className="h4 fw-bold mb-4">
                    🎯 Activities & Attractions
                  </h3>
                  <div className="d-flex flex-column gap-3">
                    {currentData.activities.map((activity, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: idx * 0.05 }}
                        className="p-3"
                        style={{
                          background: "rgba(102, 126, 234, 0.05)",
                          borderRadius: "12px",
                          borderLeft: `4px solid ${currentData.color}`
                        }}
                      >
                        <div className="d-flex justify-content-between align-items-start">
                          <div className="flex-grow-1">
                            <h5 className="h6 fw-bold mb-1">{activity.name}</h5>
                            <small className="text-muted">{activity.duration}</small>
                          </div>
                          <span 
                            className="badge"
                            style={{
                              background: currentData.color,
                              color: "white",
                              padding: "8px 16px",
                              borderRadius: "20px",
                              fontSize: "0.85rem",
                              fontWeight: "600"
                            }}
                          >
                            {activity.price}
                          </span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Accommodation & Transportation */}
            <div className="col-12 col-lg-6">
              {/* Accommodation */}
              <div 
                className="card border-0 shadow-lg mb-4"
                style={{ borderRadius: "20px", overflow: "hidden" }}
              >
                <div style={{ background: currentData.color, height: "8px" }} />
                <div className="card-body p-4">
                  <h3 className="h4 fw-bold mb-4">
                    🏨 Accommodation
                  </h3>
                  <div className="d-flex flex-column gap-3">
                    {currentData.accommodation.map((acc, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: idx * 0.05 }}
                        className="p-3"
                        style={{
                          background: "rgba(102, 126, 234, 0.05)",
                          borderRadius: "12px"
                        }}
                      >
                        <div className="d-flex justify-content-between align-items-center">
                          <span className="fw-semibold">{acc.type}</span>
                          <span 
                            className="badge bg-secondary"
                            style={{ padding: "6px 12px", borderRadius: "20px" }}
                          >
                            {acc.price}
                          </span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Transportation */}
              <div 
                className="card border-0 shadow-lg"
                style={{ borderRadius: "20px", overflow: "hidden" }}
              >
                <div style={{ background: currentData.color, height: "8px" }} />
                <div className="card-body p-4">
                  <h3 className="h4 fw-bold mb-4">
                    🚗 Transportation
                  </h3>
                  <div className="d-flex flex-column gap-3">
                    {currentData.transportation.map((trans, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: idx * 0.05 + 0.2 }}
                        className="p-3"
                        style={{
                          background: "rgba(102, 126, 234, 0.05)",
                          borderRadius: "12px"
                        }}
                      >
                        <div className="d-flex justify-content-between align-items-center">
                          <span className="fw-semibold">{trans.type}</span>
                          <span 
                            className="badge bg-secondary"
                            style={{ padding: "6px 12px", borderRadius: "20px" }}
                          >
                            {trans.price}
                          </span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Important Note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-5"
        >
          <div 
            className="alert alert-light shadow-lg"
            style={{ borderRadius: "20px", border: "none" }}
          >
            <h5 className="fw-bold mb-2">📌 Important Note</h5>
            <p className="mb-0 text-muted">
              Prices are approximate and may vary based on season, availability, and service providers. 
              USD rates: 1 USD ≈ NPR 130-135. Always confirm current prices before booking.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}