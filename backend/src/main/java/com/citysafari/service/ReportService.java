package com.citysafari.service;

import com.citysafari.dto.*;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ReportService {

    private final TransportService transportService;
    private final PlacesService placesService;
    private final FoodService foodService;
    private final EventsService eventsService;
    private final WeatherService weatherService;

    public ReportService(TransportService transportService,
                         PlacesService placesService,
                         FoodService foodService,
                         EventsService eventsService,
                         WeatherService weatherService) {
        this.transportService = transportService;
        this.placesService = placesService;
        this.foodService = foodService;
        this.eventsService = eventsService;
        this.weatherService = weatherService;
    }

    public DestinationReportDTO buildReport(String source, String destination) {
        List<TransportDTO> transport = transportService.getTransportOptions(source, destination);
        List<PlaceDTO> places = placesService.getPlaces(destination);
        List<RestaurantDTO> food = foodService.getRestaurants(destination);
        List<EventDTO> events = eventsService.getEvents(destination);
        WeatherDTO weather = weatherService.getWeather(destination);

        return new DestinationReportDTO(source, destination, transport, places, food, events, weather);
    }
}
