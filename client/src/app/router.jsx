import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  DESTINATION_IDS,
  ISLAND_LOCATIONS,
  IslandScene,
} from '../features/island3d';

const LOCATION_ROUTE_MAP = {
  [DESTINATION_IDS.BUSINESS_REGISTRATION]: '/register',
  [DESTINATION_IDS.DIGITAL_STOREFRONT]: '/',
  [DESTINATION_IDS.NEARBY_DISCOVERY]: '/',
  [DESTINATION_IDS.GROUP_BUYING]: '/group-buying',
};

export function IslandLandingPage() {
  const navigate = useNavigate();
  const [activeLocationId, setActiveLocationId] = useState(null);

  const handleSelectLocation = (locationId) => {
    setActiveLocationId(locationId);
    const targetRoute = LOCATION_ROUTE_MAP[locationId];
    if (targetRoute) {
      navigate(targetRoute);
    }
  };

  return (
    <IslandScene
      locations={ISLAND_LOCATIONS}
      activeLocationId={activeLocationId}
      onSelectLocation={handleSelectLocation}
    />
  );
}
