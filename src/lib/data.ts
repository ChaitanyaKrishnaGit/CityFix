import { Service, Technician, User, Order, Transaction } from './types';

export const services: Service[] = [
  { id: 'plumbing', name: 'Plumbing', description: 'Fix leaks, clogs, and all your plumbing needs.', rating: 4.8 },
  { id: 'electrical', name: 'Electrical', description: 'Wiring, fixture installation, and electrical safety checks.', rating: 4.9 },
  { id: 'carpentry', name: 'Carpentry', description: 'Custom furniture, repairs, and wood work.', rating: 4.7 },
  { id: 'painting', name: 'Painting', description: 'Interior and exterior painting services.', rating: 4.8 },
  { id: 'ac_repair', name: 'AC Repair', description: 'AC servicing, repairs, and installation.', rating: 4.6 },
  { id: 'appliance_repair', name: 'Appliance Repair', description: 'Get your home appliances fixed by experts.', rating: 4.7 },
];

export const technicians: Technician[] = [
  {
    id: 'tech_01',
    name: 'Rajesh Kumar',
    specialty: 'Plumbing',
    rating: 4.9,
    reviews: 125,
    avatarUrl: 'https://picsum.photos/seed/tech_01/200/200',
    bio: '10+ years of experience in residential and commercial plumbing. Quick and reliable service.',
    phone: '+91-9876543210',
    locationCoords: { lat: 12.98, lng: 77.6 }
  },
  {
    id: 'tech_02',
    name: 'Suresh Singh',
    specialty: 'Electrical',
    rating: 4.8,
    reviews: 98,
    avatarUrl: 'https://picsum.photos/seed/tech_02/200/200',
    bio: 'Certified electrician specializing in smart home installations and safety audits.',
    phone: '+91-9876543211',
    locationCoords: { lat: 12.96, lng: 77.58 }
  },
  {
    id: 'tech_03',
    name: 'Anil Sharma',
    specialty: 'Plumbing',
    rating: 4.8,
    reviews: 85,
    avatarUrl: 'https://picsum.photos/seed/tech_03/200/200',
    bio: 'Expert in fixing complex pipe leakages and bathroom fittings. Available 24/7.',
    phone: '+91-9876543212',
    locationCoords: { lat: 12.93, lng: 77.62 }
  },
  {
    id: 'tech_04',
    name: 'Vikram Mehta',
    specialty: 'AC Repair',
    rating: 4.7,
    reviews: 150,
    avatarUrl: 'https://picsum.photos/seed/tech_04/200/200',
    bio: 'Specialized in all brands of AC servicing and repair. Fast and efficient.',
    phone: '+91-9876543213',
    locationCoords: { lat: 12.91, lng: 77.64 }
  }
];

export const users: User[] = [
  {
    id: 'user_01',
    name: 'Priya Patel',
    email: 'priya@example.com',
    avatarUrl: 'https://picsum.photos/seed/user_01/200/200',
    memberSince: '2023-05-10T00:00:00.000Z',
    location: 'Koramangala, Bengaluru',
    phone: '+91-8765432109'
  }
];

export const orders: Order[] = [
  {
    id: 'ord_001',
    userId: 'user_01',
    technicianId: 'tech_01',
    serviceName: 'Leaky Faucet Repair',
    date: '2024-07-20T10:00:00.000Z',
    status: 'On the way',
    cost: 499,
    etaMinutes: 15,
    customerLocationCoords: { lat: 12.935, lng: 77.624 }
  },
  {
    id: 'ord_002',
    userId: 'user_01',
    technicianId: 'tech_02',
    serviceName: 'Install new ceiling fan',
    date: '2024-07-18T14:30:00.000Z',
    status: 'Completed',
    cost: 750,
    etaMinutes: 0,
    customerLocationCoords: { lat: 12.935, lng: 77.624 }
  },
  {
    id: 'ord_003',
    userId: 'user_01',
    technicianId: 'tech_04',
    serviceName: 'AC General Servicing',
    date: '2024-06-15T11:00:00.000Z',
    status: 'Completed',
    cost: 1200,
    etaMinutes: 0,
    customerLocationCoords: { lat: 12.935, lng: 77.624 }
  },
   {
    id: 'ord_004',
    userId: 'user_01',
    technicianId: 'tech_03',
    serviceName: 'Unclog kitchen sink',
    date: '2024-05-30T09:00:00.000Z',
    status: 'Cancelled',
    cost: 300,
    etaMinutes: 0,
    customerLocationCoords: { lat: 12.935, lng: 77.624 }
  }
];

export const transactions: Transaction[] = [
  {
    id: 'txn_01',
    userId: 'user_01',
    orderId: 'ord_002',
    amount: 750,
    date: '2024-07-18T16:00:00.000Z',
    type: 'debit',
    description: 'Payment for Ceiling Fan Installation'
  },
  {
    id: 'txn_02',
    userId: 'user_01',
    orderId: 'ord_003',
    amount: 1200,
    date: '2024-06-15T13:00:00.000Z',
    type: 'debit',
    description: 'Payment for AC Servicing'
  },
  {
    id: 'txn_03',
    userId: 'user_01',
    amount: 500,
    date: '2024-06-10T10:00:00.000Z',
    type: 'credit',
    description: 'Wallet refund from promotion'
  }
];
