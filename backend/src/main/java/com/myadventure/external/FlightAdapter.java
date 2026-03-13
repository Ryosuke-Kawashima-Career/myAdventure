package com.myadventure.external;

import com.myadventure.dto.CandidateDTO;
import com.myadventure.dto.SearchRequestDTO;
import com.myadventure.model.enums.ServiceType;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Component
public class FlightAdapter {
    public List<CandidateDTO> search(SearchRequestDTO req) {
        return List.of(
            new CandidateDTO(UUID.randomUUID().toString(), ServiceType.FLIGHT,
                req.origin() + " → " + req.destination() + " (Economy)",
                req.origin(), req.destination(),
                req.departureDate().atTime(9, 0),
                new BigDecimal("320.00"), "USD",
                "Non-stop · 11h 30m · Airline AA101"),
            new CandidateDTO(UUID.randomUUID().toString(), ServiceType.FLIGHT,
                req.origin() + " → " + req.destination() + " (Business)",
                req.origin(), req.destination(),
                req.departureDate().atTime(14, 30),
                new BigDecimal("950.00"), "USD",
                "Non-stop · 11h 30m · Airline AA205")
        );
    }
}
