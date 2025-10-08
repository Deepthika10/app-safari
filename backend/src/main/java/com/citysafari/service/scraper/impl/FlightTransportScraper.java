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
public class FlightTransportScraper implements TransportScraper {
    private final TransportPricingService pricingService;
    
    // Flight routes with approximate air distances (in km) and airport codes
    private static final Map<String, FlightInfo> FLIGHT_ROUTES = new HashMap<>();
    
    static class FlightInfo {
        public final String airportCode;
        public final Map<String, Double> routes;
        
        public FlightInfo(String airportCode) {
            this.airportCode = airportCode;
            this.routes = new HashMap<>();
        }
    }
    
    static {
        // Delhi (DEL)
        FlightInfo delhi = new FlightInfo("DEL");
        delhi.routes.put("mumbai", 1150.0);
        delhi.routes.put("chennai", 1760.0);
        delhi.routes.put("kolkata", 1320.0);
        delhi.routes.put("bangalore", 1740.0);
        delhi.routes.put("hyderabad", 1220.0);
        delhi.routes.put("pune", 1150.0);
        delhi.routes.put("ahmedabad", 760.0);
        delhi.routes.put("jaipur", 260.0);
        delhi.routes.put("lucknow", 420.0);
        delhi.routes.put("chandigarh", 230.0);
        delhi.routes.put("goa", 1460.0);
        delhi.routes.put("kochi", 1950.0);
        FLIGHT_ROUTES.put("delhi", delhi);
        
        // Mumbai (BOM)
        FlightInfo mumbai = new FlightInfo("BOM");
        mumbai.routes.put("delhi", 1150.0);
        mumbai.routes.put("chennai", 1030.0);
        mumbai.routes.put("kolkata", 1650.0);
        mumbai.routes.put("bangalore", 840.0);
        mumbai.routes.put("hyderabad", 620.0);
        mumbai.routes.put("pune", 120.0);
        mumbai.routes.put("ahmedabad", 450.0);
        mumbai.routes.put("goa", 320.0);
        mumbai.routes.put("nagpur", 460.0);
        mumbai.routes.put("indore", 470.0);
        mumbai.routes.put("kochi", 1120.0);
        mumbai.routes.put("udaipur", 520.0);
        FLIGHT_ROUTES.put("mumbai", mumbai);
        
        // Bangalore (BLR)
        FlightInfo bangalore = new FlightInfo("BLR");
        bangalore.routes.put("delhi", 1740.0);
        bangalore.routes.put("mumbai", 840.0);
        bangalore.routes.put("chennai", 290.0);
        bangalore.routes.put("hyderabad", 500.0);
        bangalore.routes.put("pune", 730.0);
        bangalore.routes.put("kochi", 380.0);
        bangalore.routes.put("goa", 460.0);
        bangalore.routes.put("coimbatore", 310.0);
        bangalore.routes.put("mangalore", 260.0);
        bangalore.routes.put("kolkata", 1560.0);
        bangalore.routes.put("ahmedabad", 1050.0);
        FLIGHT_ROUTES.put("bangalore", bangalore);
        
        // Chennai (MAA)
        FlightInfo chennai = new FlightInfo("MAA");
        chennai.routes.put("delhi", 1760.0);
        chennai.routes.put("mumbai", 1030.0);
        chennai.routes.put("bangalore", 290.0);
        chennai.routes.put("hyderabad", 510.0);
        chennai.routes.put("kolkata", 1360.0);
        chennai.routes.put("kochi", 560.0);
        chennai.routes.put("coimbatore", 420.0);
        chennai.routes.put("madurai", 380.0);
        chennai.routes.put("tirupati", 120.0);
        chennai.routes.put("pune", 1020.0);
        FLIGHT_ROUTES.put("chennai", chennai);
    }

    public FlightTransportScraper(TransportPricingService pricingService) {
        this.pricingService = pricingService;
    }

