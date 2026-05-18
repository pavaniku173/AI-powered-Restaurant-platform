# Frontend Authentication Integration

## Overview
Angular 18 authentication system integrated with Spring Security JWT backend.

## Features Implemented

### 1. Authentication Components
- ✅ **LoginComponent** - User login with validation
- ✅ **SignupComponent** - User registration with password confirmation
- ✅ **AuthComponent** - Wrapper to switch between login/signup

### 2. Authentication Service
- ✅ JWT token management (localStorage)
- ✅ User state management with signals
- ✅ Role-based authorization helpers
- ✅ HTTP error handling
- ✅ Auto-login on page refresh

### 3. HTTP Interceptor
- ✅ Automatic JWT token attachment to requests
- ✅ Excludes auth endpoints from token injection
- ✅ Configured as functional interceptor (Angular 18)

### 4. UI/UX Features
- ✅ Responsive auth screens with gradient backgrounds
- ✅ Form validation with error messages
- ✅ Loading states
- ✅ Password confirmation
- ✅ Welcome message with username
- ✅ Role badges (Admin/Manager)
- ✅ Logout functionality

## File Structure

```
frontend/src/app/
├── auth/
│   ├── auth.models.ts          # TypeScript interfaces
│   ├── auth.service.ts         # Authentication service
│   ├── auth.interceptor.ts     # JWT HTTP interceptor
│   ├── auth.component.ts       # Auth wrapper component
│   ├── login.component.ts      # Login form
│   └── signup.component.ts     # Signup form
├── app.component.ts            # Updated with auth integration
├── app.component.html          # Updated template
└── app.component.css           # Updated with auth styles
```

## How It Works

### 1. Login Flow
```
User enters credentials
    ↓
LoginComponent validates form
    ↓
AuthService.login() sends POST to /api/auth/login
    ↓
Backend validates and returns JWT + user info
    ↓
Token and user stored in localStorage
    ↓
AuthService updates signals (isAuthenticated, currentUser)
    ↓
App redirects to main menu
```

### 2. Signup Flow
```
User enters details
    ↓
SignupComponent validates (including password match)
    ↓
AuthService.signup() sends POST to /api/auth/signup
    ↓
Backend creates user in MongoDB
    ↓
Success message shown
    ↓
Auto-redirect to login after 2 seconds
```

### 3. Protected Requests
```
User makes API request (e.g., create order)
    ↓
HTTP Interceptor intercepts request
    ↓
Adds "Authorization: Bearer <token>" header
    ↓
Request sent to backend
    ↓
Backend validates JWT and processes request
```

### 4. Logout Flow
```
User clicks logout
    ↓
AuthService.logout() removes token and user from localStorage
    ↓
Updates signals (isAuthenticated = false)
    ↓
Clears cart
    ↓
Shows login screen
```

## API Endpoints Used

| Endpoint | Method | Purpose | Auth Required |
|----------|--------|---------|---------------|
| `/api/auth/signup` | POST | Register new user | No |
| `/api/auth/login` | POST | Login and get JWT | No |
| `/api/auth/me` | GET | Get current user | Yes |

## Authentication Service API

### Properties
```typescript
isAuthenticated: Signal<boolean>  // Reactive auth state
currentUser: Signal<User | null>  // Current user info
currentUser$: Observable<User | null>  // Observable for subscriptions
```

### Methods
```typescript
signup(request: SignupRequest): Observable<any>
login(request: LoginRequest): Observable<AuthResponse>
logout(): void
getToken(): string | null
hasToken(): boolean
hasRole(role: string): boolean
isAdmin(): boolean
isManager(): boolean
canManageMenu(): boolean
getCurrentUser(): Observable<User>
```

## Usage Examples

### In Component TypeScript
```typescript
import { AuthService } from './auth/auth.service';

export class MyComponent {
  constructor(public authService: AuthService) {}

  // Check if authenticated
  ngOnInit() {
    if (this.authService.isAuthenticated()) {
      console.log('User is logged in');
    }
  }

  // Check roles
  canEdit() {
    return this.authService.canManageMenu();
  }

  // Logout
  handleLogout() {
    this.authService.logout();
  }
}
```

