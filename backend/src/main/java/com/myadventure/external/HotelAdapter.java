package com.myadventure.external;

import com.myadventure.dto.CandidateDTO;
import com.myadventure.dto.SearchRequestDTO;
import com.myadventure.model.enums.ServiceType;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.util.List;
import java.util.UUID;

@Component
public class HotelAdapter {
    public List<CandidateDTO> search(SearchRequestDTO req) {
        return List.of(
            new CandidateDTO(UUID.randomUUID().toString(), ServiceType.HOTEL,
                "Grand Hotel " + req.destination(),
                req.origin(), req.destination(),
                req.departureDate().atTime(15, 0),
                new BigDecimal("120.00"), "USD",
                "4★ · City centre · Free WiFi · Breakfast included"),
            new CandidateDTO(UUID.randomUUID().toString(), ServiceType.HOTEL,
                "Budget Inn " + req.destination(),
                req.origin(), req.destination(),
                req.departureDate().atTime(15, 0),
                new BigDecimal("55.00"), "USD",
                "2★ · Near airport · Free parking")
        );
    }
}
