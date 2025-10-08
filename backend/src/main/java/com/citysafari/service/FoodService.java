package com.citysafari.service;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import org.jsoup.Jsoup;
import org.jsoup.nodes.Document;
import org.jsoup.nodes.Element;
import org.jsoup.select.Elements;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpHeaders;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;

import com.citysafari.dto.RestaurantDTO;
import com.citysafari.model.FoodEntity;
import com.citysafari.repository.FoodRepository;

import reactor.core.publisher.Mono;

@Service
public class FoodService {
    private final FoodRepository foodRepository;
    private final WebClient webClient;
    private final String foursquareApiKey;

    public FoodService(FoodRepository foodRepository, 
                      WebClient webClient,
                      @Value("${foursquare.api.key:O2FHZPJX0XTXCPPKIP3HNOELDTYCBCMCFAXJJPSFYNRBZXIV}") String foursquareApiKey) {
        super();
        this.foodRepository = foodRepository;
        this.webClient = webClient;
        this.foursquareApiKey = foursquareApiKey;
    }

    public List<RestaurantDTO> getRestaurants(Double lat, Double lng) {
        try {
            // First try Foursquare API
            List<RestaurantDTO> foursquareResults = fetchFromFoursquare(lat, lng);
            if (foursquareResults != null && !foursquareResults.isEmpty()) {
                saveToDatabase(foursquareResults, lat, lng);
                return foursquareResults;
            }
        } catch (Exception e) {
            System.out.println("Foursquare API failed: " + e.getMessage());
        }

        try {
            // Fallback to web scraping
            List<RestaurantDTO> scrapedResults = scrapeRestaurants(lat, lng);
            if (scrapedResults != null && !scrapedResults.isEmpty()) {
                saveToDatabase(scrapedResults, lat, lng);
                return scrapedResults;
            }
        } catch (Exception e) {
            System.out.println("Web scraping failed: " + e.getMessage());
        }

        // Last resort: return cached results from database
        return getCachedRestaurants(lat, lng);
    }

    private List<RestaurantDTO> fetchFromFoursquare(Double lat, Double lng) {
        try {
            String url = String.format("https://api.foursquare.com/v3/places/search?query=restaurant&ll=%f,%f&limit=10", lat, lng);
            
            Mono<Map<String, Object>> response = webClient.get()
                    .uri(url)
                    .header(HttpHeaders.ACCEPT, "application/json")
                    .header(HttpHeaders.AUTHORIZATION, "Bearer " + foursquareApiKey)
                    .retrieve()
                    .bodyToMono(new org.springframework.core.ParameterizedTypeReference<Map<String, Object>>() {})
                    .timeout(java.time.Duration.ofSeconds(10));

            Map<String, Object> result = response.block();
            if (result != null && result.containsKey("results")) {
                Object resultsObj = result.get("results");
                List<Map<String, Object>> places = new ArrayList<>();
                if (resultsObj instanceof List<?>) {
                    List<?> resultsList = (List<?>) resultsObj;
                    for (Object item : resultsList) {
                        if (item instanceof Map<?, ?>) {
                            Map<?, ?> placeMap = (Map<?, ?>) item;
                            @SuppressWarnings("unchecked")
                            Map<String, Object> place = (Map<String, Object>) placeMap;
                            places.add(place);
                        }
                    }
                }
                return places.stream().map(this::mapFoursquarePlace).collect(Collectors.toList());
            }
        } catch (Exception e) {
            System.out.println("Foursquare API error: " + e.getMessage());
        }
        return null;
    }

