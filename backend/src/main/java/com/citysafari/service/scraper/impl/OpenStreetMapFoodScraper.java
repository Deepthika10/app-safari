package com.citysafari.service.scraper.impl;

import com.citysafari.dto.RestaurantDTO;
import com.citysafari.service.scraper.FoodScraper;
import com.fasterxml.jackson.databind.JsonNode;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;
import org.springframework.web.reactive.function.client.WebClient;

import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.List;

@Component
public class OpenStreetMapFoodScraper implements FoodScraper {
    private final WebClient webClient;

    public OpenStreetMapFoodScraper(WebClient webClient) {
        this.webClient = webClient;
    }

    @Override
    public boolean supports(String destination) {
        return destination != null && destination.trim().length() > 1;
    }

    @Override
    public int order() { return 10; }

    @Override
    public List<RestaurantDTO> scrape(String destination) throws Exception {
        // Geocode city to lat/lon using Open-Meteo geocoding
        String q = URLEncoder.encode(destination.trim(), StandardCharsets.UTF_8);
        String geoUrl = "https://geocoding-api.open-meteo.com/v1/search?count=1&name=" + q;
        JsonNode geo = webClient.get().uri(geoUrl).accept(MediaType.APPLICATION_JSON).retrieve().bodyToMono(JsonNode.class).block();
        if (geo == null || !geo.has("results") || geo.get("results").size() == 0) return List.of();
        JsonNode first = geo.get("results").get(0);
        double lat = first.get("latitude").asDouble();
        double lon = first.get("longitude").asDouble();

        // Query Overpass for restaurants around the location (3km radius)
        String overpass = String.format("[out:json][timeout:10];node(around:3000,%f,%f)[\"amenity\"=\"restaurant\"];out tags 20;", lat, lon);
        String overpassUrl = "https://overpass-api.de/api/interpreter?data=" + URLEncoder.encode(overpass, StandardCharsets.UTF_8);

        JsonNode res = webClient.get().uri(overpassUrl).accept(MediaType.APPLICATION_JSON).retrieve().bodyToMono(JsonNode.class).block();
        List<RestaurantDTO> list = new ArrayList<>();
        if (res != null && res.has("elements") && res.get("elements").isArray()) {
            for (JsonNode el : res.get("elements")) {
                JsonNode tags = el.get("tags");
                if (tags == null) continue;
                String name = safeText(tags.get("name"));
                if (name == null || name.isBlank()) continue;
                String cuisine = safeText(tags.get("cuisine"));
                String street = safeText(tags.get("addr:street"));
                String city = safeText(tags.get("addr:city"));
                String loc = street != null ? (street + (city != null ? ", " + city : "")) : city;
                String desc = safeText(tags.get("description"));
                // Use constructor to avoid relying on Lombok-generated setters
                RestaurantDTO dto = new RestaurantDTO(name, cuisine, null, null, loc, desc);
                list.add(dto);
                if (list.size() >= 12) break;
            }
        }
        return list;
    }

    private String safeText(JsonNode node) {
        return node == null ? null : node.asText();
    }
}
