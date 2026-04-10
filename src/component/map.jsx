import React, { useState, useEffect } from 'react';
import { GoogleMap, LoadScript, Marker, DirectionsRenderer } from '@react-google-maps/api';

const containerStyle = { width: '100%', height: '400px' };

const Map = ({ userLocation, destination, locations = [] }) => {
  const [directions, setDirections] = useState(null);
  const apiKey = process.env.REACT_APP_GOOGLE_MAPS_API_KEY;
  const hasKey = apiKey && apiKey !== 'YOUR_GOOGLE_MAPS_API_KEY';

  useEffect(() => {
    if (userLocation && destination && window.google) {
      const directionsService = new window.google.maps.DirectionsService();
      directionsService.route(
        {
          origin: { lat: userLocation.lat, lng: userLocation.lng },
          destination: { lat: destination.lat, lng: destination.lng },
          travelMode: window.google.maps.TravelMode.DRIVING,
        },
        (result, status) => {
          if (status === 'OK') setDirections(result);
        }
      );
    }
  }, [userLocation, destination]);

  if (!hasKey) {
    return (
      <div style={{ padding: 20, background: '#fff3cd', border: '1px solid #ffeeba', color: '#856404' }}>
        <h3>Google Maps key not configured</h3>
        <p>Please set <strong>REACT_APP_GOOGLE_MAPS_API_KEY</strong> in <code>frontend/.env</code> and restart the app.</p>
      </div>
    );
  }

  return (
    <LoadScript googleMapsApiKey={apiKey}>
      <GoogleMap mapContainerStyle={containerStyle} center={userLocation || { lat: 0, lng: 0 }} zoom={12}>
        {userLocation && <Marker position={userLocation} label="You" />}
        {destination && <Marker position={destination} label="Dest" />}
        {locations.map((loc, index) => (
          <Marker
            key={`location-${index}`}
            position={{ lat: loc.lat, lng: loc.lng }}
            label={loc.placeName || `P${index + 1}`}
          />
        ))}
        {directions && <DirectionsRenderer directions={directions} />}
      </GoogleMap>
    </LoadScript>
  );
};

export default Map;