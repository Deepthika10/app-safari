package com.citysafari.repository;

import com.citysafari.model.WeatherCacheEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDateTime;
import java.util.Optional;

public interface WeatherCacheRepository extends JpaRepository<WeatherCacheEntity, Long> {
    Optional<WeatherCacheEntity> findTop1ByDestinationOrderByCreatedAtDesc(String destination);
    void deleteByCreatedAtBefore(LocalDateTime threshold);
}
