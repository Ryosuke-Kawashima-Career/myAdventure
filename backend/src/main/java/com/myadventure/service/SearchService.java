package com.myadventure.service;

import com.myadventure.dto.CandidateDTO;
import com.myadventure.dto.SearchRequestDTO;
import com.myadventure.external.*;
import com.myadventure.model.enums.ServiceType;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class SearchService {

    private final FlightAdapter flightAdapter;
    private final HotelAdapter hotelAdapter;
    private final RestaurantAdapter restaurantAdapter;
    private final TransitAdapter transitAdapter;

    public SearchService(FlightAdapter flightAdapter, HotelAdapter hotelAdapter,
                         RestaurantAdapter restaurantAdapter, TransitAdapter transitAdapter) {
        this.flightAdapter = flightAdapter;
        this.hotelAdapter = hotelAdapter;
        this.restaurantAdapter = restaurantAdapter;
        this.transitAdapter = transitAdapter;
    }

    public List<CandidateDTO> search(SearchRequestDTO req) {
        List<ServiceType> types = req.serviceTypes() != null ? req.serviceTypes()
                : List.of(ServiceType.values());

        List<CandidateDTO> results = new ArrayList<>();
        if (types.contains(ServiceType.FLIGHT))     results.addAll(flightAdapter.search(req));
        if (types.contains(ServiceType.HOTEL))      results.addAll(hotelAdapter.search(req));
        if (types.contains(ServiceType.RESTAURANT)) results.addAll(restaurantAdapter.search(req));
        if (types.contains(ServiceType.TRANSIT))    results.addAll(transitAdapter.search(req));
        return results;
    }
}
