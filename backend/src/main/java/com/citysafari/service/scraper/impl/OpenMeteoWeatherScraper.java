package com.citysafari.service.scraper.impl;

import com.citysafari.dto.WeatherDTO;
import com.citysafari.service.scraper.WeatherScraper;
import com.fasterxml.jackson.databind.JsonNode;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;
import org.springframework.web.reactive.function.client.WebClient;
import reactor.core.publisher.Mono;

import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.util.HashMap;
import java.util.Map;

@Component
public class OpenMeteoWeatherScraper implements WeatherScraper {

    private final WebClient webClient;

    public OpenMeteoWeatherScraper(WebClient webClient) {
        this.webClient = webClient;
    }

    @Override
    public boolean supports(String destination) {
        return destination != null && destination.trim().length() > 1;
    }

    @Override
    public int order() { return 10; }

    @Override
    public WeatherDTO scrape(String destination) throws Exception {
        String query = URLEncoder.encode(destination.trim(), StandardCharsets.UTF_8);
        String geoUrl = "https://geocoding-api.open-meteo.com/v1/search?count=1&name=" + query;

        JsonNode geo = webClient.get()
                .uri(geoUrl)
                .accept(MediaType.APPLICATION_JSON)
                .retrieve()
                .bodyToMono(JsonNode.class)
                .switchIfEmpty(Mono.error(new IllegalStateException("Empty geocoding response")))
                .block();

        if (geo == null || !geo.has("results") || !geo.get("results").isArray() || geo.get("results").size() == 0) {
            throw new IllegalStateException("No geocoding results for " + destination);
        }

        JsonNode first = geo.get("results").get(0);
        double lat = first.get("latitude").asDouble();
        double lon = first.get("longitude").asDouble();

        String weatherUrl = String.format("https://api.open-meteo.com/v1/forecast?latitude=%s&longitude=%s&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code", lat, lon);

        JsonNode weather = webClient.get()
                .uri(weatherUrl)
                .accept(MediaType.APPLICATION_JSON)
                .retrieve()
                .bodyToMono(JsonNode.class)
                .switchIfEmpty(Mono.error(new IllegalStateException("Empty weather response")))
                .block();

        if (weather == null || !weather.has("current")) {
            throw new IllegalStateException("No current weather for " + destination);
        }

        JsonNode cur = weather.get("current");
        double temperature = cur.path("temperature_2m").asDouble();
        int humidity = cur.path("relative_humidity_2m").asInt();
        double wind = cur.path("wind_speed_10m").asDouble();
        int code = cur.path("weather_code").asInt();

        String condition = mapWeatherCode(code);
        String description = String.format("Currently %s, %.1f°C, humidity %d%%, wind %.1f km/h", condition, temperature, humidity, wind);

        return new WeatherDTO(temperature, condition, humidity, wind, description);
    }

    private String mapWeatherCode(int code) {
        Map<Integer, String> map = new HashMap<>();
        map.put(0, "Clear");
        map.put(1, "Mainly Clear");
        map.put(2, "Partly Cloudy");
        map.put(3, "Overcast");
        map.put(45, "Fog");
        map.put(48, "Depositing Rime Fog");
        map.put(51, "Light Drizzle");
        map.put(53, "Moderate Drizzle");
        map.put(55, "Dense Drizzle");
        map.put(61, "Slight Rain");
        map.put(63, "Moderate Rain");
        map.put(65, "Heavy Rain");
        map.put(71, "Slight Snowfall");
        map.put(73, "Moderate Snowfall");
        map.put(75, "Heavy Snowfall");
        map.put(80, "Rain Showers");
        map.put(81, "Rain Showers");
        map.put(82, "Violent Rain Showers");
        map.put(95, "Thunderstorm");
        map.put(96, "Thunderstorm with Hail");
        map.put(99, "Thunderstorm with Heavy Hail");
        return map.getOrDefault(code, "Unknown");
    }
}
