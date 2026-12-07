/**
 * Stable destination IDs owned by Member 1's 3D Island module.
 * Other members integrate against these exact IDs via onSelectLocation / onFeatureSelect.
 */
export const DESTINATION_IDS = {
  BUSINESS_REGISTRATION: 'business-registration',
  DIGITAL_STOREFRONT: 'digital-storefront',
  NEARBY_DISCOVERY: 'nearby-discovery',
  GROUP_BUYING: 'group-buying',
};

export const ISLAND_LOCATIONS = [
  {
    id: DESTINATION_IDS.BUSINESS_REGISTRATION,
    label: 'Business Registration',
    shortLabel: 'Register',
    description: 'Create your local seller profile and open a digital shop.',
    targetPath: '/register-business',
    position: [-10.5, 0.25, -7.5],
    interactRadius: 4.2,
    enterRadius: 2.85,
    theme: {
      primary: '#10b981',
      secondary: '#fbbf24',
      glow: '#34d399',
      particle: '#fde68a',
      badgeClass: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/40',
    },
  },
  {
    id: DESTINATION_IDS.DIGITAL_STOREFRONT,
    label: 'Digital Storefront',
    shortLabel: 'Storefront',
    description: 'Explore curated storefronts, products, and local offerings.',
    targetPath: '/storefront',
    position: [-10.5, 0.25, 7.5],
    interactRadius: 4.2,
    enterRadius: 2.85,
    theme: {
      primary: '#a855f7',
      secondary: '#e9d5ff',
      glow: '#c084fc',
      particle: '#f3e8ff',
      badgeClass: 'bg-purple-500/20 text-purple-300 border-purple-400/40',
    },
  },
  {
    id: DESTINATION_IDS.NEARBY_DISCOVERY,
    label: 'Nearby Discovery',
    shortLabel: 'Discovery',
    description: 'Discover nearby local businesses by area and category.',
    targetPath: '/discovery',
    position: [10.5, 0.25, -7.5],
    interactRadius: 4.2,
    enterRadius: 2.85,
    theme: {
      primary: '#06b6d4',
      secondary: '#3b82f6',
      glow: '#22d3ee',
      particle: '#bae6fd',
      badgeClass: 'bg-cyan-500/20 text-cyan-300 border-cyan-400/40',
    },
  },
  {
    id: DESTINATION_IDS.GROUP_BUYING,
    label: 'Group Buying',
    shortLabel: 'Group Buy',
    description: 'Combine orders with neighbors to unlock bulk discounts.',
    targetPath: '/group-buying',
    position: [10.5, 0.25, 7.5],
    interactRadius: 4.2,
    enterRadius: 2.85,
    theme: {
      primary: '#f97316',
      secondary: '#ec4899',
      glow: '#fbbf24',
      particle: '#fed7aa',
      badgeClass: 'bg-amber-500/20 text-amber-300 border-amber-400/40',
    },
  },
];
