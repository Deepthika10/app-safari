package com.citysafari.dto;

import java.util.List;

public class DestinationReportDTO {
    private String source;
    private String destination;
    private List<TransportDTO> transport;
    private List<PlaceDTO> places;
    private List<RestaurantDTO> food;
    private List<EventDTO> events;
    private WeatherDTO weather;

    // Explicit no-args constructor
    public DestinationReportDTO() {}

    // Explicit all-args constructor used by ReportService
    public DestinationReportDTO(String source, String destination,
                                List<TransportDTO> transport,
                                List<PlaceDTO> places,
                                List<RestaurantDTO> food,
                                List<EventDTO> events,
                                WeatherDTO weather) {
        this.source = source;
        this.destination = destination;
        this.transport = transport;
        this.places = places;
        this.food = food;
        this.events = events;
        this.weather = weather;
    }

    // Explicit getters to support IDEs when Lombok processing is disabled
    public String getSource() { return source; }
    public String getDestination() { return destination; }
    public List<TransportDTO> getTransport() { return transport; }
    public List<PlaceDTO> getPlaces() { return places; }
    public List<RestaurantDTO> getFood() { return food; }
    public List<EventDTO> getEvents() { return events; }
    public WeatherDTO getWeather() { return weather; }
}
