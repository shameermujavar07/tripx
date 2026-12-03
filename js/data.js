/* ==========================================================================
   Smart Trip Planner — Feature Catalog, Icons & Travel Dataset
   ========================================================================== */

const FEATURE_ICONS = {
  search: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,
  wallet: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/></svg>`,
  hotel: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 22v-6.57"/><path d="M12 11h.01"/><path d="M12 7h.01"/><path d="M14 15.43V22"/><path d="M15 16a5 5 0 0 0-6 0"/><path d="M16 11h.01"/><path d="M16 7h.01"/><path d="M8 11h.01"/><path d="M8 7h.01"/><rect x="4" y="2" width="16" height="20" rx="2"/></svg>`,
  utensils: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/></svg>`,
  camera: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>`,
  compass: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`,
  train: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="16" x="4" y="3" rx="2"/><path d="M4 11h16"/><path d="M12 3v8"/><path d="m8 19-2 3"/><path d="m18 22-2-3"/><path d="M8 15h.01"/><path d="M16 15h.01"/></svg>`,
  car: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/><circle cx="7" cy="17" r="2"/><path d="M9 17h6"/><circle cx="17" cy="17" r="2"/></svg>`,
  calendar: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/></svg>`,
  map: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/><line x1="9" x2="9" y1="3" y2="18"/><line x1="15" x2="15" y1="6" y2="21"/></svg>`,
  food: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04.054-.09A13.916 13.916 0 0 0 8 11a4 4 0 1 1 8 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0 0 15.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 0 0 8 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.39-2.823 1.07-4"/></svg>`,
  translate: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/></svg>`,
  landmark: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" x2="21" y1="22" y2="22"/><line x1="6" x2="6" y1="18" y2="11"/><line x1="10" x2="10" y1="18" y2="11"/><line x1="14" x2="14" y1="18" y2="11"/><line x1="18" x2="18" y1="18" y2="11"/><polygon points="12 2 20 7 4 7"/></svg>`,
  calculator: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="20" x="4" y="2" rx="2"/><line x1="8" x2="16" y1="6" y2="6"/><line x1="16" x2="16" y1="14" y2="18"/><path d="M16 10h.01"/><path d="M12 10h.01"/><path d="M8 10h.01"/><path d="M12 14h.01"/><path d="M8 14h.01"/><path d="M12 18h.01"/><path d="M8 18h.01"/></svg>`
};

const FEATURES = [
  {
    id: 'destination-search',
    title: 'Destination Search',
    category: 'planning',
    tag: 'Explore',
    icon: 'search',
    image: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=900&q=80',
    description: 'Discover curated getaways by season, travel mood, scenic terrain, and instant flight/train readiness.'
  },
  {
    id: 'budget-planning',
    title: 'Budget-Based Trip Planning',
    category: 'planning',
    tag: 'Smart Save',
    icon: 'wallet',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=900&q=80',
    description: 'Set your total trip budget and traveler count to unlock tailored itineraries that maximize every rupee.'
  },
  {
    id: 'hotel-recommendations',
    title: 'Hotel Recommendations',
    category: 'stay-dine',
    tag: 'Top Stays',
    icon: 'hotel',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80',
    description: 'Compare handpicked resorts, boutique stays, and budget hostels with verified ratings and amenities.'
  },
  {
    id: 'restaurant-recommendations',
    title: 'Restaurant Recommendations',
    category: 'stay-dine',
    tag: 'Dining',
    icon: 'utensils',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80',
    description: 'Find top-rated cafes, rooftop dining, and authentic local kitchens filtered by cuisine and dietary style.'
  },
  {
    id: 'tourist-places',
    title: 'Tourist Places',
    category: 'explore',
    tag: 'Must Visit',
    icon: 'camera',
    image: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=900&q=80',
    description: 'Browse iconic landmarks, viewpoints, and cultural attractions with entry fees and ideal visiting hours.'
  },
  {
    id: 'hidden-places',
    title: 'Hidden Places',
    category: 'explore',
    tag: 'Offbeat Gems',
    icon: 'compass',
    image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=80',
    description: 'Escape tourist crowds with serene waterfalls, secret trails, and lesser-known local viewpoints.'
  },
  {
    id: 'bus-train-info',
    title: 'Bus & Train Information',
    category: 'transit',
    tag: 'Transit',
    icon: 'train',
    image: 'https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=900&q=80',
    description: 'Check express train timings, Volvo/AC bus routes, seat classes, and live fare comparisons.'
  },
  {
    id: 'bike-car-rentals',
    title: 'Bike & Car Rentals',
    category: 'transit',
    tag: 'Self Drive',
    icon: 'car',
    image: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=900&q=80',
    description: 'Compare daily rates for scooters, cruisers, hatchbacks, and SUVs with pickup hub options.'
  },
  {
    id: 'day-wise-schedule',
    title: 'Day-Wise Trip Schedule',
    category: 'planning',
    tag: 'Itinerary',
    icon: 'calendar',
    image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&w=900&q=80',
    description: 'Organize morning-to-night plans per day, check off activities, and customize your own schedule.'
  },
  {
    id: 'route-navigation',
    title: 'Route Navigation',
    category: 'transit',
    tag: 'Smart Maps',
    icon: 'map',
    image: 'https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=900&q=80',
    description: 'Preview scenic vs. fastest routes with distance, travel duration, and key highway pit stops.'
  },
  {
    id: 'local-foods',
    title: 'Famous Local Foods',
    category: 'stay-dine',
    tag: 'Food Trail',
    icon: 'food',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80',
    description: 'Explore iconic regional street foods and signature dishes with spice ratings and price guides.'
  },
  {
    id: 'language-translator',
    title: 'Language Translator',
    category: 'explore',
    tag: 'Live Helper',
    icon: 'translate',
    image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=900&q=80',
    description: 'Translate travel phrases instantly across popular languages with voice pronunciation support.'
  },
  {
    id: 'place-history',
    title: 'Place History & Information',
    category: 'explore',
    tag: 'Heritage',
    icon: 'landmark',
    image: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=900&q=80',
    description: 'Uncover centuries of architecture, royal dynasties, local etiquette, and cultural highlights.'
  },
  {
    id: 'estimated-expenses',
    title: 'Estimated Trip Expenses',
    category: 'planning',
    tag: 'Cost Split',
    icon: 'calculator',
    image: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?auto=format&fit=crop&w=900&q=80',
    description: 'Calculate total and per-person expenses across stay, transit, food, rentals, and emergency buffer.'
  }
];

const POPULAR_DESTINATIONS = [
  {
    name: 'Goa, India',
    vibe: 'Beach',
    season: 'Nov - Feb',
    budgetPerDay: 2800,
    rating: 4.8,
    tagline: 'Sunlit beaches, Portuguese forts & vibrant coastal shacks',
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?auto=format&fit=crop&w=900&q=80'
  },
  {
    name: 'Jaipur, Rajasthan',
    vibe: 'Heritage',
    season: 'Oct - Mar',
    budgetPerDay: 2400,
    rating: 4.9,
    tagline: 'Royal palaces, pink sandstone bazaars & desert forts',
    image: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?auto=format&fit=crop&w=900&q=80'
  },
  {
    name: 'Manali, Himachal',
    vibe: 'Mountains',
    season: 'Mar - Jun',
    budgetPerDay: 2200,
    rating: 4.7,
    tagline: 'Snow-capped peaks, pine valleys & Solang adventure trails',
    image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=900&q=80'
  },
  {
    name: 'Munnar & Alleppey, Kerala',
    vibe: 'Nature',
    season: 'Sep - Mar',
    budgetPerDay: 3100,
    rating: 4.9,
    tagline: 'Emerald tea plantations, misty hills & serene backwaters',
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?auto=format&fit=crop&w=900&q=80'
  },
  {
    name: 'Udaipur, Rajasthan',
    vibe: 'Heritage',
    season: 'Oct - Mar',
    budgetPerDay: 2900,
    rating: 4.8,
    tagline: 'Romantic lakefront palaces & golden sunset boat rides',
    image: 'https://images.unsplash.com/photo-1585135497273-1a86b09fe70e?auto=format&fit=crop&w=900&q=80'
  },
  {
    name: 'Rishikesh, Uttarakhand',
    vibe: 'Mountains',
    season: 'Feb - May',
    budgetPerDay: 1800,
    rating: 4.7,
    tagline: 'Ganga river rafting, yoga retreats & Himalayan foothills',
    image: 'https://images.unsplash.com/photo-1591018653367-9c01498b3320?auto=format&fit=crop&w=900&q=80'
  }
];

const FEATURE_DATA = {
  hotels: [
    { name: 'Azure Bay Beach Resort', city: 'Goa', tier: 'Luxury', rating: 4.9, price: 5400, amenities: 'Pool • Beachfront • Breakfast', image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=800&q=80' },
    { name: 'Pink Haveli Heritage Inn', city: 'Jaipur', tier: 'Mid-Range', rating: 4.7, price: 2900, amenities: 'Rooftop Dining • Wi-Fi • Courtyard', image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80' },
    { name: 'Pinecrest Alpine Lodge', city: 'Manali', tier: 'Mid-Range', rating: 4.8, price: 2600, amenities: 'Valley View • Bonfire • Heater', image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80' },
    { name: 'Nomad Nest Boutique Hostel', city: 'Rishikesh', tier: 'Budget', rating: 4.6, price: 950, amenities: 'Co-work Cafe • River Walk • Wi-Fi', image: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=800&q=80' }
  ],
  restaurants: [
    { name: 'Thalassa Coastal Kitchen', city: 'Goa', cuisine: 'Seafood & Mediterranean', diet: 'Non-Veg & Veg', rating: 4.8, costForTwo: 1600, dish: 'Grilled Prawn Platter', image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80' },
    { name: 'Chokhi Royal Thali', city: 'Jaipur', cuisine: 'Rajasthani', diet: 'Pure Veg', rating: 4.9, costForTwo: 1100, dish: 'Dal Baati Churma', image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80' },
    { name: 'Mountain Brew & Bakehouse', city: 'Manali', cuisine: 'Cafe & Tibetan', diet: 'Veg & Vegan', rating: 4.7, costForTwo: 750, dish: 'Hot Thukpa & Apple Pie', image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80' },
    { name: 'Spice Garden Backwater Deck', city: 'Kerala', cuisine: 'Malabar Coastal', diet: 'Non-Veg & Veg', rating: 4.8, costForTwo: 1200, dish: 'Appam with Coconut Stew', image: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=800&q=80' }
  ],
  touristPlaces: [
    { name: 'Amber Fort & Maota Lake', city: 'Jaipur', timing: '8:00 AM – 5:30 PM', fee: '₹100', bestTime: 'Morning Sunset', image: 'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=800&q=80' },
    { name: 'Chapora Fort Sunset Point', city: 'Goa', timing: '6:00 AM – 7:00 PM', fee: 'Free', bestTime: '5:15 PM', image: 'https://images.unsplash.com/photo-1587922546307-776227941871?auto=format&fit=crop&w=800&q=80' },
    { name: 'Solang Valley Ridge', city: 'Manali', timing: '9:00 AM – 6:00 PM', fee: 'Free (Rides extra)', bestTime: 'Morning', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=800&q=80' },
    { name: 'Eravikulam Tea Hills', city: 'Kerala', timing: '7:30 AM – 4:00 PM', fee: '₹200', bestTime: 'Early Morning', image: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=800&q=80' }
  ],
  hiddenPlaces: [
    { name: 'Kakolem (Tiger) Secret Beach', city: 'South Goa', crowd: 'Very Low Crowd', tip: 'Descend the stone steps past Cola Road for a private cove.', image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80' },
    { name: 'Panna Meena Ka Kund', city: 'Jaipur', crowd: 'Low Crowd', tip: 'Visit before 8:30 AM for symmetrical stepwell photography.', image: 'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=800&q=80' },
    { name: 'Jana Waterfall Trail', city: 'Near Manali', crowd: 'Low Crowd', tip: 'Try the hot local siddu & rajma chawal at the wooden shack.', image: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=800&q=80' },
    { name: 'Munroe Island Canoe Canals', city: 'Kerala', crowd: 'Quiet Escape', tip: 'Book a 6:30 AM narrow country boat through mangrove tunnels.', image: 'https://images.unsplash.com/photo-1593693411515-c20261bcad6e?auto=format&fit=crop&w=800&q=80' }
  ],
  transit: [
    { mode: 'Train', name: '12015 Ajmer Shatabdi Express', from: 'Delhi', to: 'Jaipur', dep: '06:10 AM', arr: '10:45 AM', duration: '4h 35m', fare: '₹780', classType: 'AC Chair Car' },
    { mode: 'Bus', name: 'Himsuta AC Volvo Sleeper', from: 'Delhi', to: 'Manali', dep: '08:30 PM', arr: '08:15 AM', duration: '11h 45m', fare: '₹1,450', classType: '2+2 Semi-Sleeper' },
    { mode: 'Train', name: '12051 Jan Shatabdi Express', from: 'Mumbai', to: 'Goa (Madgaon)', dep: '05:25 AM', arr: '02:10 PM', duration: '8h 45m', fare: '₹690', classType: 'Vistadome / CC' },
    { mode: 'Bus', name: 'KSRTC Swift Garuda AC', from: 'Bengaluru', to: 'Munnar', dep: '09:45 PM', arr: '07:30 AM', duration: '9h 45m', fare: '₹1,180', classType: 'AC Sleeper' }
  ],
  rentals: [
    { type: 'Bike', name: 'Honda Activa 6G', fuel: 'Petrol • Automatic', city: 'Goa / Jaipur', rate: 450, deposit: '₹1,000', image: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=800&q=80' },
    { type: 'Bike', name: 'Royal Enfield Himalayan 450', fuel: 'Petrol • Manual', city: 'Manali / Leh', rate: 1400, deposit: '₹3,000', image: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=800&q=80' },
    { type: 'Car', name: 'Maruti Swift ZXI', fuel: 'Petrol • Automatic', city: 'Goa / Kerala', rate: 1950, deposit: '₹4,000', image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=800&q=80' },
    { type: 'Car', name: 'Mahindra Thar 4x4', fuel: 'Diesel • Manual', city: 'Manali / Udaipur', rate: 3600, deposit: '₹6,000', image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=800&q=80' }
  ],
  foods: [
    { name: 'Goan Fish Curry & Poi', city: 'Goa', spice: 'Medium Spice', price: '₹220', tag: 'Coastal Classic', image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=800&q=80' },
    { name: 'Pyaaz Kachori & Lassi', city: 'Jaipur', spice: 'Mild-Medium', price: '₹80', tag: 'Street Icon', image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80' },
    { name: 'Himachali Siddu with Ghee', city: 'Manali', spice: 'Savory Herb', price: '₹120', tag: 'Mountain Warmth', image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80' },
    { name: 'Kerala Sadya & Payasam', city: 'Kerala', spice: 'Balanced', price: '₹280', tag: 'Pure Veg Feast', image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80' }
  ],
  history: [
    {
      place: 'Jaipur — The Pink City',
      era: 'Founded 1727 CE by Maharaja Sawai Jai Singh II',
      highlights: [
        'First planned grid-system city in India based on Vastu Shastra & Shilpa Shastra.',
        'Painted terracotta pink in 1876 to symbolize hospitality during a royal visit.',
        'Home to UNESCO World Heritage sites: Jantar Mantar observatory and Amber Fort.'
      ],
      etiquette: 'Dress modestly at temples, remove footwear at sacred thresholds, and bargain politely at Johari Bazaar.'
    },
    {
      place: 'Goa — Konkan & Indo-Portuguese Coast',
      era: 'Kadamba Dynasty (10th Century) to Portuguese Era (1510–1961)',
      highlights: [
        'Old Goa houses 16th-century baroque cathedrals including Basilica of Bom Jesus.',
        'Blends Konkani coastal traditions with Latin quarter architecture in Fontainhas.',
        'Fort Aguada (1612) guarded the Mandovi estuary against maritime invasions.'
      ],
      etiquette: 'Carry beachwear only on beaches (cover up in town), and respect quiet siesta hours (1–4 PM) in heritage villages.'
    },
    {
      place: 'Manali — Valley of the Gods',
      era: 'Ancient Kullu Principality & Tibetan Trade Corridor',
      highlights: [
        'Named after sage Manu, linked to the Hadimba Devi Pagoda Temple built in 1553 CE.',
        'Old Manali preserves centuries-old Kath-Kuni timber-and-stone earthquake-resilient homes.',
        'Gateway to Rohtang Pass and the historic Lahaul-Spiti Himalayan trail.'
      ],
      etiquette: 'Carry reusable water bottles to keep mountain streams clean and ask before photographing local elders.'
    }
  ],
  phrases: [
    { en: 'Hello, how are you?', hi: 'नमस्ते, आप कैसे हैं? (Namaste, aap kaise hain?)', es: 'Hola, ¿cómo estás?', fr: 'Bonjour, comment allez-vous ?', ja: 'こんにちは、お元気ですか？ (Konnichiwa, ogenki desu ka?)', cat: 'Greetings' },
    { en: 'How much does this cost?', hi: 'यह कितने का है? (Yeh kitne ka hai?)', es: '¿Cuánto cuesta esto?', fr: 'Combien ça coûte ?', ja: 'これはいくらですか？ (Kore wa ikura desu ka?)', cat: 'Shopping' },
    { en: 'Where is the nearest train station?', hi: 'सबसे नज़दीकी रेलवे स्टेशन कहाँ है?', es: '¿Dónde está la estación de tren más cercana?', fr: 'Où est la gare la plus proche ?', ja: '一番近い駅はどこですか？', cat: 'Transport' },
    { en: 'Please bring vegetarian food.', hi: 'कृपया शाकाहारी भोजन लाएं।', es: 'Por favor, traiga comida vegetariana.', fr: 'Apportez un plat végétarien, s’il vous plaît.', ja: 'ベジタリアン料理をお願いします。', cat: 'Dining' },
    { en: 'Thank you very much!', hi: 'बहुत बहुत धन्यवाद! (Bahut dhanyavaad!)', es: '¡Muchas gracias!', fr: 'Merci beaucoup !', ja: 'ありがとうございます！(Arigatō gozaimasu!)', cat: 'Greetings' },
    { en: 'I need help / emergency.', hi: 'मुझे मदद चाहिए। (Mujhe madad chahiye.)', es: 'Necesito ayuda.', fr: "J'ai besoin d'aide.", ja: '助けてください。(Tasukete kudasai.)', cat: 'Emergency' }
  ]
};
