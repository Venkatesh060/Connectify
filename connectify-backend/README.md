# Connectify Backend — Spring Boot + MySQL

REST API backend for the Connectify social media platform.

---

## Tech Stack

| Layer        | Technology                          |
|--------------|-------------------------------------|
| Framework    | Spring Boot 3.2                     |
| Language     | Java 21                             |
| Database     | MySQL 8+                            |
| ORM          | Spring Data JPA / Hibernate         |
| Security     | Spring Security + JWT (jjwt 0.12)   |
| Validation   | Jakarta Bean Validation             |
| Build        | Maven                               |
| Utilities    | Lombok                              |

---

## Prerequisites

- Java 21+
- Maven 3.9+
- MySQL 8+

---

## Setup

### 1. Create the MySQL database

```sql
CREATE DATABASE connectify CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'connectify_user'@'localhost' IDENTIFIED BY 'your_password';
GRANT ALL PRIVILEGES ON connectify.* TO 'connectify_user'@'localhost';
FLUSH PRIVILEGES;
```

### 2. Configure application.properties

Edit `src/main/resources/application.properties`:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/connectify?createDatabaseIfNotExist=true&useSSL=false&serverTimezone=UTC
spring.datasource.username=connectify_user
spring.datasource.password=your_password

# Generate a strong secret: openssl rand -base64 64
app.jwt.secret=YOUR_BASE64_SECRET_HERE
app.jwt.expiration-ms=86400000
```

### 3. Build and run

```bash
# Build
mvn clean package -DskipTests

# Run
mvn spring-boot:run

# Or run the JAR directly
java -jar target/connectify-backend-1.0.0.jar
```

Server starts on **http://localhost:8080**

---

## Project Structure

```
src/main/java/com/connectify/
├── ConnectifyApplication.java
│
├── config/
│   └── SecurityConfig.java           # JWT filter chain, CORS, public routes
│
├── controller/
│   ├── AuthController.java           # POST /api/auth/login|signup
│   ├── UserController.java           # GET|PUT /api/users, follow/unfollow
│   ├── PostController.java           # CRUD /api/posts, like/unlike
│   ├── CommentController.java        # CRUD /api/posts/{id}/comments
│   ├── NotificationController.java   # GET /api/notifications
│   └── SecurityUtils.java            # Extract current user from JWT
│
├── dto/
│   ├── request/                      # LoginRequest, SignupRequest, etc.
│   └── response/                     # ApiResponse<T>, UserResponse, PostResponse, etc.
│
├── exception/
│   ├── GlobalExceptionHandler.java   # @RestControllerAdvice
│   ├── ResourceNotFoundException.java
│   ├── UnauthorizedException.java
│   └── DuplicateFieldException.java
│
├── model/
│   ├── User.java                     # @Entity with followers/following join tables
│   ├── Post.java                     # @Entity with likes join table
│   ├── Comment.java                  # @Entity
│   └── Notification.java             # @Entity
│
├── repository/
│   ├── UserRepository.java
│   ├── PostRepository.java
│   ├── CommentRepository.java
│   └── NotificationRepository.java
│
├── security/
│   ├── UserDetailsServiceImpl.java   # Loads user by UUID (JWT subject)
│   └── jwt/
│       ├── JwtUtils.java             # generate / validate / parse JWT
│       └── JwtAuthFilter.java        # OncePerRequestFilter
│
└── service/
    ├── AuthService.java  (+ impl)
    ├── UserService.java  (+ impl)
    ├── PostService.java  (+ impl)
    ├── CommentService.java (+ impl)
    └── NotificationService.java (+ impl)
