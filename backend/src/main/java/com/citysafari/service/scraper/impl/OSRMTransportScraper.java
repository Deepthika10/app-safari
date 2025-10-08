package com.citysafari.service.scraper.impl;

import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.List;

import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;
import org.springframework.web.reactive.function.client.WebClient;

import com.citysafari.dto.TransportDTO;
import com.citysafari.service.TransportPricingService;
import com.citysafari.service.scraper.TransportScraper;
import com.fasterxml.jackson.databind.JsonNode;

@Component
public class OSRMTransportScraper implements TransportScraper {
    private final WebClient webClient;
    private final TransportPricingService pricingService;

    public OSRMTransportScraper(WebClient webClient, TransportPricingService pricingService) {
        this.webClient = webClient;
        this.pricingService = pricingService;
    }

    @Override
    public boolean supports(String source, String destination) {
        return source != null && !source.isBlank() && destination != null && !destination.isBlank();
    }

    @Override
    public int order() { return 5; }

    @Override
    public List<TransportDTO> scrape(String source, String destination) throws Exception {
        if (!supports(source, destination)) return List.of();

        // Geocode both locations using Open-Meteo geocoding API (no API key required)
        double[] s = geocode(source);
        double[] d = geocode(destination);
        if (s == null || d == null) return List.of();

        List<TransportDTO> list = new ArrayList<>();
        // Only add car driving routes from OSRM (most accurate)
        list.addAll(routeProfile("driving", source, destination, s[0], s[1], d[0], d[1]));

        // Limit to reasonable alternatives
        if (list.size() > 3) return list.subList(0, 3);
        return list;
    }

    private double[] geocode(String place) {
        try {
            String q = URLEncoder.encode(place.trim(), StandardCharsets.UTF_8);
            String url = "https://geocoding-api.open-meteo.com/v1/search?count=1&name=" + q;
            JsonNode geo = webClient.get().uri(url)
                    .accept(MediaType.APPLICATION_JSON)
                    .retrieve()
                    .bodyToMono(JsonNode.class)
                    .block();
            if (geo == null || !geo.has("results") || geo.get("results").size() == 0) return null;
            JsonNode first = geo.get("results").get(0);
            double lat = first.get("latitude").asDouble();
            double lon = first.get("longitude").asDouble();
            return new double[]{lat, lon};
        } catch (Exception e) {
            return null;
        }
    }

    private List<TransportDTO> routeProfile(String profile, String source, String destination,
                                            double sLat, double sLon, double dLat, double dLon) {
        try {
            String coords = String.format("%f,%f;%f,%f", sLon, sLat, dLon, dLat);
            String url = String.format("https://router.project-osrm.org/route/v1/%s/%s?overview=false&alternatives=true", profile, coords);
            JsonNode res = webClient.get().uri(url)
                    .accept(MediaType.APPLICATION_JSON)
                    .retrieve()
                    .bodyToMono(JsonNode.class)
                    .block();
            List<TransportDTO> result = new ArrayList<>();
            if (res != null && res.has("routes") && res.get("routes").isArray()) {
                int count = 0;
                for (JsonNode r : res.get("routes")) {
                    double seconds = r.get("duration").asDouble();
                    double meters = r.get("distance").asDouble();
                    double distanceKm = meters / 1000.0;
                    String duration = formatDuration(seconds);
                    
                    // Calculate price based on distance
                    double price = pricingService.calculateCarPrice(distanceKm);
                    String desc = String.format("%.1f km by car, %s", distanceKm, pricingService.formatPrice(price));
                    
                    TransportDTO dto = new TransportDTO("car", "OSRM", source + " → " + destination, 
                                                      price, "INR", distanceKm, duration, desc);
                    result.add(dto);
                    if (++count >= 2) break; // top 2 alternatives per profile
                }
            }
            return result;
        } catch (Exception e) {
            return List.of();
        }
    }

    private String formatDuration(double seconds) {
        long total = Math.round(seconds);
        long h = total / 3600;
        long m = (total % 3600) / 60;
        if (h > 0) return h + "h " + m + "m";
        return m + "m";
    }
}
