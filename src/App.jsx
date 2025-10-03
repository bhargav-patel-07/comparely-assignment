import React, { useState, useEffect } from 'react';
import axios from 'axios';
import StoreCard from './StoreCard';
import './App.css'; // Don't forget to create this CSS file!

// Ensure the API_BASE_URL matches your Flask API location
const API_BASE_URL = 'http://localhost:5000/api'; 

const areas = [
  { code: '400001', name: 'Mumbai (400001)' },
  { code: '201301', name: 'Noida (201301)' },
];

function App() {
  const [selectedArea, setSelectedArea] = useState(areas[0].code); 
  const [storesData, setStoresData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        // Calls the /api/stores endpoint created in Part 2
        const response = await axios.get(`${API_BASE_URL}/stores?area=${selectedArea}`);
        setStoresData(response.data);
      } catch (err) {
        console.error("API Fetch Error:", err);
        setError("Failed to fetch data. Is the Flask API running on port 5000?");
        setStoresData([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [selectedArea]); // Re-run when the selected area changes

  return (
    <div className="dashboard-container">
      <h1>Quick Commerce Stock Alert Dashboard 🚨</h1>
      
      <div className="main-content">
        {/* Left Side: Area Selector */}
        <div className="sidebar">
          <h2>Areas</h2>
          <ul className="area-list">
            {areas.map(area => (
              <li 
                key={area.code} 
                className={`area-item ${area.code === selectedArea ? 'selected' : ''}`}
                onClick={() => setSelectedArea(area.code)}
              >
                {area.name}
              </li>
            ))}
          </ul>
        </div>

        {/* Right Side: Store Cards */}
        <div className="store-list">
          <h2>Stores in {selectedArea}</h2>
          {loading && <p>Loading store data...</p>}
          {error && <p className="error-message">⚠️ {error}</p>}
          
          {!loading && storesData.length === 0 && !error && (
            <p>No stock data found for this area. Run the scraper and ETL/Process API endpoint first!</p>
          )}

          {storesData.map(store => (
            <StoreCard 
              key={store.store_id} 
              store={store} 
              areaCode={selectedArea}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;