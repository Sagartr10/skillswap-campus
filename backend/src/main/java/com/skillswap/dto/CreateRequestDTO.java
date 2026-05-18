package com.skillswap.dto;

public class CreateRequestDTO {
    private Long receiverId;
    private Long skillId;

    public CreateRequestDTO() {}

    public Long getReceiverId() { return receiverId; }
    public void setReceiverId(Long receiverId) { this.receiverId = receiverId; }

    public Long getSkillId() { return skillId; }
    public void setSkillId(Long skillId) { this.skillId = skillId; }
}
