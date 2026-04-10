import React, { useState, useEffect } from 'react';
import Map from './map';
import api from '../api';

const Dashboard = () => {
  const [currentLocation, setCurrentLocation] = useState(null);
  const [destination, setDestination] = useState(null);
  const [placeName, setPlaceName] = useState('');
  const [locations, setLocations] = useState([]);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((pos) => {
        const loc = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        setCurrentLocation(loc);
      });
    }

    const fetchLiveLocations = async () => {
      try {
const res = await api.get('/api/location/live');
        setLocations(res.data || []);
      } catch (err) {
        console.error('Failed to fetch live locations', err);
      }
    };

    fetchLiveLocations();
  }, []);

  const searchPlace = () => {
    if (!placeName || !window.google) return;
    const geocoder = new window.google.maps.Geocoder();
    geocoder.geocode({ address: placeName }, (results, status) => {
      if (status === 'OK' && results[0]) {
        const { lat, lng } = results[0].geometry.location;
        setDestination({ lat: lat(), lng: lng() });
      } else {
        alert('Place not found');
      }
    });
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Map Dashboard</h2>

      <div style={{ marginBottom: 20 }}>
        <input
          type="text"
          placeholder="Enter destination (e.g., New York)"
          value={placeName}
          onChange={e => setPlaceName(e.target.value)}
          style={{ padding: 8, width: 250, marginRight: 10 }}
        />
        <button onClick={searchPlace}>Get Route</button>
      </div>

      {currentLocation ? (
        <Map
          userLocation={currentLocation}
          destination={destination}
          locations={locations}
        />
      ) : (
        <p>Fetching your location...</p>
      )}
    </div>
  );
};

export default Dashboard;