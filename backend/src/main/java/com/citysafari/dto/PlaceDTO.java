package com.citysafari.dto;

public class PlaceDTO {
    private String name;
    private String type;
    private Double rating;
    private String description;
    private String location;

    public PlaceDTO() {}

    public PlaceDTO(String name, String type, Double rating, String description, String location) {
        this.name = name;
        this.type = type;
        this.rating = rating;
        this.description = description;
        this.location = location;
    }

    // Explicit getters to support IDEs when Lombok processing is disabled
    public String getName() { return name; }
    public String getType() { return type; }
    public Double getRating() { return rating; }
    public String getDescription() { return description; }
    public String getLocation() { return location; }

    // Setters used by some scrapers
    public void setName(String name) { this.name = name; }
    public void setType(String type) { this.type = type; }
    public void setRating(Double rating) { this.rating = rating; }
    public void setDescription(String description) { this.description = description; }
    public void setLocation(String location) { this.location = location; }
}
