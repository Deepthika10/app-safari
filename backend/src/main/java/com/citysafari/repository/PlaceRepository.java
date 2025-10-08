package com.citysafari.repository;

import com.citysafari.model.PlaceEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDateTime;
import java.util.List;

public interface PlaceRepository extends JpaRepository<PlaceEntity, Long> {
    List<PlaceEntity> findTop20ByDestinationOrderByCreatedAtDesc(String destination);
    void deleteByCreatedAtBefore(LocalDateTime threshold);
}
