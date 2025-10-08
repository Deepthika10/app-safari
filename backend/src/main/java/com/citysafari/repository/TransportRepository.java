package com.citysafari.repository;

import com.citysafari.model.TransportEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDateTime;
import java.util.List;

public interface TransportRepository extends JpaRepository<TransportEntity, Long> {
    List<TransportEntity> findTop10BySourceAndDestinationOrderByCreatedAtDesc(String source, String destination);
    void deleteByCreatedAtBefore(LocalDateTime threshold);
}
