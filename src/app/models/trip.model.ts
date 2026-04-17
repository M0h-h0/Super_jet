export interface Trip {
  id: number;
  bus_id: number;
  route_id: number;
  arrival_time: string;
  total_seats: number;
  available_seats: number;
  price: number;
}

export interface Route {
  id: number;
  from_location: string;
  to_location: string;
}

export interface Bus {
  id: number;
  plate_number: string;
  marque: string;
  type: string;
  capacity: number;
  total_seats: number;
  available_seats: number;
}

export interface Ticket {
  id: number;
  trip_id: number;
  passenger_name: string;
  seat_number: string;
  booking_date: string;
  payment_method: string;
  status: string;
}

export interface Country {
  id: number;
  country_name: string;
}
