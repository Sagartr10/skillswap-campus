package com.skillswap.dto.auth;

public class AuthenticationResponse {
    private String token;
    private String message;
    private String name;
    private String email;
    private Long id;

    // Default constructor
    public AuthenticationResponse() {}

    // All-args constructor
    public AuthenticationResponse(String token, String message, String name, String email, Long id) {
        this.token = token;
        this.message = message;
        this.name = name;
        this.email = email;
        this.id = id;
    }

    // Getters and Setters
    public String getToken() { return token; }
    public void setToken(String token) { this.token = token; }

    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    // Static Builder equivalent
    public static class AuthenticationResponseBuilder {
        private String token;
        private String message;
        private String name;
        private String email;
        private Long id;

        public AuthenticationResponseBuilder token(String token) { this.token = token; return this; }
        public AuthenticationResponseBuilder message(String message) { this.message = message; return this; }
        public AuthenticationResponseBuilder name(String name) { this.name = name; return this; }
        public AuthenticationResponseBuilder email(String email) { this.email = email; return this; }
        public AuthenticationResponseBuilder id(Long id) { this.id = id; return this; }

        public AuthenticationResponse build() {
            return new AuthenticationResponse(token, message, name, email, id);
        }
    }

    public static AuthenticationResponseBuilder builder() {
        return new AuthenticationResponseBuilder();
    }
}
