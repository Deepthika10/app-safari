package com.citysafari.dto;

public class TransportDTO {
    private String type; // car, train, bus, flight
    private String provider;
    private String route;
    private Double price; // Price in INR
    private String currency; // Currency code
    private Double distanceKm; // Distance in kilometers
    private String duration;
    private String description;

    public TransportDTO() {}

    public TransportDTO(String type, String provider, String route, Double price, String currency, Double distanceKm, String duration, String description) {
        this.type = type;
        this.provider = provider;
        this.route = route;
        this.price = price;
        this.currency = currency;
        this.distanceKm = distanceKm;
        this.duration = duration;
        this.description = description;
    }

    // Backward compatibility constructor
    public TransportDTO(String type, String provider, String route, Double price, String duration, String description) {
        this(type, provider, route, price, "INR", null, duration, description);
    }

    public String getType() { return type; }
    public String getProvider() { return provider; }
    public String getRoute() { return route; }
    public Double getPrice() { return price; }
    public String getCurrency() { return currency; }
    public Double getDistanceKm() { return distanceKm; }
    public String getDuration() { return duration; }
    public String getDescription() { return description; }
}
