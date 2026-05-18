# Authentication Screens - Visual Guide

## 1. Login Screen

```
╔═══════════════════════════════════════════════════════════════╗
║                                                               ║
║              [Purple Gradient Background]                     ║
║                                                               ║
║     ┌─────────────────────────────────────────────┐          ║
║     │                                             │          ║
║     │         Welcome Back                        │          ║
║     │         Sign in to your account             │          ║
║     │                                             │          ║
║     │  Username                                   │          ║
║     │  ┌────────────────────────────────────┐    │          ║
║     │  │ Enter your username                │    │          ║
║     │  └────────────────────────────────────┘    │          ║
║     │                                             │          ║
║     │  Password                                   │          ║
║     │  ┌────────────────────────────────────┐    │          ║
║     │  │ ••••••••••••                       │    │          ║
║     │  └────────────────────────────────────┘    │          ║
║     │                                             │          ║
║     │  ┌────────────────────────────────────┐    │          ║
║     │  │         Sign In                    │    │          ║
║     │  └────────────────────────────────────┘    │          ║
║     │                                             │          ║
║     │  Don't have an account? Sign up             │          ║
║     │                                             │          ║
║     └─────────────────────────────────────────────┘          ║
║                                                               ║
╚═══════════════════════════════════════════════════════════════╝
```

**Features:**
- Clean white card on gradient background
- Username field (min 3 characters)
- Password field (min 6 characters)
- Real-time validation
- Error messages below fields
- "Sign In" button (disabled when invalid)
- Link to switch to signup

---

## 2. Signup Screen

```
╔═══════════════════════════════════════════════════════════════╗
║                                                               ║
║              [Purple Gradient Background]                     ║
║                                                               ║
║     ┌─────────────────────────────────────────────┐          ║
║     │                                             │          ║
║     │         Create Account                      │          ║
║     │         Sign up to get started              │          ║
║     │                                             │          ║
║     │  Username                                   │          ║
║     │  ┌────────────────────────────────────┐    │          ║
║     │  │ Choose a username                  │    │          ║
║     │  └────────────────────────────────────┘    │          ║
║     │                                             │          ║
║     │  Email                                      │          ║
║     │  ┌────────────────────────────────────┐    │          ║
║     │  │ your.email@example.com             │    │          ║
║     │  └────────────────────────────────────┘    │          ║
║     │                                             │          ║
║     │  Password                                   │          ║
║     │  ┌────────────────────────────────────┐    │          ║
║     │  │ Create a password                  │    │          ║
║     │  └────────────────────────────────────┘    │          ║
║     │                                             │          ║
║     │  Confirm Password                           │          ║
║     │  ┌────────────────────────────────────┐    │          ║
║     │  │ Confirm your password              │    │          ║
║     │  └────────────────────────────────────┘    │          ║
║     │                                             │          ║
║     │  ┌────────────────────────────────────┐    │          ║
║     │  │         Sign Up                    │    │          ║
║     │  └────────────────────────────────────┘    │          ║
║     │                                             │          ║
║     │  Already have an account? Sign in           │          ║
║     │                                             │          ║
║     └─────────────────────────────────────────────┘          ║
║                                                               ║
╚═══════════════════════════════════════════════════════════════╝
```

**Features:**
- Username field (3-20 characters)
- Email field (valid email format)
- Password field (6-40 characters)
- Confirm password (must match)
- Real-time validation
- Password match indicator
- Success message after signup
- Auto-redirect to login

---

## 3. Main App (After Login)

```
╔═══════════════════════════════════════════════════════════════╗
║  [Mexican Flag Colors Header - Green | Cream | Red]          ║
║                                                               ║
║  🌮 Catering Fiesta     [Welcome, john!] [👑 Admin]         ║
║                         [Menu] [Cart (3)] [Logout]           ║
║                                                               ║
╠═══════════════════════════════════════════════════════════════╣
║                                                               ║
║     Order for your next party or gathering                   ║
║     12 packages available                                     ║
║                                                               ║
╠═══════════════════════════════════════════════════════════════╣
║                                                               ║
║  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐    ║
║  │  [Image] │  │  [Image] │  │  [Image] │  │  [Image] │    ║
║  │ Taco Pkg │  │ Burrito  │  │  Nacho   │  │  Salad   │    ║
║  │  $45.00  │  │  $52.00  │  │  $38.00  │  │  $35.00  │    ║
║  │[Customize]│  │[Customize]│  │[Customize]│  │[Customize]│  ║
║  └──────────┘  └──────────┘  └──────────┘  └──────────┘    ║
║                                                               ║
╚═══════════════════════════════════════════════════════════════╝
```

**Features:**
- User welcome message
- Role badge (Admin/Manager)
- Active tab highlighting
- Cart badge with count
- Logout button
- Full menu access
- Cart and checkout flows

---

## 4. Error States

### Login Error
```
┌─────────────────────────────────────┐
│  Password                           │
│  ┌───────────────────────────────┐  │
│  │ ••••••••••                    │  │
│  └───────────────────────────────┘  │
│  ⚠️ Invalid username or password    │
│                                     │
│  ┌───────────────────────────────┐  │
│  │      Sign In                  │  │
│  └───────────────────────────────┘  │
└─────────────────────────────────────┘
```

