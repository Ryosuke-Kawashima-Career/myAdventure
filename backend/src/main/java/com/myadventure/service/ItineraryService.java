package com.myadventure.service;

import com.myadventure.dto.ItineraryItemDTO;
import com.myadventure.model.Reservation;
import com.myadventure.model.enums.ServiceType;
import com.myadventure.repository.ReservationRepository;
import org.springframework.stereotype.Service;

import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class ItineraryService {

    private static final Map<ServiceType, List<String>> PROCEDURES = Map.of(
            ServiceType.FLIGHT, List.of(
                    "Check in online 24 h before departure",
                    "Arrive at airport 2 h early",
                    "Gate closes 30 min before departure"
            ),
            ServiceType.HOTEL, List.of(
                    "Confirm reservation 24 h before arrival",
                    "Standard check-in: 3:00 PM",
                    "Standard check-out: 11:00 AM"
            ),
            ServiceType.RESTAURANT, List.of(
                    "Confirm reservation the day before",
                    "Arrive 5 min before booking time",
                    "Cancellation: notify at least 2 h ahead"
            ),
            ServiceType.TRANSIT, List.of(
                    "Validate ticket before boarding",
                    "Check platform / line number",
                    "Allow extra time during peak hours"
            )
    );

    private final ReservationRepository reservationRepository;

    public ItineraryService(ReservationRepository reservationRepository) {
        this.reservationRepository = reservationRepository;
    }

    public List<ItineraryItemDTO> getItinerary(String sessionId) {
        return reservationRepository
                .findBySessionIdAndStatusNot(sessionId, "CANCELLED")
                .stream()
                .sorted(Comparator.comparing(Reservation::getServiceDateTime))
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    private ItineraryItemDTO toDTO(Reservation r) {
        return new ItineraryItemDTO(
                r.getId(),
                r.getServiceType(),
                r.getSummary(),
                r.getOrigin(),
                r.getDestination(),
                r.getServiceDateTime(),
                r.getPrice(),
                r.getCurrency(),
                r.getDetails(),
                r.getStatus(),
                r.getBookedAt(),
                PROCEDURES.getOrDefault(r.getServiceType(), List.of())
        );
    }
}
