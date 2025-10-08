package com.citysafari.service.scraper;

import java.util.List;

import com.citysafari.dto.TransportDTO;

public interface TransportScraper {
    boolean supports(String source, String destination);
    List<TransportDTO> scrape(String source, String destination) throws Exception;
    default int order() { return 100; }
}
