package com.myadventure.service;

import com.myadventure.dto.ItineraryItemDTO;
import com.myadventure.model.Reservation;
import com.myadventure.model.enums.ServiceType;
import com.myadventure.repository.ReservationRepository;
import org.junit.jupiter.api.Test;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.Mockito.*;

class ItineraryServiceTest {

    private final ReservationRepository repository = mock(ReservationRepository.class);
    private final ItineraryService service = new ItineraryService(repository);

    private Reservation reservation(ServiceType type, LocalDateTime dt) {
        return Reservation.builder()
                .id(UUID.randomUUID().toString())
                .sessionId("test-session")
                .serviceType(type)
                .summary("Test " + type)
                .origin("NYC").destination("TYO")
                .serviceDateTime(dt)
                .price(BigDecimal.TEN).currency("USD")
                .details("details")
                .status("CONFIRMED")
                .bookedAt(LocalDateTime.now())
                .build();
    }

    @Test
    void returnsSortedChronologically() {
        LocalDateTime later  = LocalDateTime.of(2026, 4, 2, 14, 0);
        LocalDateTime earlier = LocalDateTime.of(2026, 4, 1, 9, 0);

        when(repository.findBySessionIdAndStatusNot("test-session", "CANCELLED"))
                .thenReturn(List.of(
                        reservation(ServiceType.HOTEL, later),
                        reservation(ServiceType.FLIGHT, earlier)
                ));

        List<ItineraryItemDTO> items = service.getItinerary("test-session");

        assertThat(items).hasSize(2);
        assertThat(items.get(0).serviceDateTime()).isEqualTo(earlier);
        assertThat(items.get(1).serviceDateTime()).isEqualTo(later);
    }

    @Test
    void attachesProceduresPerServiceType() {
        when(repository.findBySessionIdAndStatusNot("test-session", "CANCELLED"))
                .thenReturn(List.of(reservation(ServiceType.FLIGHT, LocalDateTime.now())));

        List<ItineraryItemDTO> items = service.getItinerary("test-session");

        assertThat(items).hasSize(1);
        assertThat(items.get(0).serviceType()).isEqualTo(ServiceType.FLIGHT);
        assertThat(items.get(0).procedures()).isNotEmpty();
        assertThat(items.get(0).procedures()).contains("Check in online 24 h before departure");
    }

    @Test
    void excludesCancelledReservations() {
        when(repository.findBySessionIdAndStatusNot("test-session", "CANCELLED"))
                .thenReturn(List.of());

        List<ItineraryItemDTO> items = service.getItinerary("test-session");

        assertThat(items).isEmpty();
        verify(repository).findBySessionIdAndStatusNot("test-session", "CANCELLED");
    }

    @Test
    void returnsEmptyList_whenNoReservations() {
        when(repository.findBySessionIdAndStatusNot("unknown-session", "CANCELLED"))
                .thenReturn(List.of());

        List<ItineraryItemDTO> items = service.getItinerary("unknown-session");

        assertThat(items).isEmpty();
    }
}