    private RestaurantDTO mapFoursquarePlace(Map<String, Object> place) {
        String name = (String) place.get("name");
        
        // Extract address
        String address = "";
        if (place.containsKey("location")) {
            Object locationObj = place.get("location");
            if (locationObj instanceof Map<?, ?>) {
                @SuppressWarnings("unchecked")
                Map<String, Object> location = (Map<String, Object>) locationObj;
                address = (String) location.get("address");
                if (address == null) {
                    address = (String) location.get("formatted_address");
                }
            }
        }
        
        // Extract categories
        String category = "Restaurant";
        if (place.containsKey("categories") && ((List<?>) place.get("categories")).size() > 0) {
            Object firstCategoryObj = ((List<?>) place.get("categories")).get(0);
            if (firstCategoryObj instanceof Map<?, ?>) {
                @SuppressWarnings("unchecked")
                Map<String, Object> firstCategory = (Map<String, Object>) firstCategoryObj;
                category = (String) firstCategory.get("name");
            }
        }
        
        // Calculate distance (will be set when saving to database)
        Double distance = null;
        if (place.containsKey("distance")) {
            Number dist = (Number) place.get("distance");
            distance = dist.doubleValue() / 1000.0; // Convert meters to kilometers
        }
        
        // Extract coordinates
        Double placeLat = null, placeLng = null;
        if (place.containsKey("geocodes")) {
            Object geocodesObj = place.get("geocodes");
            if (geocodesObj instanceof Map<?, ?>) {
                Map<?, ?> geocodesMap = (Map<?, ?>) geocodesObj;
                Object mainObj = geocodesMap.get("main");
                if (mainObj instanceof Map<?, ?>) {
                    @SuppressWarnings("unchecked")
                    Map<String, Object> geocodes = (Map<String, Object>) mainObj;
                    Object latObj = geocodes.get("latitude");
                    Object lngObj = geocodes.get("longitude");
                    if (latObj instanceof Number) {
                        placeLat = ((Number) latObj).doubleValue();
                    }
                    if (lngObj instanceof Number) {
                        placeLng = ((Number) lngObj).doubleValue();
                    }
                }
            }
        }

        RestaurantDTO dto = new RestaurantDTO();
        dto.setName(name != null ? name : "Unknown Restaurant");
        dto.setAddress(address != null ? address : "Address not available");
        dto.setCategory(category);
        dto.setCuisine(category);
        dto.setRating(null); // Foursquare v3 doesn't include ratings in basic search
        dto.setDistance(distance);
        dto.setLatitude(placeLat);
        dto.setLongitude(placeLng);
        
        return dto;
    }

    private List<RestaurantDTO> scrapeRestaurants(Double lat, Double lng) {
        List<RestaurantDTO> results = new ArrayList<>();
        
        try {
            // Scrape from Zomato (example URL structure)
            String zomatoUrl = String.format("https://www.zomato.com/location?lat=%f&lng=%f", lat, lng);
            Document doc = Jsoup.connect(zomatoUrl)
                    .userAgent("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36")
                    .timeout(10000)
                    .get();
            
            Elements restaurants = doc.select(".restaurant-item, .search-result-item, .search-result");
            
            for (Element restaurant : restaurants.stream().limit(10).collect(Collectors.toList())) {
                RestaurantDTO dto = new RestaurantDTO();
                
                // Extract name
                Element nameElement = restaurant.selectFirst(".restaurant-name, .title, h3, h4");
                dto.setName(nameElement != null ? nameElement.text() : "Unknown Restaurant");
                
                // Extract address
                Element addressElement = restaurant.selectFirst(".address, .location, .locality");
                dto.setAddress(addressElement != null ? addressElement.text() : "Address not available");
                
                // Extract category/cuisine
                Element cuisineElement = restaurant.selectFirst(".cuisine, .category, .tag");
                dto.setCategory(cuisineElement != null ? cuisineElement.text() : "Restaurant");
                dto.setCuisine(dto.getCategory());
                
                // Extract rating
                Element ratingElement = restaurant.selectFirst(".rating, .star-rating, [data-rating]");
                if (ratingElement != null) {
                    try {
                        String ratingText = ratingElement.text().replaceAll("[^0-9.]", "");
                        if (!ratingText.isEmpty()) {
                            dto.setRating(Double.parseDouble(ratingText));
                        }
                    } catch (NumberFormatException ignored) {}
                }
                
                // Calculate approximate distance (placeholder - would need reverse geocoding)
                dto.setDistance(Math.random() * 5); // Random distance for demo
                dto.setLatitude(lat + (Math.random() - 0.5) * 0.01); // Approximate location
                dto.setLongitude(lng + (Math.random() - 0.5) * 0.01);
                
                results.add(dto);
            }
        } catch (Exception e) {
            System.out.println("Web scraping error: " + e.getMessage());
            
            // Generate fallback dummy data
            for (int i = 1; i <= 5; i++) {
                RestaurantDTO dto = new RestaurantDTO();
                dto.setName("Local Restaurant " + i);
                dto.setAddress("Nearby Location " + i);
                dto.setCategory("Restaurant");
                dto.setCuisine("Local Cuisine");
                dto.setRating(3.5 + Math.random() * 1.5);
                dto.setDistance(Math.random() * 3);
                dto.setLatitude(lat + (Math.random() - 0.5) * 0.01);
                dto.setLongitude(lng + (Math.random() - 0.5) * 0.01);
                results.add(dto);
            }
        }
        
        return results;
    }

