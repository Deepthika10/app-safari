package com.citysafari.service.scraper;

import com.citysafari.dto.PlaceDTO;

import java.util.List;

public interface PlacesScraper {
    boolean supports(String destination);
    List<PlaceDTO> scrape(String destination) throws Exception;
    default int order() { return 0; }
}
