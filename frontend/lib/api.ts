const BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:8080';

export async function searchCandidates(params: {
  origin: string;
  destination: string;
  departureDate: string;
  returnDate?: string;
  serviceTypes?: string[];
}): Promise<import('./types').CandidateDTO[]> {
  const query = new URLSearchParams({ origin: params.origin, destination: params.destination, departureDate: params.departureDate });
  if (params.returnDate) query.set('returnDate', params.returnDate);
  if (params.serviceTypes?.length) params.serviceTypes.forEach(t => query.append('serviceTypes', t));

  const res = await fetch(`${BASE_URL}/api/search?${query}`);
  if (!res.ok) throw new Error(`Search failed: ${res.statusText}`);
  return res.json();
}
