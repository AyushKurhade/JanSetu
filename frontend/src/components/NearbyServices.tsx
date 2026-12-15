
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
  Search,
  ExternalLink,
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

const serviceTags: Record<string, Array<[string, string]>> = {
  Hospitals: [['amenity', 'hospital']],
  'Blood Banks': [
    ['amenity', 'blood_bank'],
    ['healthcare', 'blood_donation'],
  ],
  Theatres: [['amenity', 'theatre']],
  Colleges: [['amenity', 'college']],
  Ambulance: [['emergency', 'ambulance_station']],
  Gardens: [
    ['leisure', 'garden'],
    ['leisure', 'park'],
  ],
  Libraries: [['amenity', 'library']],
  'Fire Brigade': [['amenity', 'fire_station']],
  'Police Stations': [['amenity', 'police']],
  'Bus Stops': [['highway', 'bus_stop']],
  Parking: [['amenity', 'parking']],
  'Railway Stations': [['railway', 'station']],
  'Public Dustbins': [
    ['amenity', 'waste_basket'],
    ['amenity', 'waste_disposal'],
  ],
  'Public Toilets': [['amenity', 'toilets']],
  'Public Schools': [['amenity', 'school']],
};

interface NearbyPlace {
  id: number;
  type: string;
  name: string;
  address: string;
  latitude: number;
  longitude: number;
  distance: number;
}

interface OverpassElement {
  id: number;
  type: string;
  lat?: number;
  lon?: number;
  center?: { lat: number; lon: number };
  tags?: Record<string, string>;
}

const OVERPASS_SERVERS = [
  '/api/overpass',
  '/api/overpass-kumi',
  '/api/overpass-nchc',
];

async function fetchOverpassData(query: string) {
  let lastError = 'Nearby places service is temporarily unavailable.';

  for (const server of OVERPASS_SERVERS) {
    const controller = new AbortController();

    const timeoutId = window.setTimeout(() => {
      controller.abort();
    }, 10000);

    try {
      const response = await fetch(server, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8',
        },
        body: new URLSearchParams({ data: query }).toString(),
        signal: controller.signal,
      });

      if (!response.ok) {
        throw new Error(`Server returned ${response.status}.`);
      }

      return (await response.json()) as {
        elements?: OverpassElement[];
      };
    } catch (error) {
      if (error instanceof Error && error.name === 'AbortError') {
        lastError = 'Request timed out.';
      } else if (error instanceof Error) {
        lastError = error.message;
      }
    } finally {
      window.clearTimeout(timeoutId);
    }
  }

  throw new Error(
    `All nearby search servers failed. ${lastError} Please try again later.`
  );
}

function calculateDistance(
  latitude1: number,
  longitude1: number,
  latitude2: number,
  longitude2: number
) {
  const earthRadius = 6371;
  const toRadians = (degrees: number) => (degrees * Math.PI) / 180;

  const latitudeDifference = toRadians(latitude2 - latitude1);
  const longitudeDifference = toRadians(longitude2 - longitude1);

  const value =
    Math.sin(latitudeDifference / 2) ** 2 +
    Math.cos(toRadians(latitude1)) *
      Math.cos(toRadians(latitude2)) *
      Math.sin(longitudeDifference / 2) ** 2;

  return (
    earthRadius *
    2 *
    Math.atan2(Math.sqrt(value), Math.sqrt(1 - value))
  );
}

function getPlaceAddress(tags: Record<string, string> = {}) {
  const streetAddress = [
    tags['addr:housenumber'],
    tags['addr:street'],
  ]
    .filter(Boolean)
    .join(' ');

  return [
    streetAddress,
    tags['addr:suburb'],
    tags['addr:city'] || tags['addr:town'] || tags['addr:village'],
    tags['addr:postcode'],
  ]
    .filter(Boolean)
    .join(', ');
}

