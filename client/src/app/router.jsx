import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  DESTINATION_IDS,
  ISLAND_LOCATIONS,
  IslandScene,
} from '../features/island3d';

const LOCATION_ROUTE_MAP = {
  [DESTINATION_IDS.BUSINESS_REGISTRATION]: '/register-business',
  [DESTINATION_IDS.DIGITAL_STOREFRONT]: '/storefront',
  [DESTINATION_IDS.NEARBY_DISCOVERY]: '/discovery',
  [DESTINATION_IDS.GROUP_BUYING]: '/group-buying',
};

export function IslandLandingPage() {
  const navigate = useNavigate();
  const [activeLocationId, setActiveLocationId] = useState(null);

  const handleSelectLocation = (locationId) => {
    setActiveLocationId(locationId);
    const location = ISLAND_LOCATIONS.find((item) => item.id === locationId);
    const targetRoute = LOCATION_ROUTE_MAP[locationId] || location?.targetPath;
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
