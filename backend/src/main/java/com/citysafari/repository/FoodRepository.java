package com.citysafari.repository;

import com.citysafari.model.FoodEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDateTime;
import java.util.List;

public interface FoodRepository extends JpaRepository<FoodEntity, Long> {
    List<FoodEntity> findTop20ByDestinationOrderByCreatedAtDesc(String destination);
    void deleteByCreatedAtBefore(LocalDateTime threshold);
    
    // Find restaurants within a radius (using Haversine formula approximation)
    @Query("SELECT f FROM FoodEntity f WHERE " +
           "(6371 * acos(cos(radians(:lat)) * cos(radians(f.latitude)) * " +
           "cos(radians(f.longitude) - radians(:lng)) + sin(radians(:lat)) * " +
           "sin(radians(f.latitude)))) < :radiusKm ORDER BY f.rating DESC")
    List<FoodEntity> findRestaurantsWithinRadius(@Param("lat") Double latitude, 
                                                 @Param("lng") Double longitude, 
                                                 @Param("radiusKm") Double radiusKm);
}
