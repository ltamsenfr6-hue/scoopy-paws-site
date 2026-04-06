import type { AddressResult } from "./types";

// Service center: Taylor, MI
const CENTER_LAT = 42.2403;
const CENTER_LNG = -83.2697;
const MAX_RADIUS_MILES = 15;

function haversine(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 3958.8; // miles
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function isInServiceArea(lat: number, lng: number): boolean {
  return haversine(CENTER_LAT, CENTER_LNG, lat, lng) <= MAX_RADIUS_MILES;
}

// Presentation mode: accept any non-empty address and mock success.
// Real Nominatim geocoding will be added in a future phase.
export async function geocodeAddress(address: string): Promise<AddressResult | null> {
  const trimmed = address.trim();
  if (!trimmed || trimmed.length < 5) return null;

  // Mock: return center of service area so address checker always passes
  return {
    address: trimmed,
    addressDisplay: trimmed,
    lat: CENTER_LAT,
    lng: CENTER_LNG,
  };
}
