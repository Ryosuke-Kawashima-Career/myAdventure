package com.myadventure.controller;

import com.myadventure.dto.CandidateDTO;
import com.myadventure.dto.SearchRequestDTO;
import com.myadventure.model.enums.ServiceType;
import com.myadventure.service.SearchService;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/search")
public class SearchController {

    private final SearchService searchService;

    public SearchController(SearchService searchService) {
        this.searchService = searchService;
    }

    @GetMapping
    public List<CandidateDTO> search(
            @RequestParam String origin,
            @RequestParam String destination,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate departureDate,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate returnDate,
            @RequestParam(required = false) List<ServiceType> serviceTypes) {

        SearchRequestDTO req = new SearchRequestDTO(origin, destination, departureDate, returnDate, serviceTypes);
        return searchService.search(req);
    }
}
