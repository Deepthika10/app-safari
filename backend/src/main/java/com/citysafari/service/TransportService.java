package com.citysafari.service;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import com.citysafari.dto.TransportDTO;
import com.citysafari.model.TransportEntity;
import com.citysafari.repository.TransportRepository;
import com.citysafari.service.scraper.TransportScraper;

@Service
public class TransportService {
    private final TransportRepository transportRepository;
    private final List<TransportScraper> scrapers;

    public TransportService(TransportRepository transportRepository, List<TransportScraper> scrapers) {
        this.transportRepository = transportRepository;
        this.scrapers = scrapers;
    }

    public List<TransportDTO> getTransportOptions(String source, String destination) {
        LocalDateTime threshold = LocalDateTime.now().minusHours(12);
        List<TransportEntity> cached = transportRepository.findTop10BySourceAndDestinationOrderByCreatedAtDesc(source, destination)
                .stream().filter(e -> e.getCreatedAt() != null && e.getCreatedAt().isAfter(threshold))
                .collect(Collectors.toList());
        if (!cached.isEmpty()) {
            return cached.stream().map(this::toDTO).collect(Collectors.toList());
        }

        // Try real scrapers first (if any are registered)
        List<TransportDTO> scraped = new ArrayList<>();
        boolean fromScraper = false;
        if (scrapers != null) {
            for (TransportScraper scraper : scrapers.stream()
                    .sorted((a, b) -> Integer.compare(a.order(), b.order()))
                    .toList()) {
                try {
                    List<TransportDTO> result = scraper.scrape(source, destination);
                    if (result != null && !result.isEmpty()) {
                        scraped = result;
                        fromScraper = true;
                        break;
                    }
                } catch (Exception ignored) { }
            }
        }

        // Fallback demo (not cached)
        if (scraped.isEmpty()) {
            scraped.add(new TransportDTO("train", "IRCTC", source + " → " + destination, 450.0, "4h 30m", "Popular express train"));
            scraped.add(new TransportDTO("bus", "State Bus", source + " → " + destination, 300.0, "6h 10m", "AC Seater bus"));
            scraped.add(new TransportDTO("auto", "City Auto", null, 120.0, "30m", "Approximate intra-city fare"));
        }

        // Cache only real scraped results
        if (fromScraper) {
            for (TransportDTO t : scraped) {
                TransportEntity e = new TransportEntity();
                e.setSource(source);
                e.setDestination(destination);
                e.setType(t.getType());
                e.setProvider(t.getProvider());
                e.setRouteInfo(t.getRoute());
                e.setPrice(t.getPrice());
                e.setCurrency(t.getCurrency());
                e.setDistanceKm(t.getDistanceKm());
                e.setDuration(t.getDuration());
                e.setDescription(t.getDescription());
                e.setCreatedAt(LocalDateTime.now());
                transportRepository.save(e);
            }
        }
        return scraped;
    }

    private TransportDTO toDTO(TransportEntity e) {
        return new TransportDTO(e.getType(), e.getProvider(), e.getRouteInfo(), 
                              e.getPrice(), e.getCurrency(), e.getDistanceKm(), 
                              e.getDuration(), e.getDescription());
    }
}