### Validation Error
```
┌─────────────────────────────────────┐
│  Username                           │
│  ┌───────────────────────────────┐  │
│  │ ab                            │  │ [Red border]
│  └───────────────────────────────┘  │
│  ⚠️ Username must be at least 3     │
│     characters                      │
└─────────────────────────────────────┘
```

### Password Mismatch
```
┌─────────────────────────────────────┐
│  Confirm Password                   │
│  ┌───────────────────────────────┐  │
│  │ different                     │  │ [Red border]
│  └───────────────────────────────┘  │
│  ⚠️ Passwords do not match          │
└─────────────────────────────────────┘
```

### Success Message
```
┌─────────────────────────────────────┐
│  ┌───────────────────────────────┐  │
│  │ ✓ Account created successfully!│  │ [Green background]
│  │   You can now sign in.         │  │
│  └───────────────────────────────┘  │
│                                     │
│  ┌───────────────────────────────┐  │
│  │      Sign Up                  │  │
│  └───────────────────────────────┘  │
└─────────────────────────────────────┘
```

---

## 5. Loading States

### Login Loading
```
┌─────────────────────────────────────┐
│  ┌───────────────────────────────┐  │
│  │   Signing in...               │  │ [Disabled]
│  └───────────────────────────────┘  │
└─────────────────────────────────────┘
```

### Signup Loading
```
┌─────────────────────────────────────┐
│  ┌───────────────────────────────┐  │
│  │   Creating account...         │  │ [Disabled]
│  └───────────────────────────────┘  │
└─────────────────────────────────────┘
```

---

## Color Scheme

### Auth Screens
- **Background**: Linear gradient (Purple #667eea → #764ba2)
- **Card**: White #ffffff
- **Text**: Dark gray #333333
- **Borders**: Light gray #e1e8ed
- **Focus**: Purple #667eea
- **Error**: Red #ef4444
- **Success**: Green #d1fae5

### Main App
- **Header**: Mexican flag colors (Green #0d5f43, Cream #fff8eb, Red #b62e24)
- **Background**: Cream #fff8eb
- **Text**: Dark brown #21170f
- **Buttons**: Various themed colors

---

## Responsive Behavior

### Desktop (> 768px)
- Auth card: 420px wide
- Centered on screen
- Full padding

### Mobile (< 768px)
- Auth card: 100% width with 20px margins
- Smaller padding
- Touch-friendly buttons
- Stacked layout

---

## Animations & Transitions

### Button Hover
```
Normal:    [Sign In]
Hover:     [Sign In]  ← Lifts 2px, shadow appears
```

### Input Focus
```
Normal:    ────────────  (gray border)
Focus:     ════════════  (purple border + glow)
```

### Success Message
```
Appears:   Fade in from top
Display:   2 seconds
Redirects: Smooth transition
```

---

## Accessibility

- ✅ Tab navigation
- ✅ Form labels
- ✅ Error announcements
- ✅ Focus indicators
- ✅ ARIA labels
- ✅ Keyboard shortcuts

---

## Browser DevTools - localStorage

After successful login:
```javascript
localStorage.getItem('auth_token')
// "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."

localStorage.getItem('auth_user')
// {"username":"john","email":"john@test.com","roles":["ROLE_USER"]}
```

---

## Network Requests

### Signup Request
```http
POST http://localhost:8080/api/auth/signup
Content-Type: application/json

{
  "username": "john",
  "email": "john@test.com",
  "password": "password123",
  "roles": ["ROLE_USER"]
}
```

### Login Request
```http
POST http://localhost:8080/api/auth/login
Content-Type: application/json

{
  "username": "john",
  "password": "password123"
}
```

### Protected Request
```http
GET http://localhost:8080/api/orders
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

---

## User Experience Flow

```
┌──────────────┐
│ App Loads    │
└──────┬───────┘
       │
       ↓
   Has Token?
       │
    No ↓              Yes ↓
┌──────────────┐    ┌──────────────┐
│ Show Login   │    │ Show Main    │
│ Screen       │    │ App          │
└──────┬───────┘    └──────┬───────┘
       │                   │
       ↓                   ↓
  User Clicks         User Clicks
  "Sign up"            "Logout"
       │                   │
       ↓                   ↓
┌──────────────┐    ┌──────────────┐
│ Show Signup  │    │ Clear Token  │
│ Screen       │    │ Show Login   │
└──────┬───────┘    └──────────────┘
       │
       ↓
  Submit Form
       │
       ↓
   Success?
       │
    Yes ↓              No ↓
┌──────────────┐    ┌──────────────┐
│ Success Msg  │    │ Show Error   │
│ Auto-redirect│    │ Stay on Form │
└──────┬───────┘    └──────────────┘
       │
       ↓
┌──────────────┐
│ Show Login   │
│ Screen       │
└──────────────┘
```

---

This visual guide helps understand the complete authentication user experience in the Restaurant application.
