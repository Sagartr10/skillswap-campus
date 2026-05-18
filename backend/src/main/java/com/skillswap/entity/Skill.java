package com.skillswap.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "skills")
public class Skill {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "skill_name", nullable = false)
    private String skillName;

    @Column(length = 1000)
    private String description;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    public Skill() {}

    public Skill(Long id, String skillName, String description, User user) {
        this.id = id;
        this.skillName = skillName;
        this.description = description;
        this.user = user;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getSkillName() { return skillName; }
    public void setSkillName(String skillName) { this.skillName = skillName; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }

    public static class SkillBuilder {
        private Long id;
        private String skillName;
        private String description;
        private User user;

        public SkillBuilder id(Long id) { this.id = id; return this; }
        public SkillBuilder skillName(String skillName) { this.skillName = skillName; return this; }
        public SkillBuilder description(String description) { this.description = description; return this; }
        public SkillBuilder user(User user) { this.user = user; return this; }

        public Skill build() {
            return new Skill(id, skillName, description, user);
        }
    }

    public static SkillBuilder builder() {
        return new SkillBuilder();
    }
}
