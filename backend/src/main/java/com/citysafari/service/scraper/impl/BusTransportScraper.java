package com.citysafari.service.scraper.impl;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.stereotype.Component;

import com.citysafari.dto.TransportDTO;
import com.citysafari.service.TransportPricingService;
import com.citysafari.service.scraper.TransportScraper;

@Component
public class BusTransportScraper implements TransportScraper {
    private final TransportPricingService pricingService;
    
    // Bus routes with approximate distances (in km) - buses cover more routes than trains
    private static final Map<String, Map<String, Double>> BUS_ROUTES = new HashMap<>();
    
    static {
        // Delhi routes
        Map<String, Double> delhiRoutes = new HashMap<>();
        delhiRoutes.put("mumbai", 1420.0);
        delhiRoutes.put("chennai", 2200.0);
        delhiRoutes.put("kolkata", 1500.0);
        delhiRoutes.put("bangalore", 2470.0);
        delhiRoutes.put("hyderabad", 1580.0);
        delhiRoutes.put("pune", 1550.0);
        delhiRoutes.put("ahmedabad", 950.0);
        delhiRoutes.put("jaipur", 280.0);
        delhiRoutes.put("lucknow", 550.0);
        delhiRoutes.put("chandigarh", 250.0);
        delhiRoutes.put("agra", 230.0);
        delhiRoutes.put("manali", 570.0);
        delhiRoutes.put("haridwar", 220.0);
        BUS_ROUTES.put("delhi", delhiRoutes);
        
        // Mumbai routes
        Map<String, Double> mumbaiRoutes = new HashMap<>();
        mumbaiRoutes.put("delhi", 1420.0);
        mumbaiRoutes.put("chennai", 1300.0);
        mumbaiRoutes.put("bangalore", 1050.0);
        mumbaiRoutes.put("hyderabad", 720.0);
        mumbaiRoutes.put("pune", 150.0);
        mumbaiRoutes.put("ahmedabad", 500.0);
        mumbaiRoutes.put("goa", 470.0);
        mumbaiRoutes.put("nagpur", 530.0);
        mumbaiRoutes.put("indore", 590.0);
        mumbaiRoutes.put("nashik", 180.0);
        mumbaiRoutes.put("aurangabad", 340.0);
        mumbaiRoutes.put("udaipur", 650.0);
        BUS_ROUTES.put("mumbai", mumbaiRoutes);
        
        // Bangalore routes
        Map<String, Double> bangaloreRoutes = new HashMap<>();
        bangaloreRoutes.put("delhi", 2470.0);
        bangaloreRoutes.put("mumbai", 1050.0);
        bangaloreRoutes.put("chennai", 350.0);
        bangaloreRoutes.put("hyderabad", 570.0);
        bangaloreRoutes.put("pune", 850.0);
        bangaloreRoutes.put("kochi", 480.0);
        bangaloreRoutes.put("mysore", 150.0);
        bangaloreRoutes.put("goa", 580.0);
        bangaloreRoutes.put("coimbatore", 370.0);
        bangaloreRoutes.put("mangalore", 350.0);
        bangaloreRoutes.put("tirupati", 250.0);
        bangaloreRoutes.put("ooty", 280.0);
        BUS_ROUTES.put("bangalore", bangaloreRoutes);
        
        // Chennai routes  
        Map<String, Double> chennaiRoutes = new HashMap<>();
        chennaiRoutes.put("bangalore", 350.0);
        chennaiRoutes.put("mumbai", 1300.0);
        chennaiRoutes.put("delhi", 2200.0);
        chennaiRoutes.put("hyderabad", 630.0);
        chennaiRoutes.put("kochi", 700.0);
        chennaiRoutes.put("coimbatore", 500.0);
        chennaiRoutes.put("mysore", 480.0);
        chennaiRoutes.put("tirupati", 150.0);
        chennaiRoutes.put("pondicherry", 160.0);
        chennaiRoutes.put("madurai", 460.0);
        chennaiRoutes.put("salem", 340.0);
        BUS_ROUTES.put("chennai", chennaiRoutes);
    }

