# Spring Security Implementation

## Overview
This application implements Spring Security with JWT-based authentication, MongoDB user storage, and Role-Based Access Control (RBAC).

## Features
- JWT token-based authentication
- Stateless session management
- Role-Based Access Control (RBAC)
- MongoDB for user storage
- Password encryption with BCrypt
- Custom authentication manager

## Roles
The application supports the following roles:
- **ROLE_USER**: Regular customers who can place orders
- **ROLE_ADMIN**: Full system access
- **ROLE_MANAGER**: Can manage menu items and view orders
- **ROLE_KITCHEN_STAFF**: Can view and update orders

## API Endpoints

### Authentication Endpoints (Public)
- `POST /api/auth/signup` - Register a new user
- `POST /api/auth/login` - Login and receive JWT token
- `GET /api/auth/me` - Get current user information (requires authentication)

### Menu Endpoints
- `GET /api/menu/**` - Public access (all users)
- `POST /api/menu/**` - Requires ADMIN or MANAGER role
- `PUT /api/menu/**` - Requires ADMIN or MANAGER role
- `DELETE /api/menu/**` - Requires ADMIN or MANAGER role

### Order Endpoints
- `/api/orders/**` - Requires USER, ADMIN, MANAGER, or KITCHEN_STAFF role

## Usage Examples

### 1. Sign Up
```bash
curl -X POST http://localhost:8080/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "username": "john_doe",
    "email": "john@example.com",
    "password": "password123",
    "roles": ["ROLE_USER"]
  }'
```

Response:
```json
{
  "message": "User registered successfully"
}
```

### 2. Login
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "john_doe",
    "password": "password123"
  }'
```

Response:
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "type": "Bearer",
  "username": "john_doe",
  "email": "john@example.com",
  "roles": ["ROLE_USER"]
}
```

### 3. Access Protected Endpoint
Use the JWT token in the Authorization header:
```bash
curl -X GET http://localhost:8080/api/auth/me \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

### 4. Create Admin User
```bash
curl -X POST http://localhost:8080/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "username": "admin",
    "email": "admin@example.com",
    "password": "admin123",
    "roles": ["ROLE_ADMIN"]
  }'
```

## Configuration

### Environment Variables
You can configure the following environment variables:

- `JWT_SECRET`: Secret key for JWT signing (default: auto-generated)
- `JWT_EXPIRATION`: Token expiration time in milliseconds (default: 86400000 = 24 hours)
- `MONGODB_URI`: MongoDB connection URI (default: mongodb://localhost:27017/restaurant_app)

### application.yml
```yaml
jwt:
  secret: ${JWT_SECRET:your-secret-key}
  expiration: ${JWT_EXPIRATION:86400000}
```

## Security Components

### 1. JwtUtil
Handles JWT token generation and validation.

### 2. JwtAuthenticationFilter
Intercepts requests and validates JWT tokens.

### 3. CustomUserDetailsService
Loads user details from MongoDB for authentication.

### 4. SecurityConfig
Main security configuration with:
- AuthenticationManager bean
- Password encoder (BCrypt)
- Security filter chain with RBAC rules
- Stateless session management

### 5. User Entity
MongoDB document implementing UserDetails interface with roles.

### 6. UserRepository
MongoDB repository for user operations.

## Testing the Security

1. **Start MongoDB**:
```bash
mongosh
```

2. **Build and run the application**:
```bash
cd backend
./mvnw clean install
./mvnw spring-boot:run
```

3. **Test the endpoints** using the curl commands above or tools like Postman.

## Security Best Practices Implemented
- Passwords are encrypted using BCrypt
- JWT tokens expire after 24 hours
- Stateless session management (no session storage)
- CORS configured for frontend integration
- Role-based access control for different endpoints
- Custom authentication entry point for unauthorized access
- Input validation on authentication requests
