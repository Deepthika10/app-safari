package com.citysafari.controller;

import com.citysafari.dto.RestaurantDTO;
import com.citysafari.service.FoodService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/food")
public class FoodController {
    private final FoodService foodService;

    public FoodController(FoodService foodService) {
        super();
        this.foodService = foodService;
    }

    @GetMapping
    public ResponseEntity<List<RestaurantDTO>> getRestaurants(
            @RequestParam Double lat, 
            @RequestParam Double lng) {
        try {
            List<RestaurantDTO> restaurants = foodService.getRestaurants(lat, lng);
            return ResponseEntity.ok(restaurants);
        } catch (Exception e) {
            System.out.println("Error fetching restaurants: " + e.getMessage());
            return ResponseEntity.internalServerError().build();
        }
    }
    
    // Legacy endpoint for backward compatibility
    @GetMapping("/destination/{destination}")
    public ResponseEntity<List<RestaurantDTO>> getRestaurantsByDestination(
            @PathVariable String destination) {
        try {
            List<RestaurantDTO> restaurants = foodService.getRestaurants(destination);
            return ResponseEntity.ok(restaurants);
        } catch (Exception e) {
            System.out.println("Error fetching restaurants by destination: " + e.getMessage());
            return ResponseEntity.internalServerError().build();
        }
    }
}