### In Template
```html
<!-- Show content only if authenticated -->
<div *ngIf="authService.isAuthenticated()">
  <p>Welcome, {{ authService.currentUser()?.username }}!</p>
</div>

<!-- Show for admins only -->
<button *ngIf="authService.isAdmin()">
  Admin Panel
</button>

<!-- Show for managers or admins -->
<button *ngIf="authService.canManageMenu()">
  Manage Menu
</button>
```

## Styling

### Login/Signup Screens
- Gradient purple background
- White card with shadow
- Smooth transitions
- Responsive design
- Form validation indicators

### Navigation Bar
- User welcome message
- Role badge (Admin/Manager)
- Logout button
- Cart badge with item count

## Security Features

### Client-Side
- ✅ JWT stored in localStorage
- ✅ Token automatically attached to requests
- ✅ Role-based UI rendering
- ✅ Form validation
- ✅ Error handling

### Backend Integration
- ✅ JWT validation on protected endpoints
- ✅ Role-based access control (RBAC)
- ✅ Password encryption (BCrypt)
- ✅ Token expiration (24 hours)

## Testing

### 1. Start Backend
```bash
cd backend
mvn spring-boot:run
```

### 2. Start Frontend
```bash
cd frontend
npm start
```

### 3. Test Flow
1. Open http://localhost:4200
2. You'll see the signup screen
3. Create an account
4. After signup, you'll be redirected to login
5. Login with your credentials
6. You'll see the main app with welcome message
7. Test cart and ordering features
8. Click logout to return to auth screen

## Environment Configuration

### Frontend
Default API URL: `http://localhost:8080/api/auth`

To change, update `auth.service.ts`:
```typescript
private readonly API_URL = 'YOUR_API_URL/api/auth';
```

### LocalStorage Keys
- `auth_token` - JWT token
- `auth_user` - User information (JSON)

## Error Handling

### Common Errors
| Error | Cause | Solution |
|-------|-------|----------|
| "Cannot connect to server" | Backend not running | Start Spring Boot app |
| "Invalid username or password" | Wrong credentials | Check username/password |
| "Username is already taken" | Duplicate username | Choose different username |
| "Email is already in use" | Duplicate email | Use different email |

## Future Enhancements

### Planned Features
- [ ] Remember me (persistent login)
- [ ] Password reset via email
- [ ] Email verification
- [ ] OAuth integration (Google, Facebook)
- [ ] Two-factor authentication
- [ ] Session timeout warning
- [ ] Password strength indicator
- [ ] Profile editing

### Security Improvements
- [ ] Refresh token mechanism
- [ ] Token rotation
- [ ] CSRF protection
- [ ] Rate limiting
- [ ] Session management

## Troubleshooting

### Token Not Attaching
- Check browser console for errors
- Verify interceptor is configured in main.ts
- Check token exists in localStorage

### Login Fails
- Verify backend is running on port 8080
- Check MongoDB is running
- Verify credentials match registered user
- Check network tab for API response

### User Not Persisting
- Check localStorage in browser DevTools
- Verify token is being stored
- Check for JavaScript errors

### Logout Not Working
- Clear localStorage manually
- Hard refresh the page (Cmd+Shift+R / Ctrl+Shift+F5)

## Development Notes

### Angular 18 Features Used
- Standalone components
- Functional HTTP interceptors
- Signals for reactive state
- Modern template syntax

### Best Practices
- ✅ Type-safe models
- ✅ Reactive state management
- ✅ Error handling
- ✅ Loading states
- ✅ Form validation
- ✅ Responsive design
- ✅ Clean component structure

## Support

For backend authentication details, see:
- `backend/SECURITY.md`
- `backend/QUICKSTART.md`
- `backend/AUTHENTICATION_FLOW.md`
