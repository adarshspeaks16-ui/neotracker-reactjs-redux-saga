/**
 * Asteroid Safety Companion Utilities
 * Converts raw NASA data into human-readable, reassuring insights
 */

// Size comparison references (in km)
const SIZE_COMPARISONS = {
  BUS: { value: 0.01, label: "bus-sized" },
  BUILDING: { value: 0.1, label: "building-sized" },
  STADIUM: { value: 0.5, label: "stadium-sized" },
  MOUNTAIN: { value: 1, label: "mountain-sized" },
  LARGE_MOUNTAIN: { value: 10, label: "very large mountain-sized" }
};

// Moon distance reference: 384,400 km
const MOON_DISTANCE_KM = 384400;

/**
 * Calculate a human-readable size comparison
 */
export const getHumanSize = (diameterKm) => {
  const avgDiameter = diameterKm;
  
  if (avgDiameter < SIZE_COMPARISONS.BUS.value) {
    return "tiny (smaller than a bus)";
  } else if (avgDiameter < SIZE_COMPARISONS.BUILDING.value) {
    return "small (bus to building-sized)";
  } else if (avgDiameter < SIZE_COMPARISONS.STADIUM.value) {
    return "medium (building-sized)";
  } else if (avgDiameter < SIZE_COMPARISONS.MOUNTAIN.value) {
    return "large (stadium to mountain-sized)";
  } else {
    return "very large (mountain-sized or bigger)";
  }
};

/**
 * Express distance in relation to Moon distance
 */
export const getRelativeDistance = (distanceKm) => {
  const lunarDistances = distanceKm / MOON_DISTANCE_KM;
  
  if (lunarDistances < 0.3) {
    return `very close (less than ⅓ of Moon's distance)`;
  } else if (lunarDistances < 1) {
    return `closer than the Moon`;
  } else if (lunarDistances < 3) {
    return `around ${Math.round(lunarDistances)}x Moon's distance`;
  } else if (lunarDistances < 10) {
    return `about ${Math.round(lunarDistances)}x Moon's distance`;
  } else {
    return `very far (${Math.round(lunarDistances)}x Moon's distance)`;
  }
};

/**
 * Calculate the "Should I Be Worried?" verdict
 * Returns: { verdict, level, reason }
 * level: 'safe' | 'mild' | 'watch' | 'concern'
 */
export const calculateVerdict = (neo) => {
  const diameterMax = neo.estimated_diameter.kilometers.estimated_diameter_max;
  const missDistanceKm = parseFloat(neo.close_approach_data[0].miss_distance.kilometers);
  const isPotentiallyHazardous = neo.is_potentially_hazardous_asteroid;
  
  // Calculate confidence (based on observation data)
  const firstObservation = new Date(neo.orbital_data.first_observation_date);
  const daysSinceFirstObservation = (new Date() - firstObservation) / (1000 * 60 * 60 * 24);
  const confidence = daysSinceFirstObservation > 365 ? 'high' : daysSinceFirstObservation > 30 ? 'medium' : 'low';
  
  // Safety threshold: Safe if miss distance > 100,000 km
  const isSafeDistance = missDistanceKm > 100000;
  const isSmall = diameterMax < 0.14; // Smaller than typical building
  const isLarge = diameterMax > 1;
  
  let verdict, level, reason;

  if (isSafeDistance && isSmall) {
    verdict = "✓ Safe";
    level = 'safe';
    reason = `This small asteroid will pass far away from Earth. No concern.`;
  } else if (isSafeDistance && !isLarge && !isPotentiallyHazardous) {
    verdict = "✓ Safe";
    level = 'safe';
    reason = `This asteroid will pass safely at a comfortable distance.`;
  } else if (isSafeDistance && isLarge && isPotentiallyHazardous) {
    verdict = "🔍 Watch Closely";
    level = 'watch';
    reason = `Large asteroid flagged for tracking, but it will pass at a safe distance. Scientists monitor this regularly.`;
  } else if (isSafeDistance) {
    verdict = "✓ No Danger";
    level = 'safe';
    reason = `While detected near Earth, this asteroid poses no immediate risk.`;
  } else if (missDistanceKm > 50000 && diameterMax < 0.5) {
    verdict = "🔍 Mild Concern";
    level = 'mild';
    reason = `Close approach, but small size minimizes risk. NASA continues normal monitoring.`;
  } else if (missDistanceKm < 50000 && diameterMax < 0.1) {
    verdict = "🔍 Watch Closely";
    level = 'watch';
    reason = `Very close approach, but tiny asteroid. Monitored by space agencies.`;
  } else if (missDistanceKm < 100000 && isPotentiallyHazardous) {
    verdict = "⚠️ Worth Monitoring";
    level = 'watch';
    reason = `Flagged for safety reason and close approach. Active professional tracking in place.`;
  } else {
    verdict = "✓ Normal";
    level = 'safe';
    reason = `Standard near-Earth object. Catalogued and tracked by NASA.`;
  }

  return {
    verdict,
    level,
    reason,
    confidence,
    isPotentiallyHazardous,
    relativeSize: getHumanSize(diameterMax),
    relativeDistance: getRelativeDistance(missDistanceKm),
    diameterMax: diameterMax.toFixed(3),
    missDistanceKm: missDistanceKm.toFixed(0),
    missDistanceLunar: (missDistanceKm / MOON_DISTANCE_KM).toFixed(1)
  };
};

