package com.skillswap.dto;

public class SkillDTO {
    private Long id;
    private String skillName;
    private String description;
    private Long userId;
    private String userName;

    public SkillDTO() {}

    public SkillDTO(Long id, String skillName, String description, Long userId, String userName) {
        this.id = id;
        this.skillName = skillName;
        this.description = description;
        this.userId = userId;
        this.userName = userName;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getSkillName() { return skillName; }
    public void setSkillName(String skillName) { this.skillName = skillName; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }

    public String getUserName() { return userName; }
    public void setUserName(String userName) { this.userName = userName; }

    public static class SkillDTOBuilder {
        private Long id;
        private String skillName;
        private String description;
        private Long userId;
        private String userName;

        public SkillDTOBuilder id(Long id) { this.id = id; return this; }
        public SkillDTOBuilder skillName(String skillName) { this.skillName = skillName; return this; }
        public SkillDTOBuilder description(String description) { this.description = description; return this; }
        public SkillDTOBuilder userId(Long userId) { this.userId = userId; return this; }
        public SkillDTOBuilder userName(String userName) { this.userName = userName; return this; }

        public SkillDTO build() {
            return new SkillDTO(id, skillName, description, userId, userName);
        }
    }

    public static SkillDTOBuilder builder() {
        return new SkillDTOBuilder();
    }
}
