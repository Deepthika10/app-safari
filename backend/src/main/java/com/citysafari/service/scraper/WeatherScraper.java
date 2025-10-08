package com.citysafari.service.scraper;

import com.citysafari.dto.WeatherDTO;

public interface WeatherScraper {
    boolean supports(String destination);
    int order();
    WeatherDTO scrape(String destination) throws Exception;
}