/**
 * Convert seconds to human-readable countdown
 */
export const formatCountdown = (seconds) => {
  if (seconds <= 0) return "Approaching now";
  
  const days = Math.floor(seconds / 86400);
  const hours = Math.floor((seconds % 86400) / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = Math.floor(seconds % 60);
  
  if (days > 30) return `${Math.floor(days / 30)} month${days >= 60 ? 's' : ''} away`;
  if (days > 0) return `${days}d ${hours}h away`;
  if (hours > 0) return `${hours}h ${minutes}m away`;
  if (minutes > 0) return `${minutes}m ${secs}s away`;
  return `${secs}s away`;
};

/**
 * Get companion message based on verdict
 */
export const getCompanionMessage = (verdict) => {
  const messages = {
    'safe': [
      "Everything looks good. Sleep soundly tonight.",
      "This asteroid is taking a wide path around us.",
      "Safe skies ahead.",
      "No cause for concern—just another visitor passing by."
    ],
    'mild': [
      "Close approach ahead, but the math works out in our favor.",
      "This one's worth a glance, but not a worry.",
      "Scientists are keeping watch. All appears normal."
    ],
    'watch': [
      "Professionals are carefully tracking this one.",
      "It's on the radar, and that's exactly how it should be.",
      "Regular monitoring shows everything proceeding as expected."
    ]
  };
  
  const level = verdict.level;
  const messageList = messages[level] || messages['safe'];
  return messageList[Math.floor(Math.random() * messageList.length)];
};

/**
 * Get real-world impact scenario based on asteroid size
 */
export const getImpactScenario = (diameterKm) => {
  if (diameterKm < 0.001) {
    return {
      size: "Grain of sand",
      impact: "Burns up in atmosphere",
      energy: "Negligible",
      historicalEvent: "Happens thousands of times daily",
      damage: "None - completely harmless"
    };
  } else if (diameterKm < 0.01) {
    return {
      size: "House-sized pebble",
      impact: "Mostly burns up; small bright meteor",
      energy: "Like a large firecracker",
      historicalEvent: "Common meteors we see at night",
      damage: "None if it occurs, visible light show"
    };
  } else if (diameterKm < 0.05) {
    return {
      size: "Small house",
      impact: "Fragments in atmosphere, possible small explosion",
      energy: "Equivalent to 1-10 kilotons TNT",
      historicalEvent: "Similar to Tunguska event (1908) energy",
      damage: "Regional impact if it hit Earth—devastates local area (~1 km radius)"
    };
  } else if (diameterKm < 0.14) {
    return {
      size: "Building-sized (office tower)",
      impact: "Significant atmospheric explosion",
      energy: "Equivalent to 10-100 kilotons TNT",
      historicalEvent: "Hiroshima bomb: 15 kilotons; comparable scale",
      damage: "City-level impact if direct hit—flattens buildings across wide area"
    };
  } else if (diameterKm < 0.4) {
    return {
      size: "Stadium-sized",
      impact: "Global atmospheric effects possible",
      energy: "Equivalent to 100-1000 kilotons TNT",
      historicalEvent: "Most powerful nuclear tests (hundreds of kilotons)",
      damage: "Regional devastation spanning several hundred kilometers"
    };
  } else if (diameterKm < 1) {
    return {
      size: "Mountain-sized",
      impact: "Climate effects, dust in atmosphere",
      energy: "Equivalent to 1000+ megatons TNT",
      historicalEvent: "Largest nuclear bomb ever tested (Tsar Bomba: 50 megatons)",
      damage: "Continental-scale destruction; potential climate impact"
    };
  } else {
    return {
      size: "Very large mountain",
      impact: "Extinction-level event",
      energy: "Equivalent to millions of megatons TNT",
      historicalEvent: "Similar to the asteroid that killed the dinosaurs (66 million years ago)",
      damage: "Global catastrophe; civilization-altering event"
    };
  }
};

/**
 * Get real-world size comparisons
 */
export const getRealWorldComparisons = (diameterKm) => {
  const comparisons = [];
  
  if (diameterKm < 0.001) {
    comparisons.push("Smaller than a grain of sand");
    comparisons.push("Invisible to the naked eye");
  } else if (diameterKm < 0.01) {
    comparisons.push("Smaller than a pebble you'd find at the beach");
    comparisons.push("Similar to a marble");
  } else if (diameterKm < 0.05) {
    comparisons.push("About the size of a small house");
    comparisons.push("Like a 2-3 story residential building");
  } else if (diameterKm < 0.1) {
    comparisons.push("Comparable to a city block");
    comparisons.push("Similar to a large office building");
  } else if (diameterKm < 0.5) {
    comparisons.push("Size of a football stadium");
    comparisons.push("Like several Manhattan-sized blocks");
    comparisons.push("Visible from several miles away");
  } else if (diameterKm < 1) {
    comparisons.push("Mountain-sized");
    comparisons.push("Larger than Mount Fuji's base");
  } else {
    comparisons.push("Larger than Mount Everest");
    comparisons.push("City-sized");
  }
  
  return comparisons;
};

/**
 * Get historical asteroid/meteor context
 */
export const getHistoricalContext = (diameterKm) => {
  if (diameterKm < 0.1) {
    return "Most asteroids this size never reach Earth's surface. Those that do typically burn up in the atmosphere.";
  } else if (diameterKm < 0.5) {
    return "Tunguska event (1908): A ~50-meter asteroid exploded over Siberia, flattening 80 million trees across 2,150 km². Nobody was killed due to remote location.";
  } else if (diameterKm < 1) {
    return "K-T Extinction Event (66 million years ago): A 10+ km asteroid impact led to the extinction of dinosaurs. Modern NASA detection systems ensure we won't be caught off guard.";
  } else {
    return "An asteroid this size is an extinction-level threat. Fortunately, NASA has catalogued nearly all asteroids of this size, and none are on collision course for centuries.";
  }
};

/**
 * Get probability context for near misses
 */
export const getProbabilityContext = (missDistanceKm) => {
  const MOON_DISTANCE = 384400;
  const lunarDistances = missDistanceKm / MOON_DISTANCE;
  
  if (lunarDistances < 0.1) {
    return {
      category: "EXTREMELY CLOSE",
      context: "This is closer than the Moon. Sounds alarming, but space is vast—this is millions of kilometers away.",
      comparison: "Think of two skydivers 'close' to each other at 10,000 feet apart."
    };
  } else if (lunarDistances < 1) {
    return {
      category: "Very Close",
      context: "Within Moon's orbital distance from Earth.",
      comparison: "Like an arrow passing through a room without hitting anything."
    };
  } else if (lunarDistances < 3) {
    return {
      category: "Reasonably Close",
      context: "Relatively nearby in cosmic terms.",
      comparison: "Like a car passing your house from several blocks away."
    };
  } else if (lunarDistances < 10) {
    return {
      category: "Distant",
      context: `${Math.round(lunarDistances)}x farther than the Moon's orbit.`,
      comparison: "About as far from you as the Moon is from Earth, but in a different direction."
    };
  } else {
    return {
      category: "Very Distant",
      context: `${Math.round(lunarDistances)}x farther than the Moon—essentially no risk.`,
      comparison: "Like seeing a plane in the sky when you're in a different state."
    };
  }
};
