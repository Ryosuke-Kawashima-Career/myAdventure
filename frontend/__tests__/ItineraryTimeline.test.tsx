import { render, screen } from '@testing-library/react';
import ItineraryTimeline from '@/components/ItineraryTimeline';
import { ItineraryItem } from '@/lib/types';

const flightItem: ItineraryItem = {
  id: '1',
  serviceType: 'FLIGHT',
  summary: 'NYC → TYO (Economy)',
  origin: 'NYC',
  destination: 'TYO',
  serviceDateTime: '2026-04-01T09:00:00',
  price: 320,
  currency: 'USD',
  details: 'Non-stop · 11h 30m · Airline AA101',
  status: 'CONFIRMED',
  bookedAt: '2026-03-22T10:00:00',
  procedures: ['Check in online 24 h before departure', 'Arrive at airport 2 h early'],
};

const hotelItem: ItineraryItem = {
  id: '2',
  serviceType: 'HOTEL',
  summary: 'Grand Hotel Tokyo',
  origin: 'NYC',
  destination: 'TYO',
  serviceDateTime: '2026-04-02T15:00:00',
  price: 120,
  currency: 'USD',
  details: '4★ · City centre · Free WiFi',
  status: 'CONFIRMED',
  bookedAt: '2026-03-22T10:00:00',
  procedures: ['Confirm reservation 24 h before arrival'],
};

describe('ItineraryTimeline', () => {
  it('renders a timeline item with summary and details', () => {
    render(<ItineraryTimeline items={[flightItem]} />);
    expect(screen.getByText('NYC → TYO (Economy)')).toBeInTheDocument();
    expect(screen.getByText('Non-stop · 11h 30m · Airline AA101')).toBeInTheDocument();
  });

  it('renders procedure checklist items', () => {
    render(<ItineraryTimeline items={[flightItem]} />);
    expect(screen.getByText('Check in online 24 h before departure')).toBeInTheDocument();
    expect(screen.getByText('Arrive at airport 2 h early')).toBeInTheDocument();
  });

  it('groups items under separate date headers', () => {
    render(<ItineraryTimeline items={[flightItem, hotelItem]} />);
    expect(screen.getByText('NYC → TYO (Economy)')).toBeInTheDocument();
    expect(screen.getByText('Grand Hotel Tokyo')).toBeInTheDocument();
    // Two date headings (April 1 and April 2)
    const headings = screen.getAllByRole('heading', { level: 2 });
    expect(headings).toHaveLength(2);
  });

  it('renders nothing when items array is empty', () => {
    const { container } = render(<ItineraryTimeline items={[]} />);
    expect(container.firstChild).toBeNull();
  });

  it('displays price and currency', () => {
    render(<ItineraryTimeline items={[flightItem]} />);
    expect(screen.getByText('$320')).toBeInTheDocument();
    expect(screen.getByText('USD')).toBeInTheDocument();
  });
});
