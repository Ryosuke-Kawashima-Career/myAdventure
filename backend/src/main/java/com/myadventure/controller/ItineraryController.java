package com.myadventure.controller;

import com.myadventure.dto.ItineraryItemDTO;
import com.myadventure.service.ItineraryService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/itinerary")
public class ItineraryController {

    private final ItineraryService itineraryService;

    public ItineraryController(ItineraryService itineraryService) {
        this.itineraryService = itineraryService;
    }

    @GetMapping("/{sessionId}")
    public List<ItineraryItemDTO> getItinerary(@PathVariable String sessionId) {
        return itineraryService.getItinerary(sessionId);
    }
}
