package com.citysafari.repository;

import com.citysafari.model.EventEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDateTime;
import java.util.List;

public interface EventRepository extends JpaRepository<EventEntity, Long> {
    List<EventEntity> findTop20ByDestinationOrderByCreatedAtDesc(String destination);
    void deleteByCreatedAtBefore(LocalDateTime threshold);
}
