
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
  return (
<section className="nearby-services" id="nearby-services">
      {/* Essential Services */}
      <div className="nearby-essential">
        <div className="nearby-container">

          <div className="nearby-heading">
            <p className="nearby-eyebrow">
              COMMUNITY RESOURCES
            </p>

            <h2>Explore Essential Services</h2>

            <p>
              Discover important services available in your city.
            </p>
          </div>

          <div className="essential-grid">
            {essentialServices.map((service) => {
              const Icon = service.icon;

              return (
                <div className="essential-item" key={service.name}>
                  <Icon size={37} strokeWidth={1.6} />
                  <span>{service.name}</span>
                </div>
              );
            })}
          </div>

        </div>
      </div>

      {/* Nearby Public Facilities */}
      <div className="nearby-facilities">
        <div className="nearby-container">

          <div className="nearby-heading">
            <p className="nearby-eyebrow">
              AROUND YOUR COMMUNITY
            </p>

            <h2>Nearby Public Facilities</h2>

            <p>
              Find public facilities and essential places around you.
            </p>
          </div>

          {/* Location Interface - UI only */}
          <div className="nearby-location-panel">

            <div className="location-panel-copy">
              <MapPin size={21} />

              <div>
                <h3>Find facilities near you</h3>
                <p>
                  Enter your area or use your current location.
                </p>
              </div>
            </div>

            <div className="location-controls">
              <div className="location-input-wrapper">
                <MapPin size={18} />

                <input
                  type="text"
                  placeholder="Enter city, area or PIN code"
                  aria-label="Enter city, area or PIN code"
                />
              </div>

              <button
                type="button"
                className="location-detect-button"
                disabled
                title="Location detection will be added later"
              >
                <LocateFixed size={17} />
                <span>Use my location</span>
              </button>
            </div>

          </div>

          {/* Facility Categories */}
          <div className="facility-grid">
            {publicFacilities.map((facility) => {
              const Icon = facility.icon;

              return (
                <div className="facility-item" key={facility.name}>
                  <div className="facility-icon">
                    <Icon size={34} strokeWidth={1.6} />
                  </div>

                  <span>{facility.name}</span>
                </div>
              );
            })}
          </div>

        </div>
      </div>

    </section>
  );
}

export default NearbyServices;
    