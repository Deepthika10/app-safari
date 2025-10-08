package com.citysafari.service;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import com.citysafari.dto.PlaceDTO;
import com.citysafari.model.PlaceEntity;
import com.citysafari.repository.PlaceRepository;
import com.citysafari.service.scraper.PlacesScraper;

@Service
public class PlacesService {
    private final PlaceRepository placeRepository;
    private final List<PlacesScraper> scrapers;

    public PlacesService(PlaceRepository placeRepository, List<PlacesScraper> scrapers) {
        this.placeRepository = placeRepository;
        this.scrapers = scrapers;
    }

    public List<PlaceDTO> getPlaces(String destination) {
        LocalDateTime threshold = LocalDateTime.now().minusHours(24);
        List<PlaceEntity> cached = placeRepository.findTop20ByDestinationOrderByCreatedAtDesc(destination)
                .stream().filter(e -> e.getCreatedAt() != null && e.getCreatedAt().isAfter(threshold))
                .collect(Collectors.toList());
        if (!cached.isEmpty()) {
            return cached.stream().map(this::toDTO).collect(Collectors.toList());
        }

        // Try scrapers (polymorphic)
        List<PlaceDTO> scraped = new ArrayList<>();
        boolean fromScraper = false;
        try {
            for (PlacesScraper scraper : scrapers.stream().sorted((a,b) -> Integer.compare(a.order(), b.order())).toList()) {
                if (scraper.supports(destination)) {
                    List<PlaceDTO> result = scraper.scrape(destination);
                    if (result != null && !result.isEmpty()) {
                        scraped = result;
                        fromScraper = true;
                        break;
                    }
                }
            }
        } catch (Exception ignored) { }
        if (scraped.isEmpty()) {
            // Fallback stub
            scraped.add(new PlaceDTO("City Museum", "Museum", 4.5, "A curated collection of local history.", "Downtown"));
            scraped.add(new PlaceDTO("Central Park", "Park", 4.7, "Lush greenery and jogging tracks.", "Central District"));
        }

        // cache
        if (fromScraper) {
            for (PlaceDTO p : scraped) {
                PlaceEntity e = new PlaceEntity();
                e.setDestination(destination);
                e.setName(p.getName());
                e.setType(p.getType());
                e.setRating(p.getRating());
                e.setDescription(p.getDescription());
                e.setLocation(p.getLocation());
                e.setCreatedAt(LocalDateTime.now());
                placeRepository.save(e);
            }
        }
        return scraped;
    }

    private PlaceDTO toDTO(PlaceEntity e) {
        return new PlaceDTO(e.getName(), e.getType(), e.getRating(), e.getDescription(), e.getLocation());
    }
}