    @Override
    public boolean supports(String source, String destination) {
        return source != null && destination != null && 
               findDistance(source.toLowerCase().trim(), destination.toLowerCase().trim()) > 0;
    }

    @Override
    public int order() { return 1; } // Highest priority for speed

    @Override
    public List<TransportDTO> scrape(String source, String destination) throws Exception {
        if (!supports(source, destination)) return List.of();
        
        double distance = findDistance(source.toLowerCase().trim(), destination.toLowerCase().trim());
        if (distance <= 0) return List.of();
        
        List<TransportDTO> flights = new ArrayList<>();
        
        String sourceAirport = getAirportCode(source.toLowerCase().trim());
        String destAirport = getAirportCode(destination.toLowerCase().trim());
        
        // Economy Class
        double economyPrice = pricingService.calculateFlightPrice(distance);
        String flightDuration = calculateFlightDuration(distance);
        flights.add(new TransportDTO(
            "flight", "Airlines", source + " → " + destination,
            economyPrice, "INR", distance, flightDuration,
            String.format("Economy (%s-%s), %.0f km, %s", sourceAirport, destAirport, distance, pricingService.formatPrice(economyPrice))
        ));
        
        // Business Class (if distance > 500km)
        if (distance > 500) {
            double businessPrice = economyPrice * 2.5;
            flights.add(new TransportDTO(
                "flight", "Airlines", source + " → " + destination,
                businessPrice, "INR", distance, flightDuration,
                String.format("Business (%s-%s), %.0f km, %s", sourceAirport, destAirport, distance, pricingService.formatPrice(businessPrice))
            ));
        }
        
        // Budget Airlines (slightly cheaper)
        double budgetPrice = economyPrice * 0.8;
        flights.add(new TransportDTO(
            "flight", "Budget Airlines", source + " → " + destination,
            budgetPrice, "INR", distance, flightDuration,
            String.format("Budget (%s-%s), %.0f km, %s", sourceAirport, destAirport, distance, pricingService.formatPrice(budgetPrice))
        ));
        
        return flights;
    }
    
    private double findDistance(String source, String destination) {
        // Try direct lookup
        FlightInfo sourceInfo = FLIGHT_ROUTES.get(source);
        if (sourceInfo != null && sourceInfo.routes.containsKey(destination)) {
            return sourceInfo.routes.get(destination);
        }
        
        // Try reverse lookup
        FlightInfo destInfo = FLIGHT_ROUTES.get(destination);
        if (destInfo != null && destInfo.routes.containsKey(source)) {
            return destInfo.routes.get(source);
        }
        
        // Try partial matching for common variations
        for (String city : FLIGHT_ROUTES.keySet()) {
            if (city.contains(source) || source.contains(city)) {
                FlightInfo routes = FLIGHT_ROUTES.get(city);
                for (String dest : routes.routes.keySet()) {
                    if (dest.contains(destination) || destination.contains(dest)) {
                        return routes.routes.get(dest);
                    }
                }
            }
        }
        
        return 0;
    }
    
    private String getAirportCode(String city) {
        FlightInfo info = FLIGHT_ROUTES.get(city);
        if (info != null) {
            return info.airportCode;
        }
        
        // Try partial matching
        for (String c : FLIGHT_ROUTES.keySet()) {
            if (c.contains(city) || city.contains(c)) {
                return FLIGHT_ROUTES.get(c).airportCode;
            }
        }
        
        return city.substring(0, Math.min(3, city.length())).toUpperCase();
    }
    
    private String calculateFlightDuration(double distanceKm) {
        // Average commercial flight speed is 900 km/h
        // Add 30 minutes for takeoff/landing procedures
        double flightHours = distanceKm / 900.0;
        double totalHours = flightHours + 0.5; // Add 30 minutes
        
        long totalMinutes = Math.round(totalHours * 60);
        long h = totalMinutes / 60;
        long m = totalMinutes % 60;
        
        if (h > 0) {
            return String.format("%dh %02dm", h, m);
        } else {
            return String.format("%dm", m);
        }
    }
}
