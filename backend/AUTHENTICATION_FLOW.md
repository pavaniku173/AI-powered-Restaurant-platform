# Authentication Flow Diagram

## Complete JWT Authentication Flow

```
┌─────────────────────────────────────────────────────────────────────────┐
│                         REGISTRATION FLOW                                │
└─────────────────────────────────────────────────────────────────────────┘

Client                AuthController           UserRepository        MongoDB
  │                          │                        │                 │
  │  POST /api/auth/signup   │                        │                 │
  ├─────────────────────────>│                        │                 │
  │  {username, email,       │                        │                 │
  │   password, roles}       │                        │                 │
  │                          │                        │                 │
  │                          │  Check if user exists  │                 │
  │                          ├───────────────────────>│                 │
  │                          │                        │   Query         │
  │                          │                        ├────────────────>│
  │                          │                        │<────────────────┤
  │                          │<───────────────────────┤  Result         │
  │                          │                        │                 │
  │                          │  BCrypt.encode(pass)   │                 │
  │                          │                        │                 │
  │                          │  Save new user         │                 │
  │                          ├───────────────────────>│                 │
  │                          │                        │   Insert        │
  │                          │                        ├────────────────>│
  │                          │                        │<────────────────┤
  │                          │<───────────────────────┤  Success        │
  │                          │                        │                 │
  │  201 Created             │                        │                 │
  │<─────────────────────────┤                        │                 │
  │  {message: "success"}    │                        │                 │


┌─────────────────────────────────────────────────────────────────────────┐
│                           LOGIN FLOW                                     │
└─────────────────────────────────────────────────────────────────────────┘

Client          AuthController    AuthManager    UserDetailsService  JwtUtil
  │                    │                │                │              │
  │  POST /login       │                │                │              │
  ├───────────────────>│                │                │              │
  │  {username, pass}  │                │                │              │
  │                    │  authenticate()│                │              │
  │                    ├───────────────>│                │              │
  │                    │                │  loadUser()    │              │
  │                    │                ├───────────────>│              │
  │                    │                │                │  MongoDB     │
  │                    │                │<───────────────┤  Query       │
  │                    │                │  User          │              │
  │                    │                │                │              │
  │                    │  Compare pass  │                │              │
  │                    │  with BCrypt   │                │              │
  │                    │<───────────────┤                │              │
  │                    │  Auth OK       │                │              │
  │                    │                │                │              │
  │                    │  generateToken(user)            │              │
  │                    ├────────────────────────────────────────────────>│
  │                    │                │                │  Create JWT  │
  │                    │<────────────────────────────────────────────────┤
  │                    │                │                │  JWT Token   │
  │  200 OK            │                │                │              │
  │<───────────────────┤                │                │              │
  │  {token, user}     │                │                │              │


┌─────────────────────────────────────────────────────────────────────────┐
│                    PROTECTED RESOURCE ACCESS                             │
└─────────────────────────────────────────────────────────────────────────┘

Client          JwtFilter       JwtUtil    UserDetailsService    Controller
  │                  │             │               │                  │
  │  GET /api/...    │             │               │                  │
  │  Bearer <token>  │             │               │                  │
  ├─────────────────>│             │               │                  │
  │                  │  Extract    │               │                  │
  │                  │  token      │               │                  │
  │                  │             │               │                  │
  │                  │  Validate   │               │                  │
  │                  ├────────────>│               │                  │
  │                  │             │  Parse JWT    │                  │
  │                  │             │  Check sign   │                  │
  │                  │             │  Check exp    │                  │
  │                  │<────────────┤               │                  │
  │                  │  Valid      │               │                  │
  │                  │             │               │                  │
  │                  │  Load user details          │                  │
  │                  ├────────────────────────────>│                  │
  │                  │<────────────────────────────┤                  │
  │                  │  User + Roles               │                  │
  │                  │                             │                  │
  │                  │  Set SecurityContext        │                  │
  │                  │  with Authentication        │                  │
  │                  │                             │                  │
  │                  │             │               │  Check RBAC      │
  │                  ├────────────────────────────────────────────────>│
  │                  │             │               │  @PreAuthorize   │
  │                  │             │               │  Role matches?   │
  │                  │<────────────────────────────────────────────────┤
  │  200 OK          │             │               │  Response        │
  │<─────────────────┤             │               │                  │
  │  {data}          │             │               │                  │


┌─────────────────────────────────────────────────────────────────────────┐
│                      UNAUTHORIZED ACCESS                                 │
└─────────────────────────────────────────────────────────────────────────┘

Client          JwtFilter       JwtUtil    EntryPoint
  │                  │             │             │
  │  GET /api/...    │             │             │
  │  Invalid/No token│             │             │
  ├─────────────────>│             │             │
  │                  │  Validate   │             │
  │                  ├────────────>│             │
  │                  │             │  Invalid!   │
  │                  │<────────────┤             │
  │                  │             │             │
  │                  │  No Auth set│             │
  │                  │             │             │
  │                  │  Trigger Entry Point      │
  │                  ├──────────────────────────>│
  │                  │             │  Build error│
  │                  │<──────────────────────────┤
  │  401 Unauthorized│             │             │
  │<─────────────────┤             │             │
  │  {error, msg}    │             │             │
```

