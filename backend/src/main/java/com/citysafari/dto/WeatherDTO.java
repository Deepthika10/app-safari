package com.citysafari.dto;

public class WeatherDTO {
    private Double temperature;
    private String condition;
    private Integer humidity;
    private Double windSpeed;
    private String description;

    public WeatherDTO() {}

    public WeatherDTO(Double temperature, String condition, Integer humidity, Double windSpeed, String description) {
        this.temperature = temperature;
        this.condition = condition;
        this.humidity = humidity;
        this.windSpeed = windSpeed;
        this.description = description;
    }

    // Explicit constructor to match existing primitive-type call sites
    public WeatherDTO(double temperature, String condition, int humidity, double windSpeed, String description) {
        this(Double.valueOf(temperature), condition, Integer.valueOf(humidity), Double.valueOf(windSpeed), description);
    }

    public Double getTemperature() { return temperature; }
    public void setTemperature(Double temperature) { this.temperature = temperature; }

    public String getCondition() { return condition; }
    public void setCondition(String condition) { this.condition = condition; }

    public Integer getHumidity() { return humidity; }
    public void setHumidity(Integer humidity) { this.humidity = humidity; }

    public Double getWindSpeed() { return windSpeed; }
    public void setWindSpeed(Double windSpeed) { this.windSpeed = windSpeed; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
}
