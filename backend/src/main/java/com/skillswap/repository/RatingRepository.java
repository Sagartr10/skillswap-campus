package com.skillswap.repository;

import com.skillswap.entity.Rating;
import com.skillswap.entity.User;
import com.skillswap.entity.ExchangeRequest;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface RatingRepository extends JpaRepository<Rating, Long> {
    List<Rating> findByUserId(Long userId);
    boolean existsByReviewerAndExchangeRequest(User reviewer, ExchangeRequest exchangeRequest);
    
    @Query("SELECT AVG(r.rating) FROM Rating r WHERE r.user.id = :userId")
    Double getAverageRatingForUser(@Param("userId") Long userId);
}
