export type ImagePlaceholder = {
  id: string;
  description: string;
  imageUrl: string;
  imageHint: string;
};

export type Service = {
  id: string;
  name: string;
  description: string;
  rating: number;
};

export type LatLng = {
  lat: number;
  lng: number;
};

export type Technician = {
  id: string;
  name: string;
  specialty: string;
  rating: number;
  reviews: number;
  avatarUrl: string;
  bio: string;
  phone: string;
  locationCoords: LatLng;
};

export type User = {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  memberSince: string;
  location: string;
  phone: string;
};

export type Order = {
  id: string;
  userId: string;
  technicianId: string;
  serviceName: string;
  date: string;
  status: 'Pending' | 'On the way' | 'In Progress' | 'Completed' | 'Cancelled';
  cost: number;
  etaMinutes: number;
  customerLocationCoords: LatLng;
};

export type Transaction = {
    id: string;
    userId: string;
    orderId?: string;
    amount: number;
    date: string;
    type: 'credit' | 'debit';
    description: string;
}
