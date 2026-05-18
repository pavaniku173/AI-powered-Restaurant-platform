# Restaurant Application - Quick Start 🚀

## Fastest Way to Start Everything

### Option 1: One-Click Startup (macOS)
```bash
cd /Users/pavanikurra/Desktop/Restaurant
./start-all.sh
```
This opens 3 terminal windows and starts:
1. MongoDB
2. Spring Boot Backend
3. Angular Frontend

Then open: http://localhost:4200

---

### Option 2: Manual Startup (Step by Step)

#### Terminal 1: Start MongoDB
```bash
cd /Users/pavanikurra/Desktop/Restaurant
./start-mongodb.sh
```

#### Terminal 2: Start Backend
```bash
cd /Users/pavanikurra/Desktop/Restaurant/backend
mvn spring-boot:run
```

#### Terminal 3: Start Frontend
```bash
cd /Users/pavanikurra/Desktop/Restaurant/frontend
npm start
```

Then open: http://localhost:4200

---

## First Time Setup

If this is your first time:

```bash
# Install frontend dependencies
cd /Users/pavanikurra/Desktop/Restaurant/frontend
npm install

# Build backend (verifies everything compiles)
cd /Users/pavanikurra/Desktop/Restaurant/backend
mvn clean install
```

---

## Using the Application

### 1. **Signup**
- Open http://localhost:4200
- Click "Sign up"
- Enter: username, email, password
- Click "Sign Up"

### 2. **Login**
- After signup, you'll be redirected to login
- Enter your credentials
- Click "Sign In"

### 3. **Browse & Order**
- Browse menu items
- Click "Customize" on any item
- Select toppings and add notes
- Add to cart
- Proceed to checkout
- Place order

### 4. **Logout**
- Click "Logout" button in top right

---

## Create Admin User

To test admin features:

```bash
curl -X POST http://localhost:8080/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "username": "admin",
    "email": "admin@test.com",
    "password": "admin123",
    "roles": ["ROLE_ADMIN"]
  }'
```

Then login as `admin` to see the "👑 Admin" badge.

---

## Stopping Services

**If using start-all.sh:**
- Close each terminal window, or
- Press `Ctrl+C` in each terminal

**If started manually:**
- Press `Ctrl+C` in each terminal

**To force stop MongoDB:**
```bash
pkill mongod
```

---

## Verify Services are Running

```bash
# Check MongoDB
lsof -i :27017

# Check Backend
curl http://localhost:8080/api/menu

# Check Frontend
curl http://localhost:4200

# Or open in browser:
open http://localhost:4200
```

---

## Ports Used

| Service | Port | URL |
|---------|------|-----|
| Frontend | 4200 | http://localhost:4200 |
| Backend | 8080 | http://localhost:8080 |
| MongoDB | 27017 | mongodb://localhost:27017 |

---

## Troubleshooting

### MongoDB won't start
```bash
# Check if already running
lsof -i :27017

# If running, kill it
pkill mongod

# Try again
./start-mongodb.sh
```

### Backend won't start
```bash
# Make sure MongoDB is running first
lsof -i :27017

# Rebuild
cd backend
mvn clean install
mvn spring-boot:run
```

### Frontend won't start
```bash
# Reinstall dependencies
cd frontend
rm -rf node_modules package-lock.json
npm install
npm start
```

### "Cannot connect to server"
- Make sure backend is running on port 8080
- Check: `curl http://localhost:8080/api/menu`

---

## Useful Scripts

| Script | Purpose |
|--------|---------|
| `./start-all.sh` | Start everything at once |
| `./start-mongodb.sh` | Start MongoDB only |
| `backend/test-security.sh` | Test authentication |

---

## View Database Contents

```bash
# Connect to MongoDB
mongosh mongodb://localhost:27017/restaurant_app

# View users
db.users.find().pretty()

# View menu items
db.menuItems.find().pretty()

# View orders
db.restaurantOrders.find().pretty()

# Exit
exit
```

---

## Documentation

- 📖 **Complete Guide**: `COMPLETE_AUTH_GUIDE.md`
- 🔐 **Backend Security**: `backend/SECURITY.md`
- 🎨 **Frontend Auth**: `frontend/AUTH_INTEGRATION.md`
- 🗄️ **MongoDB**: `MONGODB_GUIDE.md`

---

## Quick Commands Reference

```bash
# Start everything
./start-all.sh

# Start MongoDB only
./start-mongodb.sh

# Start backend only
cd backend && mvn spring-boot:run

# Start frontend only
cd frontend && npm start

# Test backend API
curl http://localhost:8080/api/menu

# Open app
open http://localhost:4200

# View logs
tail -f data/mongodb.log               # MongoDB logs
tail -f backend/spring-boot.log        # Backend logs

# Stop everything
pkill mongod                           # Stop MongoDB
# Press Ctrl+C in backend terminal     # Stop Backend
# Press Ctrl+C in frontend terminal    # Stop Frontend
```

---

## Summary

**To start:** `./start-all.sh`  
**To use:** Open http://localhost:4200  
**To stop:** Close terminals or `Ctrl+C`

That's it! Your full-stack restaurant application with authentication is ready to use! 🎉
