package com.citysafari.dto;

public class EventDTO {
    private String title;
    private String date;
    private String venue;
    private String type;
    private String price;
    private String description;

    public EventDTO() {}

    // Explicit getters to satisfy IDEs when Lombok processing is disabled
    public String getTitle() { return title; }
    public String getDate() { return date; }
    public String getVenue() { return venue; }
    public String getType() { return type; }
    public String getPrice() { return price; }
    public String getDescription() { return description; }

    // Setters for flexibility
    public void setTitle(String title) { this.title = title; }
    public void setDate(String date) { this.date = date; }
    public void setVenue(String venue) { this.venue = venue; }
    public void setType(String type) { this.type = type; }
    public void setPrice(String price) { this.price = price; }
    public void setDescription(String description) { this.description = description; }

    // Explicit all-args constructor to avoid relying on Lombok in call sites
    public EventDTO(String title, String date, String venue, String type, String price, String description) {
        this.title = title;
        this.date = date;
        this.venue = venue;
        this.type = type;
        this.price = price;
        this.description = description;
    }
}
