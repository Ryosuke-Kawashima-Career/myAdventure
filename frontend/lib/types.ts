export type ServiceType = 'FLIGHT' | 'HOTEL' | 'RESTAURANT' | 'TRANSIT';

export interface CandidateDTO {
  id: string;
  serviceType: ServiceType;
  summary: string;
  origin: string;
  destination: string;
  serviceDateTime: string; // ISO string
  price: number;
  currency: string;
  details: string;
}

export interface SearchParams {
  origin: string;
  destination: string;
  departureDate: string;
  returnDate?: string;
  serviceTypes?: ServiceType[];
}

export interface ItineraryItem {
  id: string;
  serviceType: ServiceType;
  summary: string;
  origin: string;
  destination: string;
  serviceDateTime: string; // ISO string
  price: number;
  currency: string;
  details: string;
  status: string;
  bookedAt: string;
  procedures: string[];
}
