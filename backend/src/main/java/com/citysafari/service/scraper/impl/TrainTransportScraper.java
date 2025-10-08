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
public class TrainTransportScraper implements TransportScraper {
    private final TransportPricingService pricingService;
    
    // Major train routes with approximate distances (in km)
    private static final Map<String, Map<String, Double>> TRAIN_ROUTES = new HashMap<>();
    
    static {
        // Delhi routes
        Map<String, Double> delhiRoutes = new HashMap<>();
        delhiRoutes.put("mumbai", 1384.0);
        delhiRoutes.put("chennai", 2180.0);
        delhiRoutes.put("kolkata", 1472.0);
        delhiRoutes.put("bangalore", 2444.0);
        delhiRoutes.put("hyderabad", 1566.0);
        delhiRoutes.put("pune", 1528.0);
        delhiRoutes.put("ahmedabad", 934.0);
        delhiRoutes.put("jaipur", 308.0);
        delhiRoutes.put("lucknow", 553.0);
        delhiRoutes.put("chandigarh", 245.0);
        TRAIN_ROUTES.put("delhi", delhiRoutes);
        
        // Mumbai routes
        Map<String, Double> mumbaiRoutes = new HashMap<>();
        mumbaiRoutes.put("delhi", 1384.0);
        mumbaiRoutes.put("chennai", 1279.0);
        mumbaiRoutes.put("kolkata", 1968.0);
        mumbaiRoutes.put("bangalore", 1020.0);
        mumbaiRoutes.put("hyderabad", 711.0);
        mumbaiRoutes.put("pune", 192.0);
        mumbaiRoutes.put("ahmedabad", 492.0);
        mumbaiRoutes.put("goa", 464.0);
        mumbaiRoutes.put("nagpur", 525.0);
        mumbaiRoutes.put("indore", 581.0);
        TRAIN_ROUTES.put("mumbai", mumbaiRoutes);
        
        // Chennai routes
        Map<String, Double> chennaiRoutes = new HashMap<>();
        chennaiRoutes.put("delhi", 2180.0);
        chennaiRoutes.put("mumbai", 1279.0);
        chennaiRoutes.put("kolkata", 1665.0);
        chennaiRoutes.put("bangalore", 362.0);
        chennaiRoutes.put("hyderabad", 626.0);
        chennaiRoutes.put("kochi", 697.0);
        chennaiRoutes.put("coimbatore", 497.0);
        chennaiRoutes.put("mysore", 480.0);
        TRAIN_ROUTES.put("chennai", chennaiRoutes);
        
        // Bangalore routes
        Map<String, Double> bangaloreRoutes = new HashMap<>();
        bangaloreRoutes.put("delhi", 2444.0);
        bangaloreRoutes.put("mumbai", 1020.0);
        bangaloreRoutes.put("chennai", 362.0);
        bangaloreRoutes.put("hyderabad", 569.0);
        bangaloreRoutes.put("pune", 829.0);
        bangaloreRoutes.put("kochi", 476.0);
        bangaloreRoutes.put("mysore", 139.0);
        bangaloreRoutes.put("goa", 560.0);
        TRAIN_ROUTES.put("bangalore", bangaloreRoutes);
    }

    public TrainTransportScraper(TransportPricingService pricingService) {
        this.pricingService = pricingService;
    }

    @Override
    public boolean supports(String source, String destination) {
        return source != null && destination != null && 
               findDistance(source.toLowerCase().trim(), destination.toLowerCase().trim()) > 0;
    }

    @Override
    public int order() { return 2; }

    @Override
    public List<TransportDTO> scrape(String source, String destination) throws Exception {
        if (!supports(source, destination)) return List.of();
        
        double distance = findDistance(source.toLowerCase().trim(), destination.toLowerCase().trim());
        if (distance <= 0) return List.of();
        
        List<TransportDTO> trains = new ArrayList<>();
        
        // Add different train classes
        // AC First Class
        double acFirstPrice = pricingService.calculateTrainACPrice(distance) * 2.5;
        String acFirstDuration = calculateTrainDuration(distance, 65); // Average speed 65 km/h
        trains.add(new TransportDTO(
            "train", "Indian Railways", source + " → " + destination,
            acFirstPrice, "INR", distance, acFirstDuration,
            String.format("AC First Class, %.0f km, %s", distance, pricingService.formatPrice(acFirstPrice))
        ));
        
        // AC 2-Tier
        double ac2TierPrice = pricingService.calculateTrainACPrice(distance) * 1.8;
        trains.add(new TransportDTO(
            "train", "Indian Railways", source + " → " + destination,
            ac2TierPrice, "INR", distance, acFirstDuration,
            String.format("AC 2-Tier, %.0f km, %s", distance, pricingService.formatPrice(ac2TierPrice))
        ));
        
        // AC 3-Tier
        double ac3TierPrice = pricingService.calculateTrainACPrice(distance);
        trains.add(new TransportDTO(
            "train", "Indian Railways", source + " → " + destination,
            ac3TierPrice, "INR", distance, acFirstDuration,
            String.format("AC 3-Tier, %.0f km, %s", distance, pricingService.formatPrice(ac3TierPrice))
        ));
        
        // Sleeper Class
        double sleeperPrice = pricingService.calculateTrainSleeperPrice(distance);
        trains.add(new TransportDTO(
            "train", "Indian Railways", source + " → " + destination,
            sleeperPrice, "INR", distance, acFirstDuration,
            String.format("Sleeper Class, %.0f km, %s", distance, pricingService.formatPrice(sleeperPrice))
        ));
        
        return trains;
    }
    
    private double findDistance(String source, String destination) {
        // Try direct lookup
        Map<String, Double> sourceRoutes = TRAIN_ROUTES.get(source);
        if (sourceRoutes != null && sourceRoutes.containsKey(destination)) {
            return sourceRoutes.get(destination);
        }
        
        // Try reverse lookup
        Map<String, Double> destRoutes = TRAIN_ROUTES.get(destination);
        if (destRoutes != null && destRoutes.containsKey(source)) {
            return destRoutes.get(source);
        }
        
        // Try partial matching for common variations
        for (String city : TRAIN_ROUTES.keySet()) {
            if (city.contains(source) || source.contains(city)) {
                Map<String, Double> routes = TRAIN_ROUTES.get(city);
                for (String dest : routes.keySet()) {
                    if (dest.contains(destination) || destination.contains(dest)) {
                        return routes.get(dest);
                    }
                }
            }
        }
        
        return 0;
    }
    
    private String calculateTrainDuration(double distanceKm, double averageSpeedKmh) {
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
