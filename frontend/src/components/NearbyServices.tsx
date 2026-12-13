
import { useState, type FormEvent } from 'react';

import {
  Hospital,
  Droplet,
  Drama,
  GraduationCap,
  Ambulance,
  Trees,
  BookOpen,
  Flame,
  Shield,
  Bus,
  CarFront,
  TrainFront,
  Trash2,
  MapPin,
  LocateFixed,
  School,
  Toilet,
} from 'lucide-react';

import './NearbyServices.css';

const essentialServices = [
  { name: 'Hospitals', icon: Hospital },
  { name: 'Blood Banks', icon: Droplet },
  { name: 'Theatres', icon: Drama },
  { name: 'Colleges', icon: GraduationCap },
  { name: 'Ambulance', icon: Ambulance },
  { name: 'Gardens', icon: Trees },
  { name: 'Libraries', icon: BookOpen },
  { name: 'Fire Brigade', icon: Flame },
];

const publicFacilities = [
  { name: 'Hospitals', icon: Hospital },
  { name: 'Police Stations', icon: Shield },
  { name: 'Bus Stops', icon: Bus },
  { name: 'Parking', icon: CarFront },
  { name: 'Railway Stations', icon: TrainFront },
  { name: 'Public Dustbins', icon: Trash2 },
  { name: 'Public Toilets', icon: Toilet },
  { name: 'Public Schools', icon: School },
];

function NearbyServices() {
  const [location, setLocation] = useState('');
  const [locationName, setLocationName] = useState('');
  const [locationQuery, setLocationQuery] = useState('');
  const [locationLoading, setLocationLoading] = useState(false);
  const [locationError, setLocationError] = useState('');
  const [selectedService, setSelectedService] = useState('');

  const handleSelectService = (serviceName: string) => {
    setSelectedService(serviceName);
  };

  const handleDetectLocation = () => {
    setLocationError('');
    setLocationName('');
    setLocationLoading(true);

    if (!navigator.geolocation) {
      setLocationError('Your browser does not support location detection.');
      setLocationLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const latitude = position.coords.latitude;
        const longitude = position.coords.longitude;

        setLocation(`${latitude}, ${longitude}`);

        try {
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}&zoom=18&addressdetails=1`
          );

          if (!response.ok) {
            throw new Error('Unable to fetch your address.');
          }

          const data = await response.json();
          const address = data.address || {};

          const readableLocation = [
            address.neighbourhood,
            address.suburb,
            address.village,
            address.town,
            address.city,
            address.county,
            address.state,
          ]
            .filter(Boolean)
            .filter((item, index, array) => array.indexOf(item) === index)
            .join(', ');

          setLocationName(readableLocation || data.display_name || 'Location detected');
        } catch {
          setLocationName('GPS location detected');
          setLocationError(
            'Address details could not be fetched. Your coordinates are still available.'
          );
        } finally {
          setLocationLoading(false);
        }
      },
      (error) => {
        if (error.code === error.PERMISSION_DENIED) {
          setLocationError(
            'Location permission denied. Please allow location access in your browser.'
          );
        } else if (error.code === error.POSITION_UNAVAILABLE) {
          setLocationError('Your current location is unavailable. Please try again.');
        } else if (error.code === error.TIMEOUT) {
          setLocationError('Location request timed out. Please try again.');
        } else {
          setLocationError('Something went wrong while detecting your location.');
        }

        setLocationLoading(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 0,
      }
    );
  };

  const handleManualLocationSearch = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    const searchQuery = locationQuery.trim();

    if (!searchQuery) {
      setLocationError('Please enter a city, area or PIN code.');
      return;
    }

    setLocationLoading(true);
    setLocationError('');
    setLocationName('');

    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=jsonv2&addressdetails=1&limit=1&q=${encodeURIComponent(searchQuery)}`
      );

      if (!response.ok) {
        throw new Error('Location search failed.');
      }

      const data = await response.json();

      if (!data.length) {
        setLocationError(
          'No matching location found. Please check your spelling and try again.'
        );
        setLocation('');
        return;
      }

      const result = data[0];

      setLocation(`${result.lat}, ${result.lon}`);
      setLocationName(result.display_name || searchQuery);
      setLocationQuery('');
    } catch {
      setLocationError(
        'Unable to search this location. Please check your internet connection and try again.'
      );
    } finally {
      setLocationLoading(false);
    }
  };

  return (
    <section className="nearby-services" id="nearby-services">
      <div className="nearby-container">

        {/* Essential Services */}
        <div className="nearby-essential">
          <div className="nearby-section-heading">
            <p className="nearby-eyebrow">IMPORTANT LOCATIONS</p>
            <h2>Essential Services</h2>
            <p>
              Find important services and emergency facilities around your area.
            </p>
          </div>

          <div className="essential-grid">
            {essentialServices.map((service) => {
              const Icon = service.icon;
              const isSelected = selectedService === service.name;

              return (
                <div
                  className={`essential-item ${isSelected ? 'is-selected' : ''}`}
                  key={service.name}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isSelected}
                  onClick={() => handleSelectService(service.name)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault();
                      handleSelectService(service.name);
                    }
                  }}
                >
                  <div className="essential-icon">
                    <Icon size={24} strokeWidth={1.7} />
                  </div>
                  <span>{service.name}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Public Facilities */}
        <div className="nearby-facilities">
          <div className="nearby-section-heading">
            <p className="nearby-eyebrow">AROUND YOUR AREA</p>
            <h2>Public Facilities</h2>
            <p>
              Explore public infrastructure and facilities in your neighbourhood.
            </p>
          </div>

          <div className="facility-grid">
            {publicFacilities.map((facility) => {
              const Icon = facility.icon;
              const isSelected = selectedService === facility.name;

              return (
                <div
                  className={`facility-item ${isSelected ? 'is-selected' : ''}`}
                  key={facility.name}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isSelected}
                  onClick={() => handleSelectService(facility.name)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault();
                      handleSelectService(facility.name);
                    }
                  }}
                >
                  <div className="facility-icon">
                    <Icon size={23} strokeWidth={1.7} />
                  </div>
                  <span>{facility.name}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Location Search */}
        <div className="nearby-location-panel">
          <div className="location-panel-copy">
            <div className="location-panel-icon">
              <MapPin size={25} />
            </div>

            <div>
              <h3>Find services near you</h3>
              <p>
                Enter your location or detect your current location to get started.
              </p>
            </div>
          </div>

          <div className="location-controls">
            <form
              className="location-input-wrapper"
              onSubmit={handleManualLocationSearch}
            >
              <MapPin size={19} />

              <input
                type="text"
                placeholder="Enter city, area or PIN code"
                value={locationQuery}
                onChange={(event) => setLocationQuery(event.target.value)}
                disabled={locationLoading}
                aria-label="Enter city, area or PIN code"
              />

              <button
                type="submit"
                className="location-search-button"
                disabled={locationLoading}
              >
                Search
              </button>
            </form>

            <button
              type="button"
              className="location-detect-button"
              onClick={handleDetectLocation}
              disabled={locationLoading}
            >
              <LocateFixed size={18} />
              {locationLoading ? 'Finding location...' : 'Use my location'}
            </button>
          </div>

          {locationName && (
            <div className="location-success">
              <MapPin size={19} />

              <div>
                <strong>{locationName}</strong>
                <p>Location set successfully.</p>
                <p>Coordinates: {location}</p>
              </div>
            </div>
          )}

          {locationError && (
            <p className="location-error" role="alert">
              {locationError}
            </p>
          )}
        </div>

      </div>
    </section>
  );
}

export default NearbyServices;
