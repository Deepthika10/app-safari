package com.citysafari.service;

import org.springframework.stereotype.Service;

@Service
public class TransportPricingService {
    
    // Pricing rates per kilometer in INR
    private static final double CAR_PRICE_PER_KM = 8.0; // Fuel + wear & tear
    private static final double TRAIN_AC_PRICE_PER_KM = 0.75; // AC train fare
    private static final double TRAIN_SLEEPER_PRICE_PER_KM = 0.45; // Sleeper fare
    private static final double BUS_AC_PRICE_PER_KM = 2.5; // AC bus fare
    private static final double BUS_NONAC_PRICE_PER_KM = 1.5; // Non-AC bus fare
    private static final double FLIGHT_BASE_PRICE = 3000.0; // Base price for flight
    private static final double FLIGHT_PRICE_PER_KM = 4.0; // Additional per km
    
    public double calculateCarPrice(double distanceKm) {
        return Math.round(distanceKm * CAR_PRICE_PER_KM);
    }
    
    public double calculateTrainACPrice(double distanceKm) {
        return Math.round(distanceKm * TRAIN_AC_PRICE_PER_KM);
    }
    
    public double calculateTrainSleeperPrice(double distanceKm) {
        return Math.round(distanceKm * TRAIN_SLEEPER_PRICE_PER_KM);
    }
    
    public double calculateBusACPrice(double distanceKm) {
        return Math.round(distanceKm * BUS_AC_PRICE_PER_KM);
    }
    
    public double calculateBusNonACPrice(double distanceKm) {
        return Math.round(distanceKm * BUS_NONAC_PRICE_PER_KM);
    }
    
    public double calculateFlightPrice(double distanceKm) {
        if (distanceKm < 300) {
            // Short flights are typically more expensive per km
            return Math.round(FLIGHT_BASE_PRICE + (distanceKm * FLIGHT_PRICE_PER_KM * 1.5));
        } else if (distanceKm > 1500) {
            // Long flights have economies of scale
            return Math.round(FLIGHT_BASE_PRICE + (distanceKm * FLIGHT_PRICE_PER_KM * 0.8));
        } else {
            return Math.round(FLIGHT_BASE_PRICE + (distanceKm * FLIGHT_PRICE_PER_KM));
        }
    }
    
    public String formatPrice(double price) {
        return "₹" + String.format("%.0f", price);
    }
    
    public String formatPriceRange(double minPrice, double maxPrice) {
        return "₹" + String.format("%.0f", minPrice) + " - ₹" + String.format("%.0f", maxPrice);
    }
}
