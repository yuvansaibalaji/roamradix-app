import React, { useState } from 'react';

// Sample curated tourism data
const DESTINATIONS = [
  {
    id: 1,
    title: "Kyoto Autumn Serenity",
    location: "Japan",
    category: "Cultural",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=600&q=80",
    price: 1200,
    rating: 4.9,
    desc: "Experience historic temples, traditional tea houses, and stunning fall foliage pathways."
  },
  {
    id: 2,
    title: "Santorini Caldera Sunset",
    location: "Greece",
    category: "Beaches",
    image: "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?auto=format&fit=crop&w=600&q=80",
    price: 1500,
    rating: 4.8,
    desc: "Relax beside iconic blue-domed churches overlooking the pristine Aegean Sea."
  },
  {
    id: 3,
    title: "Reykjavík Aurora Lights",
    location: "Iceland",
    category: "Adventure",
    image: "https://images.unsplash.com/photo-1483168527879-c66136b56105?auto=format&fit=crop&w=600&q=80",
    price: 1800,
    rating: 4.9,
    desc: "Chasing the magical Northern Lights across snow-capped volcanic landscapes."
  },
  {
    id: 4,
    title: "Amalfi Coast Coastal Drive",
    location: "Italy",
    category: "Beaches",
    image: "https://images.unsplash.com/photo-1533900298318-6b8da08a523e?auto=format&fit=crop&w=600&q=80",
    price: 1600,
    rating: 4.7,
    desc: "Explore sheer cliffs, colorful cliffside fishing villages, and Mediterranean luxury."
  },
  {
    id: 5,
    title: "Petra Nabataean Treasury",
    location: "Jordan",
    category: "Cultural",
    image: "https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?auto=format&fit=crop&w=600&q=80",
    price: 1100,
    rating: 4.9,
    desc: "Walk through the hidden desert gorges to uncover magnificent hand-carved ancient ruins."
  },
  {
    id: 6,
    title: "Swiss Alps Glacier Trek",
    location: "Switzerland",
    category: "Adventure",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=600&q=80",
    price: 2100,
    rating: 5.0,
    desc: "Skiing, alpine hiking, and premium chalet stays in Europe's highest peaks."
  }
];

