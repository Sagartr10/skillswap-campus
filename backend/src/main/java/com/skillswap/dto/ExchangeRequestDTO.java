package com.skillswap.dto;

import java.time.LocalDateTime;

public class ExchangeRequestDTO {
    private Long id;
    private Long senderId;
    private String senderName;
    private Long receiverId;
    private String receiverName;
    private Long skillId;
    private String skillName;
    private String status;
    private LocalDateTime createdAt;

    public ExchangeRequestDTO() {}

    public ExchangeRequestDTO(Long id, Long senderId, String senderName, Long receiverId, String receiverName, Long skillId, String skillName, String status, LocalDateTime createdAt) {
        this.id = id;
        this.senderId = senderId;
        this.senderName = senderName;
        this.receiverId = receiverId;
        this.receiverName = receiverName;
        this.skillId = skillId;
        this.skillName = skillName;
        this.status = status;
        this.createdAt = createdAt;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getSenderId() { return senderId; }
    public void setSenderId(Long senderId) { this.senderId = senderId; }

    public String getSenderName() { return senderName; }
    public void setSenderName(String senderName) { this.senderName = senderName; }

    public Long getReceiverId() { return receiverId; }
    public void setReceiverId(Long receiverId) { this.receiverId = receiverId; }

    public String getReceiverName() { return receiverName; }
    public void setReceiverName(String receiverName) { this.receiverName = receiverName; }

    public Long getSkillId() { return skillId; }
    public void setSkillId(Long skillId) { this.skillId = skillId; }

    public String getSkillName() { return skillName; }
    public void setSkillName(String skillName) { this.skillName = skillName; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public static class ExchangeRequestDTOBuilder {
        private Long id;
        private Long senderId;
        private String senderName;
        private Long receiverId;
        private String receiverName;
        private Long skillId;
        private String skillName;
        private String status;
        private LocalDateTime createdAt;

        public ExchangeRequestDTOBuilder id(Long id) { this.id = id; return this; }
        public ExchangeRequestDTOBuilder senderId(Long senderId) { this.senderId = senderId; return this; }
        public ExchangeRequestDTOBuilder senderName(String senderName) { this.senderName = senderName; return this; }
        public ExchangeRequestDTOBuilder receiverId(Long receiverId) { this.receiverId = receiverId; return this; }
        public ExchangeRequestDTOBuilder receiverName(String receiverName) { this.receiverName = receiverName; return this; }
        public ExchangeRequestDTOBuilder skillId(Long skillId) { this.skillId = skillId; return this; }
        public ExchangeRequestDTOBuilder skillName(String skillName) { this.skillName = skillName; return this; }
        public ExchangeRequestDTOBuilder status(String status) { this.status = status; return this; }
        public ExchangeRequestDTOBuilder createdAt(LocalDateTime createdAt) { this.createdAt = createdAt; return this; }

        public ExchangeRequestDTO build() {
            return new ExchangeRequestDTO(id, senderId, senderName, receiverId, receiverName, skillId, skillName, status, createdAt);
        }
    }

    public static ExchangeRequestDTOBuilder builder() {
        return new ExchangeRequestDTOBuilder();
    }
}