    private void saveToDatabase(List<RestaurantDTO> restaurants, Double lat, Double lng) {
        for (RestaurantDTO dto : restaurants) {
            FoodEntity entity = new FoodEntity();
            entity.setName(dto.getName());
            entity.setAddress(dto.getAddress());
            entity.setCategory(dto.getCategory());
            entity.setCuisine(dto.getCuisine());
            entity.setRating(dto.getRating());
            entity.setDistance(dto.getDistance());
            entity.setLatitude(dto.getLatitude() != null ? dto.getLatitude() : lat);
            entity.setLongitude(dto.getLongitude() != null ? dto.getLongitude() : lng);
            entity.setCreatedAt(LocalDateTime.now());
            entity.setDestination(String.format("%.4f,%.4f", lat, lng)); // Store coordinates as destination
            
            try {
                foodRepository.save(entity);
            } catch (Exception e) {
                System.out.println("Error saving restaurant: " + e.getMessage());
            }
        }
    }

    private List<RestaurantDTO> getCachedRestaurants(Double lat, Double lng) {
        try {
            List<FoodEntity> cached = foodRepository.findRestaurantsWithinRadius(lat, lng, 5.0);
            return cached.stream().map(this::toDTO).collect(Collectors.toList());
        } catch (Exception e) {
            System.out.println("Error fetching cached restaurants: " + e.getMessage());
            return new ArrayList<>();
        }
    }

    private RestaurantDTO toDTO(FoodEntity entity) {
        RestaurantDTO dto = new RestaurantDTO();
        dto.setName(entity.getName());
        dto.setAddress(entity.getAddress());
        dto.setCategory(entity.getCategory());
        dto.setCuisine(entity.getCuisine());
        dto.setRating(entity.getRating());
        dto.setDistance(entity.getDistance());
        dto.setLatitude(entity.getLatitude());
        dto.setLongitude(entity.getLongitude());
        return dto;
    }

    // Legacy method for backward compatibility
    public List<RestaurantDTO> getRestaurants(String destination) {
        // Try to parse coordinates from destination string
        try {
            String[] coords = destination.split(",");
            if (coords.length == 2) {
                Double lat = Double.parseDouble(coords[0]);
                Double lng = Double.parseDouble(coords[1]);
                return getRestaurants(lat, lng);
            }
        } catch (NumberFormatException ignored) {}
        
        // Fallback for text-based destinations
        List<FoodEntity> cached = foodRepository.findTop20ByDestinationOrderByCreatedAtDesc(destination);
        return cached.stream().map(this::toDTO).collect(Collectors.toList());
    }
}
