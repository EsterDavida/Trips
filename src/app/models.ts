export interface User {
  id: string;
  name: string;
  email: string;
  password?: string; 
  isAdmin: boolean;
}

export interface Trip {
  id: string;
  name: string;
  destination: string;
  startDate: string;
  endDate: string;
  price: number;
  description: string;
  image: string;
}

export interface Booking {
  id: string;
  tripId: string | number;
  userId: string | number;
  people: number;
}