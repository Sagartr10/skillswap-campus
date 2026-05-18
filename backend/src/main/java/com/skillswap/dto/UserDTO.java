package com.skillswap.dto;

public class UserDTO {
    private Long id;
    private String name;
    private String email;
    private String bio;

    public UserDTO() {}

    public UserDTO(Long id, String name, String email, String bio) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.bio = bio;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getBio() { return bio; }
    public void setBio(String bio) { this.bio = bio; }

    public static class UserDTOBuilder {
        private Long id;
        private String name;
        private String email;
        private String bio;

        public UserDTOBuilder id(Long id) { this.id = id; return this; }
        public UserDTOBuilder name(String name) { this.name = name; return this; }
        public UserDTOBuilder email(String email) { this.email = email; return this; }
        public UserDTOBuilder bio(String bio) { this.bio = bio; return this; }

        public UserDTO build() {
            return new UserDTO(id, name, email, bio);
        }
    }

    public static UserDTOBuilder builder() {
        return new UserDTOBuilder();
    }
}