function App() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [itinerary, setItinerary] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  // Live filter and search execution logic
  const filteredDestinations = DESTINATIONS.filter(dest => {
    const matchesCategory = activeCategory === "All" || dest.category === activeCategory;
    const matchesSearch = dest.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          dest.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Manage Dynamic Itinerary Core State
  const addToItinerary = (dest) => {
    if (!itinerary.find(item => item.id === dest.id)) {
      setItinerary([...itinerary, dest]);
    }
  };

  const removeFromItinerary = (id) => {
    setItinerary(itinerary.filter(item => item.id !== id));
  };

  return (
    <div className="min-vh-100 bg-black text-light pb-5">
      
      {/* Navigation Layer */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark border-bottom border-secondary sticky-top px-4 py-3">
        <div className="container-fluid">
          <a className="navbar-brand fw-bold fs-3 text-warning" href="#">
            <i className="bi bi-compass-fill me-2"></i>RoamRadix
          </a>
          <div className="d-flex w-50 justify-content-end">
            <div className="input-group">
              <span className="input-group-text bg-black border-secondary text-secondary">
                <i className="bi bi-search"></i>
              </span>
              <input 
                type="text" 
                className="form-control bg-black border-secondary text-light shadow-none" 
                placeholder="Search destinations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>
        </div>
      </nav>

      {/* Panoramic Feature Hero */}
      <div className="container my-5 text-center py-5 rounded-4" style={{ 
        backgroundImage: 'linear-gradient(rgba(0,0,0,0.65), rgba(0,0,0,0.85)), url("https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1200&q=80")',
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}>
        <h1 className="display-4 fw-extrabold text-white mb-2">Uncover Hidden Paradises</h1>
        <p className="text-secondary fs-5 max-w-xl mx-auto">Plan your next custom holiday escape with bespoke dynamic itineraries.</p>
      </div>

      <div className="container">
        <div className="row g-4">
          
          {/* Exploration Hub Grid */}
          <div className="col-lg-8">
            <div className="d-flex align-items-center justify-content-between mb-4 flex-wrap gap-2">
              <h2 className="h4 border-start border-warning border-3 ps-2 mb-0">Curated Experiences</h2>
              
              {/* Filter Tabs */}
              <div className="btn-group border border-secondary p-1 rounded bg-dark">
                {["All", "Cultural", "Beaches", "Adventure"].map((cat) => (
                  <button
                    key={cat}
                    className={`btn btn-sm rounded px-3 py-2 border-0 ${activeCategory === cat ? 'btn-warning text-dark fw-bold' : 'btn-dark text-secondary'}`}
                    onClick={() => setActiveCategory(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Destination Catalog */}
            <div className="row g-4">
              {filteredDestinations.map((dest) => (
                <div className="col-md-6" key={dest.id}>
                  <div className="card h-100 bg-dark border-secondary shadow-lg">
                    <div className="position-relative">
                      <img src={dest.image} className="card-img-top object-fit-cover" style={{ height: '220px' }} alt={dest.title} />
                      <span className="position-absolute top-0 end-0 bg-black bg-opacity-70 text-warning m-3 px-2 py-1 rounded small fw-bold">
                        <i className="bi bi-star-fill me-1"></i>{dest.rating}
                      </span>
                      <span className="position-absolute bottom-0 start-0 bg-warning text-dark m-3 px-2 py-1 rounded small fw-bold text-uppercase">
                        {dest.category}
                      </span>
                    </div>
                    <div className="card-body d-flex flex-column justify-content-between">
                      <div>
                        <div className="text-secondary small mb-1"><i className="bi bi-geo-alt-fill me-1"></i>{dest.location}</div>
                        <h5 className="card-title text-white fw-bold mb-2">{dest.title}</h5>
                        <p className="card-text text-secondary small">{dest.desc}</p>
                      </div>
                      <div className="d-flex align-items-center justify-content-between mt-4">
                        <span className="fs-5 fw-bold text-success">${dest.price} <small className="text-secondary" style={{fontSize: '12px'}}>/ seat</small></span>
                        <button className="btn btn-outline-warning btn-sm d-flex align-items-center gap-1" onClick={() => addToItinerary(dest)}>
                          <i className="bi bi-plus-circle"></i> Add to Trip
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              {filteredDestinations.length === 0 && (
                <div className="col-12 text-center text-secondary py-5">
                  <i className="bi bi-compass fs-1 mb-3 d-block"></i>
                  No travel destinations match your filters.
                </div>
              )}
            </div>
          </div>

          {/* Sidebar Travel Planner Panel */}
          <div className="col-lg-4">
            <div className="card bg-dark border-secondary p-4 sticky-top" style={{ top: '100px' }}>
              <h3 className="h5 mb-3 text-warning border-bottom border-secondary pb-2 d-flex justify-content-between align-items-center">
                <span><i className="bi bi-journal-album me-2"></i>My Trip Itinerary</span>
                <span className="badge bg-secondary text-white rounded-pill fs-6">{itinerary.length}</span>
              </h3>

              {itinerary.length === 0 ? (
                <div className="text-center text-secondary py-5">
                  <i className="bi bi-backpack4 fs-2 mb-2 d-block"></i>
                  Your dynamic travel planner is empty. Add locations to build your itinerary!
                </div>
              ) : (
                <div>
                  <div className="overflow-y-auto mb-4" style={{ maxHeight: '350px' }}>
                    {itinerary.map((item) => (
                      <div className="d-flex align-items-center justify-content-between p-3 mb-2 bg-black bg-opacity-40 rounded border border-secondary" key={item.id}>
                        <div className="d-flex align-items-center gap-3">
                          <img src={item.image} alt="" className="rounded" style={{ width: '50px', height: '50px', objectFit: 'cover' }} />
                          <div>
                            <h6 className="mb-0 text-white text-truncate" style={{ maxWidth: '160px' }}>{item.title}</h6>
                            <span className="text-success small fw-bold">${item.price}</span>
                          </div>
                        </div>
                        <button className="btn btn-link text-danger p-0 border-0" onClick={() => removeFromItinerary(item.id)}>
                          <i className="bi bi-trash3-fill"></i>
                        </button>
                      </div>
                    ))}
                  </div>

                  {/* Pricing Matrix */}
                  <div className="bg-black p-3 rounded border border-secondary mb-3">
                    <div className="d-flex justify-content-between mb-2 text-secondary">
                      <span>Total Destinations:</span>
                      <span className="text-white">{itinerary.length}</span>
                    </div>
                    <div className="d-flex justify-content-between fw-bold text-light border-top border-secondary pt-2 fs-5">
                      <span>Estimated Cost:</span>
                      <span className="text-success">${itinerary.reduce((sum, item) => sum + item.price, 0)}</span>
                    </div>
                  </div>

                  <button className="btn btn-warning w-100 fw-bold py-2 mt-2" onClick={() => alert("Itinerary Locked! Ready for booking.")}>
                    <i className="bi bi-send-check-fill me-2"></i>Lock & Book Itinerary
                  </button>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default App;