package com.citysafari.dto;

public class RestaurantDTO {
    private String name;
    private String address;
    private String cuisine;
    private String category;
    private Double rating;
    private String priceRange;
    private String location;
    private String description;
    private Double distance; // in kilometers
    private Double latitude;
    private Double longitude;

    public RestaurantDTO() {
        super();
    }

    public RestaurantDTO(String name, String cuisine, Double rating, String priceRange, String location, String description) {
        super();
        this.name = name;
        this.cuisine = cuisine;
        this.rating = rating;
        this.priceRange = priceRange;
        this.location = location;
        this.description = description;
    }

    // Explicit getters to support IDEs when Lombok processing is disabled
    public String getName() { return name; }
    public String getAddress() { return address; }
    public String getCuisine() { return cuisine; }
    public String getCategory() { return category; }
    public Double getRating() { return rating; }
    public String getPriceRange() { return priceRange; }
    public String getLocation() { return location; }
    public String getDescription() { return description; }
    public Double getDistance() { return distance; }
    public Double getLatitude() { return latitude; }
    public Double getLongitude() { return longitude; }

    // Optional setters for flexibility
    public void setName(String name) { this.name = name; }
    public void setAddress(String address) { this.address = address; }
    public void setCuisine(String cuisine) { this.cuisine = cuisine; }
    public void setCategory(String category) { this.category = category; }
    public void setRating(Double rating) { this.rating = rating; }
    public void setPriceRange(String priceRange) { this.priceRange = priceRange; }
    public void setLocation(String location) { this.location = location; }
    public void setDescription(String description) { this.description = description; }
    public void setDistance(Double distance) { this.distance = distance; }
    public void setLatitude(Double latitude) { this.latitude = latitude; }
    public void setLongitude(Double longitude) { this.longitude = longitude; }
}