## Component Responsibilities

### 1. SecurityConfig
- Configures security filter chain
- Defines which endpoints require authentication
- Sets up RBAC rules
- Configures AuthenticationManager
- Registers password encoder (BCrypt)

### 2. JwtAuthenticationFilter
- Intercepts ALL incoming requests
- Extracts JWT from Authorization header
- Validates token using JwtUtil
- Sets SecurityContext with authentication
- Passes request to next filter if valid

### 3. JwtUtil
- Generates JWT tokens with user details and roles
- Signs tokens with secret key (HMAC SHA-256)
- Parses and validates incoming tokens
- Extracts claims (username, roles, expiration)
- Checks token expiration

### 4. CustomUserDetailsService
- Loads user from MongoDB by username
- Called by AuthenticationManager during login
- Returns UserDetails object with authorities

### 5. AuthenticationManager
- Validates username/password during login
- Uses UserDetailsService to load user
- Compares passwords using BCrypt
- Returns Authentication object if valid

### 6. User (Entity)
- Implements UserDetails interface
- Stored in MongoDB
- Contains username, password (encrypted), email, roles
- Provides authorities (roles) for RBAC

### 7. AuthController
- Handles /signup, /login, /me endpoints
- Creates new users with encrypted passwords
- Calls AuthenticationManager for login
- Generates JWT token on successful login
- Returns current user information

### 8. JwtAuthenticationEntryPoint
- Handles authentication failures
- Returns 401 Unauthorized with JSON error
- Triggered when authentication is required but missing/invalid

## Security Features

### Token Structure
```json
{
  "header": {
    "alg": "HS256",
    "typ": "JWT"
  },
  "payload": {
    "sub": "username",
    "roles": ["ROLE_USER"],
    "iat": 1234567890,
    "exp": 1234654290
  },
  "signature": "HMACSHA256(...)"
}
```

### Password Storage
- Never stored in plain text
- Encrypted with BCrypt (strength 10)
- Salt automatically generated per password
- One-way hash (cannot be decrypted)

### Token Security
- Signed with secret key
- Expiration time enforced
- Stateless (no server storage)
- Validated on every request
- Cannot be forged without secret key

## Role-Based Access Control

```java
// In SecurityConfig.java
.requestMatchers("/api/auth/**").permitAll()                    // Public
.requestMatchers(HttpMethod.GET, "/api/menu/**").permitAll()   // Public read
.requestMatchers(HttpMethod.POST, "/api/menu/**")
    .hasAnyRole("ADMIN", "MANAGER")                             // Write restricted
.requestMatchers("/api/orders/**")
    .hasAnyRole("USER", "ADMIN", "MANAGER", "KITCHEN_STAFF")   // Auth required
.anyRequest().authenticated()                                   // Default: auth
```

## Session Management

```
Traditional Session (Stateful):
Browser → Server stores session in memory/Redis
          Session ID in cookie
          Server looks up session on each request

JWT (Stateless):
Browser → Stores JWT in localStorage/sessionStorage
          Sends JWT in Authorization header
          Server validates JWT signature (no lookup)
          Scalable - no server-side storage needed
```

## Testing the Flow

### 1. Register
```bash
curl -X POST http://localhost:8080/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"username":"test","email":"test@test.com","password":"pass123","roles":["ROLE_USER"]}'
```

### 2. Login
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"test","password":"pass123"}'
```

### 3. Use Token
```bash
curl -X GET http://localhost:8080/api/auth/me \
  -H "Authorization: Bearer eyJhbGci..."
```

### 4. Test RBAC
```bash
# This should FAIL (403 Forbidden) for ROLE_USER
curl -X POST http://localhost:8080/api/menu \
  -H "Authorization: Bearer <user-token>" \
  -H "Content-Type: application/json" \
  -d '{"name":"Pizza","price":12.99}'

# This should SUCCEED for ROLE_ADMIN
curl -X POST http://localhost:8080/api/menu \
  -H "Authorization: Bearer <admin-token>" \
  -H "Content-Type: application/json" \
  -d '{"name":"Pizza","price":12.99}'
```
