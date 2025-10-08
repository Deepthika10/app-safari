package com.citysafari.service.scraper;

import com.citysafari.dto.EventDTO;

import java.util.List;

public interface EventsScraper {
    boolean supports(String destination);
    List<EventDTO> scrape(String destination) throws Exception;
    default int order() { return 0; }
}
