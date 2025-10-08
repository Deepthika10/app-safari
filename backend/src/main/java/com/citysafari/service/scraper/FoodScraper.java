package com.citysafari.service.scraper;

import com.citysafari.dto.RestaurantDTO;

import java.util.List;

public interface FoodScraper {
    boolean supports(String destination);
    List<RestaurantDTO> scrape(String destination) throws Exception;
    default int order() { return 0; }
}