    public BusTransportScraper(TransportPricingService pricingService) {
        this.pricingService = pricingService;
    }

    @Override
    public boolean supports(String source, String destination) {
        return source != null && destination != null && 
               findDistance(source.toLowerCase().trim(), destination.toLowerCase().trim()) > 0;
    }

    @Override
    public int order() { return 3; }

    @Override
    public List<TransportDTO> scrape(String source, String destination) throws Exception {
        if (!supports(source, destination)) return List.of();
        
        double distance = findDistance(source.toLowerCase().trim(), destination.toLowerCase().trim());
        if (distance <= 0) return List.of();
        
        List<TransportDTO> buses = new ArrayList<>();
        
        // AC Sleeper Bus (for long distance)
        if (distance > 300) {
            double acSleeperPrice = pricingService.calculateBusACPrice(distance) * 1.5;
            String acSleeperDuration = calculateBusDuration(distance, 55); // Average speed 55 km/h
            buses.add(new TransportDTO(
                "bus", "AC Sleeper Bus", source + " → " + destination,
                acSleeperPrice, "INR", distance, acSleeperDuration,
                String.format("AC Sleeper, %.0f km, %s", distance, pricingService.formatPrice(acSleeperPrice))
            ));
        }
        
        // AC Semi-Sleeper Bus
        double acSemiSleeperPrice = pricingService.calculateBusACPrice(distance) * 1.2;
        String acSemiDuration = calculateBusDuration(distance, 50);
        buses.add(new TransportDTO(
            "bus", "AC Semi-Sleeper", source + " → " + destination,
            acSemiSleeperPrice, "INR", distance, acSemiDuration,
            String.format("AC Semi-Sleeper, %.0f km, %s", distance, pricingService.formatPrice(acSemiSleeperPrice))
        ));
        
        // AC Seater Bus
        double acSeaterPrice = pricingService.calculateBusACPrice(distance);
        buses.add(new TransportDTO(
            "bus", "AC Seater", source + " → " + destination,
            acSeaterPrice, "INR", distance, acSemiDuration,
            String.format("AC Seater, %.0f km, %s", distance, pricingService.formatPrice(acSeaterPrice))
        ));
        
        // Non-AC Bus (most economical)
        double nonACPrice = pricingService.calculateBusNonACPrice(distance);
        String nonACDuration = calculateBusDuration(distance, 45); // Slower due to more stops
        buses.add(new TransportDTO(
            "bus", "Non-AC Bus", source + " → " + destination,
            nonACPrice, "INR", distance, nonACDuration,
            String.format("Non-AC Seater, %.0f km, %s", distance, pricingService.formatPrice(nonACPrice))
        ));
        
        return buses;
    }
    
    private double findDistance(String source, String destination) {
        // Try direct lookup
        Map<String, Double> sourceRoutes = BUS_ROUTES.get(source);
        if (sourceRoutes != null && sourceRoutes.containsKey(destination)) {
            return sourceRoutes.get(destination);
        }
        
        // Try reverse lookup
        Map<String, Double> destRoutes = BUS_ROUTES.get(destination);
        if (destRoutes != null && destRoutes.containsKey(source)) {
            return destRoutes.get(source);
        }
        
        // Try partial matching for common variations
        for (String city : BUS_ROUTES.keySet()) {
            if (city.contains(source) || source.contains(city)) {
                Map<String, Double> routes = BUS_ROUTES.get(city);
                for (String dest : routes.keySet()) {
                    if (dest.contains(destination) || destination.contains(dest)) {
                        return routes.get(dest);
                    }
                }
            }
        }
        
        return 0;
    }
    
    private String calculateBusDuration(double distanceKm, double averageSpeedKmh) {
        double hours = distanceKm / averageSpeedKmh;
        long totalMinutes = Math.round(hours * 60);
        long h = totalMinutes / 60;
        long m = totalMinutes % 60;
        
        if (h > 24) {
            long days = h / 24;
            long remainingHours = h % 24;
            return String.format("%dd %02dh %02dm", days, remainingHours, m);
        } else if (h > 0) {
            return String.format("%dh %02dm", h, m);
        } else {
            return String.format("%dm", m);
        }
    }
}
