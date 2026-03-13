package com.myadventure.service;

import com.myadventure.dto.CandidateDTO;
import com.myadventure.dto.SearchRequestDTO;
import com.myadventure.external.*;
import com.myadventure.model.enums.ServiceType;
import org.junit.jupiter.api.Test;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

class SearchServiceTest {

    private final FlightAdapter flightAdapter = mock(FlightAdapter.class);
    private final HotelAdapter hotelAdapter = mock(HotelAdapter.class);
    private final RestaurantAdapter restaurantAdapter = mock(RestaurantAdapter.class);
    private final TransitAdapter transitAdapter = mock(TransitAdapter.class);

    private final SearchService service = new SearchService(
            flightAdapter, hotelAdapter, restaurantAdapter, transitAdapter);

    private CandidateDTO mockCandidate(ServiceType type) {
        return new CandidateDTO(UUID.randomUUID().toString(), type, "Test", "A", "B",
                LocalDateTime.now(), new BigDecimal("10"), "USD", "details");
    }

    @Test
    void returnsAllServiceTypes_whenNoFilterSpecified() {
        when(flightAdapter.search(any())).thenReturn(List.of(mockCandidate(ServiceType.FLIGHT)));
        when(hotelAdapter.search(any())).thenReturn(List.of(mockCandidate(ServiceType.HOTEL)));
        when(restaurantAdapter.search(any())).thenReturn(List.of(mockCandidate(ServiceType.RESTAURANT)));
        when(transitAdapter.search(any())).thenReturn(List.of(mockCandidate(ServiceType.TRANSIT)));

        SearchRequestDTO req = new SearchRequestDTO("NYC", "TYO", LocalDate.now(), null, null);
        List<CandidateDTO> results = service.search(req);

        assertThat(results).hasSize(4);
    }

    @Test
    void returnsOnlyFlights_whenFilteredByFlight() {
        when(flightAdapter.search(any())).thenReturn(List.of(mockCandidate(ServiceType.FLIGHT)));

        SearchRequestDTO req = new SearchRequestDTO("NYC", "TYO", LocalDate.now(), null,
                List.of(ServiceType.FLIGHT));
        List<CandidateDTO> results = service.search(req);

        assertThat(results).hasSize(1);
        assertThat(results.get(0).serviceType()).isEqualTo(ServiceType.FLIGHT);
        verifyNoInteractions(hotelAdapter, restaurantAdapter, transitAdapter);
    }
}