function NearbyServices() {
  const [location, setLocation] = useState('');
  const [locationName, setLocationName] = useState('');
  const [locationQuery, setLocationQuery] = useState('');
  const [locationLoading, setLocationLoading] = useState(false);
  const [locationError, setLocationError] = useState('');
  const [selectedService, setSelectedService] = useState('');

  const [nearbyPlaces, setNearbyPlaces] = useState<NearbyPlace[]>([]);
  const [placesLoading, setPlacesLoading] = useState(false);
  const [placesError, setPlacesError] = useState('');
  const [hasSearched, setHasSearched] = useState(false);

  const handleSelectService = (serviceName: string) => {
    setSelectedService(serviceName);
    setNearbyPlaces([]);
    setPlacesError('');
    setHasSearched(false);
  };

  // Detect current location
  const handleDetectLocation = () => {
    setLocationError('');
    setLocationName('');
    setLocationLoading(true);

    if (!navigator.geolocation) {
      setLocationError(
        'Your browser does not support location detection.'
      );
      setLocationLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const latitude = position.coords.latitude;
        const longitude = position.coords.longitude;

        setLocation(`${latitude}, ${longitude}`);
        setNearbyPlaces([]);
        setHasSearched(false);

        try {
          const response = await fetch(
            `/api/nominatim/reverse?format=jsonv2&lat=${latitude}&lon=${longitude}&zoom=18&addressdetails=1`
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
            .filter(
              (item: string, index: number, array: string[]) =>
                array.indexOf(item) === index
            )
            .join(', ');

          setLocationName(
            readableLocation || data.display_name || 'Location detected'
          );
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
          setLocationError(
            'Your current location is unavailable. Please try again.'
          );
        } else if (error.code === error.TIMEOUT) {
          setLocationError(
            'Location request timed out. Please try again.'
          );
        } else {
          setLocationError(
            'Something went wrong while detecting your location.'
          );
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

  // Search location manually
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
        `/api/nominatim/search?format=jsonv2&addressdetails=1&limit=1&q=${encodeURIComponent(searchQuery)}`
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
        setNearbyPlaces([]);
        setHasSearched(false);
        return;
      }

      const result = data[0];

      setLocation(`${result.lat}, ${result.lon}`);
      setLocationName(result.display_name || searchQuery);
      setLocationQuery('');
      setNearbyPlaces([]);
      setHasSearched(false);
    } catch {
      setLocationError(
        'Unable to search this location. Please check your internet connection and try again.'
      );
    } finally {
      setLocationLoading(false);
    }
  };

  // Find nearby places
  const handleFindNearby = async () => {
    if (!selectedService) {
      setPlacesError('Please select a service category first.');
      return;
    }

    if (!location) {
      setPlacesError(
        'Please set your location using search or GPS first.'
      );
      return;
    }

    const [latitude, longitude] = location.split(',').map(Number);

    if (
      !Number.isFinite(latitude) ||
      !Number.isFinite(longitude)
    ) {
      setPlacesError(
        'The selected location is invalid. Please set it again.'
      );
      return;
    }

    const tags = serviceTags[selectedService];

    if (!tags) {
      setPlacesError(
        'Nearby search is not available for this category yet.'
      );
      return;
    }

    setPlacesLoading(true);
    setPlacesError('');
    setNearbyPlaces([]);
    setHasSearched(true);

    const selectors = tags
      .map(
        ([key, value]) =>
          `nwr(around:5000,${latitude},${longitude})["${key}"="${value}"];`
      )
      .join('\n');

    const overpassQuery = `
      [out:json][timeout:20];
      (
        ${selectors}
      );
      out center tags;
    `;

    try {
      const data = await fetchOverpassData(overpassQuery);
      const elements = data.elements || [];

      const places = elements
        .map((element) => {
          const placeLatitude = element.lat ?? element.center?.lat;
          const placeLongitude = element.lon ?? element.center?.lon;

          if (
            placeLatitude === undefined ||
            placeLongitude === undefined
          ) {
            return null;
          }

          const tagsForPlace = element.tags || {};

          return {
            id: element.id,
            type: element.type,
            name:
              tagsForPlace.name ||
              tagsForPlace['name:en'] ||
              selectedService,
            address: getPlaceAddress(tagsForPlace),
            latitude: placeLatitude,
            longitude: placeLongitude,
            distance: calculateDistance(
              latitude,
              longitude,
              placeLatitude,
              placeLongitude
            ),
          };
        })
        .filter(
          (place): place is NearbyPlace => place !== null
        )
        .sort(
          (first, second) => first.distance - second.distance
        );

      setNearbyPlaces(places);
    } catch (error) {
      setPlacesError(
        error instanceof Error
          ? error.message
          : 'Unable to fetch nearby places. Please try again.'
      );
    } finally {
      setPlacesLoading(false);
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

        {/* Nearby Search Action */}
        <div className="nearby-search-action">
          <button
            type="button"
            className="find-nearby-button"
            onClick={handleFindNearby}
            disabled={placesLoading}
          >
            <Search size={17} />
            {placesLoading ? 'Searching nearby...' : 'Find nearby'}
          </button>

          {selectedService && (
            <p>
              Searching for <strong>{selectedService}</strong> within 5 km of your selected location.
            </p>
          )}
        </div>

        {/* Nearby Search Results */}
        {(placesLoading || placesError || hasSearched) && (
          <div className="nearby-results" aria-live="polite">
            <div className="nearby-results-heading">
              <h3>{selectedService || 'Nearby places'}</h3>

              {!placesLoading && nearbyPlaces.length > 0 && (
                <span>{nearbyPlaces.length} places found</span>
              )}
            </div>

            {placesLoading && (
              <p className="nearby-results-message">
                Searching OpenStreetMap for nearby places...
              </p>
            )}

            {placesError && (
              <p className="nearby-results-error" role="alert">
                {placesError}
              </p>
            )}

            {!placesLoading &&
              !placesError &&
              hasSearched &&
              nearbyPlaces.length === 0 && (
                <p className="nearby-results-message">
                  No mapped places found within 5 km. Try another location or category.
                </p>
              )}

            {!placesLoading && nearbyPlaces.length > 0 && (
              <div className="nearby-results-list">
                {nearbyPlaces.map((place) => (
                  <article
                    className="nearby-result-item"
                    key={`${place.type}-${place.id}`}
                  >
                    <div className="nearby-result-details">
                      <h4>{place.name}</h4>
                      <p>
                        {place.address ||
                          'Address not available in OpenStreetMap'}
                      </p>
                      <span>
                        {place.distance < 1
                          ? `${Math.round(place.distance * 1000)} m away`
                          : `${place.distance.toFixed(1)} km away`}
                      </span>
                    </div>

                    <a
                      href={`https://www.openstreetmap.org/${place.type}/${place.id}`}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`View ${place.name} on OpenStreetMap`}
                    >
                      View map <ExternalLink size={14} />
                    </a>
                  </article>
                ))}
              </div>
            )}

            <p className="nearby-data-note">
              Results are based on OpenStreetMap data. Some places may be missing or have incomplete details.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

export default NearbyServices;
