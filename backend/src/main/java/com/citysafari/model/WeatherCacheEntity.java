package com.citysafari.model;

import javax.persistence.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "weather_cache")
public class WeatherCacheEntity {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String destination;
    private Double temperature;
    private String condition;
    private Integer humidity;
    private Double windSpeed;
    @Column(length = 1000)
    private String description;

    private LocalDateTime createdAt;

    public WeatherCacheEntity() {}

    public WeatherCacheEntity(Long id, String destination, Double temperature, String condition, Integer humidity, Double windSpeed, String description, LocalDateTime createdAt) {
        this.id = id;
        this.destination = destination;
        this.temperature = temperature;
        this.condition = condition;
        this.humidity = humidity;
        this.windSpeed = windSpeed;
        this.description = description;
        this.createdAt = createdAt;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getDestination() { return destination; }
    public void setDestination(String destination) { this.destination = destination; }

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

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
