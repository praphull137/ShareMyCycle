export interface Cycle {
  id: string;
  name: string;
  type: "city" | "mtb" | "road";
  gear: boolean;
  locationName: string;
  lat: number;
  lng: number;
  isAvailableNow: boolean;
  nextAvailableTime?: string;
  rating: number;
  description?: string;
  condition?: "excellent" | "good" | "fair";
  image?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
}

export interface Booking {
  id: string;
  cycleId: string;
  userId: string;
  startTime: string;
  endTime: string;
  pointsEarned: number;
  distanceKm: number;
}
