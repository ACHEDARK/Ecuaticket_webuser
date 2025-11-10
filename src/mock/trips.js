export const trips = [
  {
    id: '1',
    origin: 'Quito',
    destination: 'Guayaquil',
    departureTime: '08:30',
    arrivalTime: '10:30',
    operator: 'AndesBus',
    price: 20.99,
    features: ['Económico', 'Directo'],
    stops: 0,
  },
  {
    id: '2',
    origin: 'Quito',
    destination: 'Guayaquil',
    departureTime: '14:15',
    arrivalTime: '16:45',
    operator: 'SierraExpress',
    price: 15.40,
    features: ['Confort', 'WiFi', 'Snacks'],
    stops: 1,
  },
  {
    id: '3',
    origin: 'Quito',
    destination: 'Guayaquil',
    departureTime: '18:00',
    arrivalTime: '20:30',
    operator: 'CoastalLines',
    price: 25.50,
    features: ['WiFi', 'Snacks'],
    stops: 0,
  },
];

export const upcomingTrips = [
  {
    id: 'upcoming-1',
    origin: 'Quito',
    destination: 'Guayaquil',
    departureTime: '08:30',
    date: '2025-10-12',
    operator: 'AndesBus',
    status: 'Confirmado',
    seat: '2C',
    ticketId: 'ETK-9F4C2A',
  },
];
