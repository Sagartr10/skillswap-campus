package com.skillswap.service;

import com.skillswap.dto.CreateRatingDTO;
import com.skillswap.dto.RatingDTO;
import com.skillswap.entity.ExchangeRequest;
import com.skillswap.entity.Rating;
import com.skillswap.entity.User;
import com.skillswap.repository.ExchangeRequestRepository;
import com.skillswap.repository.RatingRepository;
import com.skillswap.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class RatingService {

    private final RatingRepository ratingRepository;
    private final UserRepository userRepository;
    private final ExchangeRequestRepository requestRepository;

    public RatingService(RatingRepository ratingRepository, UserRepository userRepository, ExchangeRequestRepository requestRepository) {
        this.ratingRepository = ratingRepository;
        this.userRepository = userRepository;
        this.requestRepository = requestRepository;
    }

    public RatingDTO addRating(CreateRatingDTO ratingDTO) {
        User user = userRepository.findById(ratingDTO.getUserId())
                .orElseThrow(() -> new RuntimeException("User not found"));
        User reviewer = userRepository.findById(ratingDTO.getReviewerId())
                .orElseThrow(() -> new RuntimeException("Reviewer not found"));
        ExchangeRequest request = requestRepository.findById(ratingDTO.getExchangeRequestId())
                .orElseThrow(() -> new RuntimeException("Exchange request not found"));

        Rating rating = new Rating();
        rating.setRating(ratingDTO.getRating());
        rating.setFeedback(ratingDTO.getFeedback());
        rating.setUser(user);
        rating.setReviewer(reviewer);
        rating.setExchangeRequest(request);

        Rating savedRating = ratingRepository.save(rating);
        return mapToDTO(savedRating);
    }

    public List<RatingDTO> getUserRatings(Long userId) {
        return ratingRepository.findByUserId(userId).stream()
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    public Double getAverageRating(Long userId) {
        List<Rating> ratings = ratingRepository.findByUserId(userId);
        if (ratings.isEmpty()) return 0.0;
        return ratings.stream()
                .mapToInt(Rating::getRating)
                .average()
                .orElse(0.0);
    }

    private RatingDTO mapToDTO(Rating rating) {
        RatingDTO dto = new RatingDTO();
        dto.setId(rating.getId());
        dto.setRating(rating.getRating());
        dto.setFeedback(rating.getFeedback());
        dto.setUserId(rating.getUser().getId());
        dto.setReviewerId(rating.getReviewer().getId());
        dto.setReviewerName(rating.getReviewer().getName());
        dto.setCreatedAt(rating.getCreatedAt());
        return dto;
    }
}