```

---

## MySQL Tables (auto-created by Hibernate)

| Table             | Description                              |
|-------------------|------------------------------------------|
| `users`           | User accounts                            |
| `user_followers`  | Many-to-many: who follows whom           |
| `user_following`  | Many-to-many: who the user follows       |
| `posts`           | Posts with content and optional image    |
| `post_likes`      | Many-to-many: which users liked a post   |
| `comments`        | Comments linked to posts and users       |
| `notifications`   | Like / comment / follow notifications    |

---

## API Reference

> All protected endpoints require: `Authorization: Bearer <JWT>`

### Auth

| Method | Endpoint              | Auth | Description            |
|--------|-----------------------|------|------------------------|
| POST   | `/api/auth/signup`    | ✗    | Register new user      |
| POST   | `/api/auth/login`     | ✗    | Login, returns JWT     |

**Signup body:**
```json
{ "username": "aurora_dev", "email": "aurora@dev.io", "password": "secret123", "bio": "Hello!" }
```

**Login body:**
```json
{ "email": "aurora@dev.io", "password": "secret123" }
```

**Response (both):**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "eyJhbGci...",
    "type": "Bearer",
    "user": { "id": "...", "username": "aurora_dev", ... }
  }
}
```

---

### Users

| Method | Endpoint                      | Auth | Description              |
|--------|-------------------------------|------|--------------------------|
| GET    | `/api/users`                  | ✗    | List all users           |
| GET    | `/api/users/{id}`             | ✗    | Get user by ID           |
| GET    | `/api/users/username/{name}`  | ✗    | Get user by username     |
| PUT    | `/api/users/{id}`             | ✓    | Update own profile       |
| POST   | `/api/users/{id}/follow`      | ✓    | Follow a user            |
| POST   | `/api/users/{id}/unfollow`    | ✓    | Unfollow a user          |

---

### Posts

| Method | Endpoint                   | Auth | Description               |
|--------|----------------------------|------|---------------------------|
| POST   | `/api/posts`               | ✓    | Create a post             |
| GET    | `/api/posts`               | ✗    | Get all posts             |
| GET    | `/api/posts/{id}`          | ✗    | Get post by ID            |
| GET    | `/api/posts/user/{userId}` | ✗    | Get posts by user         |
| PUT    | `/api/posts/{id}`          | ✓    | Update own post           |
| DELETE | `/api/posts/{id}`          | ✓    | Delete own post           |
| POST   | `/api/posts/{id}/like`     | ✓    | Like a post               |
| POST   | `/api/posts/{id}/unlike`   | ✓    | Unlike a post             |

---

### Comments

| Method | Endpoint                                    | Auth | Description               |
|--------|---------------------------------------------|------|---------------------------|
| POST   | `/api/posts/{postId}/comments`              | ✓    | Add comment to post       |
| GET    | `/api/posts/{postId}/comments`              | ✗    | Get all comments for post |
| DELETE | `/api/posts/{postId}/comments/{commentId}`  | ✓    | Delete comment            |

---

### Notifications

| Method | Endpoint                               | Auth | Description                    |
|--------|----------------------------------------|------|--------------------------------|
| GET    | `/api/notifications`                   | ✓    | Get my notifications           |
| GET    | `/api/notifications/unread-count`      | ✓    | Get unread notification count  |
| PUT    | `/api/notifications/mark-all-read`     | ✓    | Mark all as read               |

---

## Connecting to the React Frontend

In the React `AppContext.jsx`, replace in-memory mutations with fetch calls:

```js
// Login example
const res = await fetch("http://localhost:8080/api/auth/login", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ email, password }),
});
const { data } = await res.json();
// data.token  → store in localStorage
// data.user   → set as currentUser

// Authenticated request example
await fetch("http://localhost:8080/api/posts", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "Authorization": `Bearer ${token}`,
  },
  body: JSON.stringify({ content }),
});
```

---

## Response Format

Every endpoint returns:

```json
{
  "success": true | false,
  "message": "Human-readable message",
  "data": { ... } | null
}
```

Validation errors return HTTP 400 with:
```json
{
  "success": false,
  "message": "Validation failed",
  "data": { "fieldName": "error message" }
}
```
