# Quick Start Guide - Spring Security with JWT

## Prerequisites
- Java 17 or higher
- Maven
- MongoDB (running on localhost:27017)

## Start the Application

1. **Start MongoDB** (if not already running):
```bash
mongod
```

2. **Compile and run the Spring Boot application**:
```bash
cd backend
mvn clean install
mvn spring-boot:run
```

The application will start on `http://localhost:8080`

## Test the Security Features

### Option 1: Use the provided test script
```bash
cd backend
./test-security.sh
```

### Option 2: Manual testing with curl

**1. Register a new user:**
```bash
curl -X POST http://localhost:8080/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "email": "test@example.com",
    "password": "password123",
    "roles": ["ROLE_USER"]
  }'
```

**2. Login and get JWT token:**
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "password": "password123"
  }'
```

Save the token from the response.

**3. Access protected endpoint:**
```bash
curl -X GET http://localhost:8080/api/auth/me \
  -H "Authorization: Bearer YOUR_JWT_TOKEN_HERE"
```

**4. Test RBAC - Try to create a menu item (will fail for ROLE_USER):**
```bash
curl -X POST http://localhost:8080/api/menu \
  -H "Authorization: Bearer YOUR_JWT_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "New Item",
    "description": "Test item",
    "price": 12.99,
    "category": "Test",
    "available": true
  }'
```

**5. Create an admin user and try again:**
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

Login as admin, get the token, and retry step 4 with the admin token.

## Role-Based Access Control Summary

| Endpoint | Public | ROLE_USER | ROLE_ADMIN | ROLE_MANAGER | ROLE_KITCHEN_STAFF |
|----------|--------|-----------|------------|--------------|-------------------|
| POST /api/auth/signup | ✓ | ✓ | ✓ | ✓ | ✓ |
| POST /api/auth/login | ✓ | ✓ | ✓ | ✓ | ✓ |
| GET /api/auth/me | ✗ | ✓ | ✓ | ✓ | ✓ |
| GET /api/menu/** | ✓ | ✓ | ✓ | ✓ | ✓ |
| POST /api/menu/** | ✗ | ✗ | ✓ | ✓ | ✗ |
| PUT /api/menu/** | ✗ | ✗ | ✓ | ✓ | ✗ |
| DELETE /api/menu/** | ✗ | ✗ | ✓ | ✓ | ✗ |
| /api/orders/** | ✗ | ✓ | ✓ | ✓ | ✓ |

## Architecture Overview

### Security Components

1. **SecurityConfig** - Main security configuration
   - Configures HTTP security with JWT filter
   - Sets up AuthenticationManager
   - Defines RBAC rules for endpoints
   - Configures password encoder (BCrypt)

2. **JwtUtil** - JWT token management
   - Generates JWT tokens
   - Validates JWT tokens
   - Extracts claims from tokens

3. **JwtAuthenticationFilter** - Request interceptor
   - Intercepts every HTTP request
   - Validates JWT token in Authorization header
   - Sets authentication in SecurityContext

4. **CustomUserDetailsService** - User loading
   - Loads user from MongoDB by username
   - Used by AuthenticationManager

5. **User** - User entity
   - Implements UserDetails interface
   - Stored in MongoDB
   - Contains roles for RBAC

6. **AuthController** - Authentication endpoints
   - /api/auth/signup - Register new users
   - /api/auth/login - Authenticate and get JWT
   - /api/auth/me - Get current user info

## Configuration

Edit `src/main/resources/application.yml`:

```yaml
jwt:
  secret: your-secret-key-here
  expiration: 86400000  # 24 hours in milliseconds

spring:
  data:
    mongodb:
      uri: mongodb://localhost:27017/restaurant_app
```

Or use environment variables:
```bash
export JWT_SECRET=your-secret-key
export JWT_EXPIRATION=86400000
export MONGODB_URI=mongodb://localhost:27017/restaurant_app
```

## Next Steps

1. Start the frontend application to test the complete flow
2. Integrate JWT authentication in the Angular frontend
3. Add refresh token functionality
4. Implement password reset feature
5. Add email verification for new users

For more details, see `SECURITY.md`.
