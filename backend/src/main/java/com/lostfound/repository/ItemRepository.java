package com.lostfound.repository;

import com.lostfound.model.Item;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface ItemRepository extends JpaRepository<Item, Long> {
    
    Page<Item> findByType(Item.ItemType type, Pageable pageable);
    
    Page<Item> findByCategory(Item.ItemCategory category, Pageable pageable);
    
    Page<Item> findByStatus(Item.ItemStatus status, Pageable pageable);
    
    Page<Item> findByUserId(Long userId, Pageable pageable);
    
    Page<Item> findByTypeAndStatus(Item.ItemType type, Item.ItemStatus status, Pageable pageable);
    
    @Query("SELECT i FROM Item i WHERE i.status = 'ACTIVE' AND " +
           "LOWER(i.title) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
           "LOWER(i.description) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
           "LOWER(i.brand) LIKE LOWER(CONCAT('%', :keyword, '%'))")
    Page<Item> searchByKeyword(@Param("keyword") String keyword, Pageable pageable);
    
    @Query("SELECT i FROM Item i WHERE i.status = 'ACTIVE' AND i.type = :type AND " +
           "(LOWER(i.title) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
           "LOWER(i.description) LIKE LOWER(CONCAT('%', :keyword, '%')))")
    Page<Item> searchByKeywordAndType(@Param("keyword") String keyword, 
                                     @Param("type") Item.ItemType type, 
                                     Pageable pageable);
    
    @Query("SELECT i FROM Item i WHERE i.status = 'ACTIVE' AND " +
           "i.latitude BETWEEN :minLat AND :maxLat AND " +
           "i.longitude BETWEEN :minLng AND :maxLng")
    Page<Item> findByLocationRange(@Param("minLat") Double minLat,
                                  @Param("maxLat") Double maxLat,
                                  @Param("minLng") Double minLng,
                                  @Param("maxLng") Double maxLng,
                                  Pageable pageable);
    
    @Query("SELECT i FROM Item i WHERE i.status = 'ACTIVE' AND " +
           "i.latitude BETWEEN :minLat AND :maxLat AND " +
           "i.longitude BETWEEN :minLng AND :maxLng AND " +
           "i.type = :type")
    Page<Item> findByLocationRangeAndType(@Param("minLat") Double minLat,
                                         @Param("maxLat") Double maxLat,
                                         @Param("minLng") Double minLng,
                                         @Param("maxLng") Double maxLng,
                                         @Param("type") Item.ItemType type,
                                         Pageable pageable);
    
    @Query("SELECT i FROM Item i WHERE i.status = 'ACTIVE' AND " +
           "i.estimatedValue BETWEEN :minValue AND :maxValue")
    Page<Item> findByValueRange(@Param("minValue") BigDecimal minValue,
                               @Param("maxValue") BigDecimal maxValue,
                               Pageable pageable);
    
    @Query("SELECT i FROM Item i WHERE i.status = 'ACTIVE' AND " +
           "i.lostFoundDate >= :startDate AND i.lostFoundDate <= :endDate")
    Page<Item> findByDateRange(@Param("startDate") LocalDateTime startDate,
                              @Param("endDate") LocalDateTime endDate,
                              Pageable pageable);
    
    @Query("SELECT i FROM Item i WHERE i.status = 'RECOVERED' AND " +
           "i.recoveredDate >= :startDate AND i.recoveredDate <= :endDate")
    Page<Item> findRecoveredByDateRange(@Param("startDate") LocalDateTime startDate,
                                       @Param("endDate") LocalDateTime endDate,
                                       Pageable pageable);
    
    @Query("SELECT COUNT(i) FROM Item i WHERE i.status = 'ACTIVE' AND i.type = :type")
    Long countActiveItemsByType(@Param("type") Item.ItemType type);
    
    @Query("SELECT COUNT(i) FROM Item i WHERE i.status = 'RECOVERED' AND i.type = :type")
    Long countRecoveredItemsByType(@Param("type") Item.ItemType type);
    
    @Query("SELECT i.category, COUNT(i) FROM Item i WHERE i.status = 'ACTIVE' GROUP BY i.category")
    List<Object[]> countItemsByCategory();
    
    @Query("SELECT i.category, COUNT(i) FROM Item i WHERE i.status = 'RECOVERED' GROUP BY i.category")
    List<Object[]> countRecoveredItemsByCategory();
    
    @Query("SELECT i FROM Item i WHERE i.status = 'ACTIVE' AND " +
           "i.createdAt >= :startDate ORDER BY i.createdAt DESC")
    List<Item> findRecentItems(@Param("startDate") LocalDateTime startDate, Pageable pageable);
    
    @Query("SELECT i FROM Item i WHERE i.status = 'ACTIVE' AND " +
           "i.user.id = :userId ORDER BY i.createdAt DESC")
    List<Item> findUserActiveItems(@Param("userId") Long userId);
    
    @Query("SELECT i FROM Item i WHERE i.status = 'RECOVERED' AND " +
           "i.user.id = :userId ORDER BY i.recoveredDate DESC")
    List<Item> findUserRecoveredItems(@Param("userId") Long userId);
} 