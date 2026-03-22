package com.myadventure.config;

import com.myadventure.model.Reservation;
import com.myadventure.model.enums.ServiceType;
import com.myadventure.repository.ReservationRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

/**
 * Seeds demo reservations for the "demo-session" so the itinerary page
 * has data to display without requiring a full cart/booking flow.
 * Remove or replace once Phase 4 (Cart & Booking) is complete.
 */
@Component
public class DataInitializer implements CommandLineRunner {

    private final ReservationRepository reservationRepository;

    public DataInitializer(ReservationRepository reservationRepository) {
        this.reservationRepository = reservationRepository;
    }

    @Override
    public void run(String... args) {
        LocalDateTime now = LocalDateTime.now();

        List<Reservation> samples = List.of(
                Reservation.builder()
                        .id(UUID.randomUUID().toString())
                        .sessionId("demo-session")
                        .serviceType(ServiceType.FLIGHT)
                        .externalId("AA101")
                        .summary("NYC → TYO (Economy)")
                        .origin("NYC").destination("TYO")
                        .serviceDateTime(LocalDateTime.of(2026, 4, 1, 9, 0))
                        .price(new BigDecimal("320.00")).currency("USD")
                        .details("Non-stop · 11h 30m · Airline AA101")
                        .status("CONFIRMED").bookedAt(now)
                        .build(),

                Reservation.builder()
                        .id(UUID.randomUUID().toString())
                        .sessionId("demo-session")
                        .serviceType(ServiceType.TRANSIT)
                        .externalId("NRT-EXPRESS")
                        .summary("Narita Airport → City Centre")
                        .origin("TYO").destination("TYO")
                        .serviceDateTime(LocalDateTime.of(2026, 4, 1, 21, 30))
                        .price(new BigDecimal("18.00")).currency("USD")
                        .details("Express Train · 15 min · Non-stop")
                        .status("CONFIRMED").bookedAt(now)
                        .build(),

                Reservation.builder()
                        .id(UUID.randomUUID().toString())
                        .sessionId("demo-session")
                        .serviceType(ServiceType.HOTEL)
                        .externalId("GRAND-TYO")
                        .summary("Grand Hotel Tokyo")
                        .origin("NYC").destination("TYO")
                        .serviceDateTime(LocalDateTime.of(2026, 4, 1, 15, 0))
                        .price(new BigDecimal("120.00")).currency("USD")
                        .details("4★ · City centre · Free WiFi · Breakfast included")
                        .status("CONFIRMED").bookedAt(now)
                        .build(),

                Reservation.builder()
                        .id(UUID.randomUUID().toString())
                        .sessionId("demo-session")
                        .serviceType(ServiceType.RESTAURANT)
                        .externalId("SUSHI-SAITO")
                        .summary("Sushi Saito Tokyo")
                        .origin("NYC").destination("TYO")
                        .serviceDateTime(LocalDateTime.of(2026, 4, 2, 19, 0))
                        .price(new BigDecimal("85.00")).currency("USD")
                        .details("Omakase · ★4.9 · Reservation required · 10-course tasting menu")
                        .status("CONFIRMED").bookedAt(now)
                        .build()
        );

        reservationRepository.saveAll(samples);
    }
}
