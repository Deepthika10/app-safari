package com.citysafari.service.scraper.impl;

import com.citysafari.dto.WeatherDTO;
import com.citysafari.service.scraper.WeatherScraper;
import com.fasterxml.jackson.databind.JsonNode;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;
import org.springframework.web.reactive.function.client.WebClient;

import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;

@Component
public class OpenWeatherMapWeatherScraper implements WeatherScraper {
    private final WebClient webClient;
    private final String apiKey;

    public OpenWeatherMapWeatherScraper(WebClient webClient,
                                        @Value("${openweather.api.key:}") String apiKeyProp,
                                        @Value("${OPENWEATHER_API_KEY:}") String apiKeyEnv) {
        this.webClient = webClient;
        // Prefer explicit property, fallback to env var
        String key = (apiKeyProp != null && !apiKeyProp.isBlank()) ? apiKeyProp : apiKeyEnv;
        this.apiKey = key;
    }

    @Override
    public boolean supports(String destination) {
        return destination != null && !destination.isBlank() && apiKey != null && !apiKey.isBlank();
    }

    @Override
    public int order() { return 1; }

    @Override
    public WeatherDTO scrape(String destination) throws Exception {
        if (!supports(destination)) return null;
        String q = URLEncoder.encode(destination.trim(), StandardCharsets.UTF_8);

        // 1) Geocoding
        String geoUrl = String.format("https://api.openweathermap.org/geo/1.0/direct?q=%s&limit=1&appid=%s", q, apiKey);
        JsonNode geo = webClient.get()
                .uri(geoUrl)
                .accept(MediaType.APPLICATION_JSON)
                .retrieve()
                .bodyToMono(JsonNode.class)
                .block();
        if (geo == null || !geo.isArray() || geo.size() == 0) return null;
        JsonNode first = geo.get(0);
        double lat = first.path("lat").asDouble(Double.NaN);
        double lon = first.path("lon").asDouble(Double.NaN);
        if (Double.isNaN(lat) || Double.isNaN(lon)) return null;

        // 2) Current Weather
        String weatherUrl = String.format("https://api.openweathermap.org/data/2.5/weather?lat=%s&lon=%s&units=metric&appid=%s", lat, lon, apiKey);
        JsonNode w = webClient.get()
                .uri(weatherUrl)
                .accept(MediaType.APPLICATION_JSON)
                .retrieve()
                .bodyToMono(JsonNode.class)
                .block();
        if (w == null) return null;

        double temperature = w.path("main").path("temp").asDouble(Double.NaN);
        int humidity = w.path("main").path("humidity").asInt(-1);
        double wind = w.path("wind").path("speed").asDouble(Double.NaN);
        String condition = w.path("weather").isArray() && w.path("weather").size() > 0
                ? w.path("weather").get(0).path("main").asText("Unknown")
                : "Unknown";
        String description = w.path("weather").isArray() && w.path("weather").size() > 0
                ? w.path("weather").get(0).path("description").asText("")
                : "";

        String desc = String.format("%s%s%s%s",
                (description != null && !description.isBlank()) ? (capitalize(description)) : condition,
                (Double.isNaN(temperature) ? "" : String.format(", %.1f°C", temperature)),
                (humidity >= 0 ? String.format(", humidity %d%%", humidity) : ""),
                (Double.isNaN(wind) ? "" : String.format(", wind %.1f m/s", wind))
        );

        // WeatherDTO signature: temperature, condition, humidity, windSpeed, description
        Double tempVal = Double.isNaN(temperature) ? null : temperature;
        Integer humVal = humidity < 0 ? null : humidity;
        Double windVal = Double.isNaN(wind) ? null : wind;
        return new WeatherDTO(tempVal, condition, humVal, windVal, desc);
    }

    private String capitalize(String s) {
        if (s == null || s.isBlank()) return s;
        return Character.toUpperCase(s.charAt(0)) + s.substring(1);
    }
}
