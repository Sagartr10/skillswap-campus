-- Sample Data for SkillSwap Campus Database

-- Note: Passwords are all 'password' hashed with BCrypt.
-- Insert Sample Users
INSERT INTO users (id, name, email, password, role, bio) VALUES
(1, 'Sagar', 'sagar@campus.edu', '$2a$10$X/h.Wk.Yx3qP8U0xXw.THeV/A6k4D3q2B/QxXh/6uK.G1X7bYVvC6', 'USER', 'Computer Science major. Passionate about AI and Web Dev.'),
(2, 'Priya Sharma', 'priya@campus.edu', '$2a$10$X/h.Wk.Yx3qP8U0xXw.THeV/A6k4D3q2B/QxXh/6uK.G1X7bYVvC6', 'USER', 'Graphic Design student. Love creating vector art and UI/UX.'),
(3, 'Rahul Verma', 'rahul@campus.edu', '$2a$10$X/h.Wk.Yx3qP8U0xXw.THeV/A6k4D3q2B/QxXh/6uK.G1X7bYVvC6', 'USER', 'Business major with a minor in statistics. Data enthusiast.');

-- Insert Sample Skills
INSERT INTO skills (id, skill_name, description, user_id) VALUES
(1, 'Advanced Java Spring Boot', 'I can teach you how to build secure microservices and REST APIs using Spring Boot and JPA.', 1),
(2, 'React JS Fundamentals', 'Learn how to build interactive user interfaces using React hooks, components, and state management.', 1),
(3, 'Figma UI/UX Design', 'I will teach you wireframing, prototyping, and modern UI design principles in Figma.', 2),
(4, 'Adobe Illustrator', 'Learn the basics of vector graphics, logos, and digital illustration.', 2),
(5, 'Data Analysis with Python', 'I can help you master Pandas, NumPy, and Matplotlib for data science projects.', 3);

-- Insert Sample Exchange Requests
-- 1. Priya wants to learn Java from Sagar (Accepted)
INSERT INTO exchange_requests (id, sender_id, receiver_id, skill_id, status, created_at) VALUES
(1, 2, 1, 1, 'ACCEPTED', CURRENT_TIMESTAMP);

-- 2. Sagar wants to learn Figma from Priya (Pending)
INSERT INTO exchange_requests (id, sender_id, receiver_id, skill_id, status, created_at) VALUES
(2, 1, 2, 3, 'PENDING', CURRENT_TIMESTAMP);

-- 3. Rahul wants to learn React from Sagar (Rejected)
INSERT INTO exchange_requests (id, sender_id, receiver_id, skill_id, status, created_at) VALUES
(3, 3, 1, 2, 'REJECTED', CURRENT_TIMESTAMP);

-- Insert Sample Ratings
-- 1. Priya rates Sagar 5 stars for the Java lesson
INSERT INTO ratings (id, rating, feedback, user_id, reviewer_id, exchange_request_id, created_at) VALUES
(1, 5, 'Sagar is a fantastic teacher! He explained Spring Boot concepts very clearly and helped me debug my code.', 1, 2, 1, CURRENT_TIMESTAMP);

-- Restart ID sequences to prevent primary key violations during manual registration
ALTER TABLE users ALTER COLUMN id RESTART WITH 100;
ALTER TABLE skills ALTER COLUMN id RESTART WITH 100;
ALTER TABLE exchange_requests ALTER COLUMN id RESTART WITH 100;
ALTER TABLE ratings ALTER COLUMN id RESTART WITH 100;
