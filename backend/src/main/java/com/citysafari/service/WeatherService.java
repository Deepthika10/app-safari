package com.citysafari.service;

import com.citysafari.dto.WeatherDTO;
import com.citysafari.model.WeatherCacheEntity;
import com.citysafari.repository.WeatherCacheRepository;
import com.citysafari.service.scraper.WeatherScraper;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.Comparator;
import java.util.List;

@Service
public class WeatherService {
    private final WeatherCacheRepository weatherCacheRepository;
    private final List<WeatherScraper> scrapers;

    public WeatherService(WeatherCacheRepository weatherCacheRepository, List<WeatherScraper> scrapers) {
        this.weatherCacheRepository = weatherCacheRepository;
        this.scrapers = scrapers;
    }

    public WeatherDTO getWeather(String destination) {
        // Return fresh cache if available (<= 1 hour old)
        LocalDateTime freshThreshold = LocalDateTime.now().minusHours(1);
        var fresh = weatherCacheRepository.findTop1ByDestinationOrderByCreatedAtDesc(destination)
                .filter(e -> e.getCreatedAt() != null && e.getCreatedAt().isAfter(freshThreshold))
                .map(this::toDTO);
        if (fresh.isPresent()) return fresh.get();

        // Try scrapers in order
        WeatherDTO live = null;
        for (WeatherScraper scraper : scrapers.stream().sorted(Comparator.comparingInt(WeatherScraper::order)).toList()) {
            try {
                if (scraper.supports(destination)) {
                    live = scraper.scrape(destination);
                    if (live != null) break;
                }
            } catch (Exception ignored) { }
        }

        if (live != null) {
            // Cache live data
            WeatherCacheEntity e = new WeatherCacheEntity();
            e.setDestination(destination);
            e.setTemperature(live.getTemperature());
            e.setCondition(live.getCondition());
            e.setHumidity(live.getHumidity());
            e.setWindSpeed(live.getWindSpeed());
            e.setDescription(live.getDescription());
            e.setCreatedAt(LocalDateTime.now());
            weatherCacheRepository.save(e);
            return live;
        }

        // Fallback: return last cached even if stale, or a minimal placeholder (not cached)
        return weatherCacheRepository.findTop1ByDestinationOrderByCreatedAtDesc(destination)
                .map(this::toDTO)
                .orElseGet(() -> {
                    WeatherDTO dto = new WeatherDTO();
                    dto.setCondition("Unavailable");
                    dto.setDescription("Weather data unavailable right now");
                    return dto;
                });
    }

    private WeatherDTO toDTO(WeatherCacheEntity e) {
        WeatherDTO dto = new WeatherDTO();
        dto.setTemperature(e.getTemperature());
        dto.setCondition(e.getCondition());
        dto.setHumidity(e.getHumidity());
        dto.setWindSpeed(e.getWindSpeed());
        dto.setDescription(e.getDescription());
        return dto;
    }
}
