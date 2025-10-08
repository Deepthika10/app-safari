package com.citysafari.service;

import com.citysafari.dto.EventDTO;
import com.citysafari.model.EventEntity;
import com.citysafari.repository.EventRepository;
import com.citysafari.service.scraper.EventsScraper;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.Comparator;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class EventsService {
    private final EventRepository eventRepository;
    private final List<EventsScraper> scrapers;

    public EventsService(EventRepository eventRepository, List<EventsScraper> scrapers) {
        this.eventRepository = eventRepository;
        this.scrapers = scrapers;
    }

    public List<EventDTO> getEvents(String destination) {
        LocalDateTime threshold = LocalDateTime.now().minusHours(12);
        List<EventEntity> cached = eventRepository.findTop20ByDestinationOrderByCreatedAtDesc(destination)
                .stream().filter(e -> e.getCreatedAt() != null && e.getCreatedAt().isAfter(threshold))
                .collect(Collectors.toList());
        if (!cached.isEmpty()) {
            return cached.stream().map(this::toDTO).collect(Collectors.toList());
        }

        List<EventDTO> scraped = null;
        for (EventsScraper scraper : scrapers.stream().sorted(Comparator.comparingInt(EventsScraper::order)).toList()) {
            try {
                if (scraper.supports(destination)) {
                    scraped = scraper.scrape(destination);
                    if (scraped != null && !scraped.isEmpty()) break;
                }
            } catch (Exception ignored) { }
        }

        if (scraped != null && !scraped.isEmpty()) {
            for (EventDTO ev : scraped) {
                EventEntity e = new EventEntity();
                e.setDestination(destination);
                e.setTitle(ev.getTitle());
                e.setDate(ev.getDate());
                e.setVenue(ev.getVenue());
                e.setType(ev.getType());
                e.setPrice(ev.getPrice());
                e.setDescription(ev.getDescription());
                e.setCreatedAt(LocalDateTime.now());
                eventRepository.save(e);
            }
            return scraped;
        }

        // Fallback (not cached)
        return List.of();
    }

    private EventDTO toDTO(EventEntity e) {
        return new EventDTO(e.getTitle(), e.getDate(), e.getVenue(), e.getType(), e.getPrice(), e.getDescription());
    }
}
