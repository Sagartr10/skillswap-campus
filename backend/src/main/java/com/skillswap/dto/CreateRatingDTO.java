package com.skillswap.dto;

public class CreateRatingDTO {
    private int rating;
    private String feedback;
    private Long userId;
    private Long reviewerId;
    private Long exchangeRequestId;

    public CreateRatingDTO() {}

    public int getRating() { return rating; }
    public void setRating(int rating) { this.rating = rating; }

    public String getFeedback() { return feedback; }
    public void setFeedback(String feedback) { this.feedback = feedback; }

    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }

    public Long getReviewerId() { return reviewerId; }
    public void setReviewerId(Long reviewerId) { this.reviewerId = reviewerId; }

    public Long getExchangeRequestId() { return exchangeRequestId; }
    public void setExchangeRequestId(Long exchangeRequestId) { this.exchangeRequestId = exchangeRequestId; }
}
