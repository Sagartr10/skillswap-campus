# 🎓 SkillSwap Campus

**SkillSwap Campus** is a comprehensive, full-stack web application designed for university students to exchange skills and knowledge. Whether you want to learn Java, master Photoshop, or get better at Guitar, SkillSwap connects you with peers willing to teach, in exchange for what you know.

## ✨ Key Features
- **Secure Authentication**: Stateless JWT-based authentication system with BCrypt password hashing.
- **Skill Marketplace**: Create, edit, search, and discover skills offered by other students.
- **Exchange Requests**: A robust state-machine for managing skill swap requests (Pending, Accepted, Rejected, Cancelled).
- **Ratings & Feedback**: A built-in 5-star rating system to ensure quality learning experiences.
- **User Profiles**: Manage your bio, view your offered skills, and track your average rating and total exchanges.
- **Modern UI**: A responsive, clean, "Blue & White" student-centric design built with Tailwind CSS.

## 🛠️ Tech Stack
- **Frontend**: React.js, Vite, React Router DOM, Axios, Tailwind CSS, Lucide React, React Hot Toast.
- **Backend**: Java 17, Spring Boot, Spring Security (JWT), Spring Data JPA.
- **Database**: MySQL.

## 📂 Project Structure
```text
skill-swap/
├── backend/               # Spring Boot Application
│   ├── src/main/java/...  # Controllers, Services, Repositories, Entities, DTOs, Security
│   ├── src/main/resources/# application.properties, sample data.sql
│   └── pom.xml            # Maven Dependencies
└── frontend/              # React Application (Vite)
    ├── src/
    │   ├── components/    # Reusable UI components (Cards, Modals, Loaders)
    │   ├── context/       # AuthContext for global JWT state
    │   ├── pages/         # Login, Register, Dashboard, Skills, Requests, Profile
    │   └── services/      # Axios API service abstraction layers
    ├── package.json
    └── tailwind.config.js
```

## 🚀 Installation & Local Development

### Prerequisites
- Node.js (v16+)
- Java JDK 17
- MySQL Server

### 1. Database Setup
Ensure MySQL is running on port `3306` with user `root` and password `root`.
Create a database named `skillswap_db`:
```sql
CREATE DATABASE skillswap_db;
```

### 2. Backend Setup
1. Open a terminal in the `backend` directory.
2. Run the application using Maven:
   ```bash
   ./mvnw spring-boot:run
   ```
   *The backend will start on `http://localhost:8080` and automatically create the database tables. Sample data will be injected from `data.sql`.*

### 3. Frontend Setup
1. Open a new terminal in the `frontend` directory.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
   *The frontend will start on `http://localhost:5173`.*

## 🔗 API Endpoints Summary
| Module | Method | Endpoint | Description |
|--------|--------|----------|-------------|
| **Auth** | POST | `/api/auth/register` | Register a new student |
| | POST | `/api/auth/login` | Authenticate & get JWT |
| **Skills** | GET | `/api/skills/all` | View all public skills |
| | GET | `/api/skills/search?keyword=` | Search skills |
| | POST | `/api/skills/add` | Add a new skill |
| **Requests**| POST | `/api/request/send` | Request an exchange |
| | PUT | `/api/request/accept/{id}` | Accept a request |
| | GET | `/api/request/received` | View incoming requests |
| **Ratings** | POST | `/api/ratings/add` | Submit a 1-5 star review |
| | GET | `/api/ratings/average/{id}`| Get average rating |

## 🔮 Future Enhancements
- **Real-Time Chat**: Integrate WebSockets to allow students to message each other after a request is accepted.
- **Email Notifications**: Send SMTP emails when a request is received or accepted.
- **Profile Avatars**: Integrate AWS S3 for uploading custom profile pictures.

---
*Developed for the SkillSwap Campus Platform.*
