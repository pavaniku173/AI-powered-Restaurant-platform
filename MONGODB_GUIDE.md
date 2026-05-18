# MongoDB Setup Guide for Restaurant Project

## Overview

Your project uses MongoDB to store:
- User accounts (usernames, emails, encrypted passwords, roles)
- Menu items (dishes, prices, descriptions)
- Orders (customer orders, order history)

The database files are stored in: `/Users/pavanikurra/Desktop/Restaurant/data/mongo`

---

## Starting MongoDB

### Method 1: Using the Startup Script (Easiest) ⭐

```bash
cd /Users/pavanikurra/Desktop/Restaurant
./start-mongodb.sh
```

This will:
- Start MongoDB on port `27017`
- Use the `data/mongo` folder for storage
- Create a log file at `data/mongodb.log`
- Keep MongoDB running in the foreground

**To stop:** Press `Ctrl+C`

---

### Method 2: Manual Command

```bash
mongod --dbpath /Users/pavanikurra/Desktop/Restaurant/data/mongo \
       --port 27017 \
       --bind_ip 127.0.0.1
```

---

### Method 3: Background Process

Run MongoDB in the background (detached):

```bash
mongod --dbpath /Users/pavanikurra/Desktop/Restaurant/data/mongo \
       --logpath /Users/pavanikurra/Desktop/Restaurant/data/mongodb.log \
       --port 27017 \
       --bind_ip 127.0.0.1 \
       --fork
```

**To stop:**
```bash
# Find the process
ps aux | grep mongod

# Kill it (replace PID with actual process ID)
kill <PID>

# Or use:
pkill mongod
```

---

### Method 4: Using MongoDB as a System Service (macOS)

If you installed MongoDB via Homebrew:

```bash
# Start MongoDB service
brew services start mongodb-community

# Stop MongoDB service
brew services stop mongodb-community

# Restart MongoDB service
brew services restart mongodb-community

# Check status
brew services list | grep mongodb
```

**Note:** This uses the default MongoDB data directory (`/usr/local/var/mongodb`), not your project's `data` folder. To use your project folder, use Methods 1-3.

---

## Verifying MongoDB is Running

### Check if MongoDB is Running

```bash
# Method 1: Check process
ps aux | grep mongod

# Method 2: Check port
lsof -i :27017

# Method 3: Try connecting
mongosh
# If it connects, MongoDB is running
# Type 'exit' to quit
```

### Test Connection from Your App

```bash
# In another terminal, start the backend
cd backend
mvn spring-boot:run

# If you see this, MongoDB is connected:
# "Connected to MongoDB"
# or no connection errors
```

---

## Connecting to MongoDB

### Using mongosh (MongoDB Shell)

```bash
# Connect to the database
mongosh mongodb://localhost:27017/restaurant_app

# Once connected, you can run commands:
show dbs                    # List all databases
use restaurant_app          # Switch to your database
show collections            # List collections (tables)
db.users.find()            # View all users
db.menuItems.find()        # View all menu items
db.restaurantOrders.find() # View all orders
```

### Using MongoDB Compass (GUI)

1. Download MongoDB Compass: https://www.mongodb.com/products/compass
2. Connection string: `mongodb://localhost:27017/restaurant_app`
3. Click "Connect"
4. Browse your collections visually

---

## Common MongoDB Commands

### View Data

```javascript
// Connect first
mongosh mongodb://localhost:27017/restaurant_app

// View all users
db.users.find().pretty()

// Count users
db.users.countDocuments()

// Find specific user
db.users.findOne({ username: "john" })

// View menu items
db.menuItems.find().pretty()

// View orders
db.restaurantOrders.find().pretty()
```

### Manage Data

```javascript
// Delete a user
db.users.deleteOne({ username: "testuser" })

// Delete all users (careful!)
db.users.deleteMany({})

// Update a user
db.users.updateOne(
  { username: "john" },
  { $set: { email: "newemail@example.com" } }
)

// Drop entire collection
db.users.drop()

// Drop entire database (careful!)
db.dropDatabase()
```

---

## Complete Startup Workflow

### Terminal 1: Start MongoDB
```bash
cd /Users/pavanikurra/Desktop/Restaurant
./start-mongodb.sh
```

### Terminal 2: Start Backend
```bash
cd /Users/pavanikurra/Desktop/Restaurant/backend
mvn spring-boot:run
```

### Terminal 3: Start Frontend
```bash
cd /Users/pavanikurra/Desktop/Restaurant/frontend
npm start
```

### Terminal 4: Monitor Database (Optional)
```bash
mongosh mongodb://localhost:27017/restaurant_app
```

---

## Troubleshooting

### Issue: "Address already in use" (Port 27017)

**Cause:** MongoDB is already running

**Solution 1:** Find and kill the existing process
```bash
lsof -i :27017
kill <PID>
```

**Solution 2:** Use a different port
```bash
mongod --dbpath /Users/pavanikurra/Desktop/Restaurant/data/mongo --port 27018
```
Then update `application.yml`:
```yaml
spring:
  data:
    mongodb:
      uri: mongodb://localhost:27018/restaurant_app
```

---

### Issue: "Data directory not found"

**Cause:** The data folder doesn't exist

**Solution:**
```bash
mkdir -p /Users/pavanikurra/Desktop/Restaurant/data/mongo
./start-mongodb.sh
```

---

### Issue: "Permission denied"

**Cause:** MongoDB can't write to the data folder

**Solution:**
```bash
chmod -R 755 /Users/pavanikurra/Desktop/Restaurant/data/mongo
```

---

### Issue: "mongod: command not found"

**Cause:** MongoDB is not installed

**Solution (macOS):**
```bash
# Install via Homebrew
brew tap mongodb/brew
brew install mongodb-community

# Verify installation
mongod --version
```

---

### Issue: Backend can't connect to MongoDB

**Check:**
1. Is MongoDB running? `lsof -i :27017`
2. Check connection string in `application.yml`
3. Check MongoDB logs: `tail -f data/mongodb.log`

**Solution:**
```bash
# Restart MongoDB
pkill mongod
./start-mongodb.sh

# Restart backend
cd backend
mvn spring-boot:run
```

---

## Database Backup & Restore

### Backup Your Database

```bash
# Backup to a folder
mongodump --uri="mongodb://localhost:27017/restaurant_app" --out=backup/

# This creates:
# backup/restaurant_app/users.bson
# backup/restaurant_app/menuItems.bson
# backup/restaurant_app/restaurantOrders.bson
```

### Restore Your Database

```bash
# Restore from backup
mongorestore --uri="mongodb://localhost:27017/restaurant_app" backup/restaurant_app/

# Or restore specific collection
mongorestore --uri="mongodb://localhost:27017/restaurant_app" \
  --collection=users \
  backup/restaurant_app/users.bson
```

---

## Data Location

```
Restaurant/
├── data/
│   ├── mongo/                    # MongoDB data files
│   │   ├── collection-*.wt       # Collections (users, menuItems, orders)
│   │   ├── index-*.wt           # Indexes
│   │   ├── WiredTiger*          # Storage engine files
│   │   ├── journal/             # Transaction logs
│   │   └── diagnostic.data/     # Performance metrics
│   └── mongodb.log              # MongoDB log file (created on startup)
├── start-mongodb.sh             # Startup script
└── backend/
    └── src/main/resources/
        └── application.yml       # MongoDB connection config
```

---

## Useful Queries for Your App

### Check User Authentication

```javascript
// Connect to database
mongosh mongodb://localhost:27017/restaurant_app

// Find user by username
db.users.findOne({ username: "john" })

// Check user's roles
db.users.findOne(
  { username: "john" },
  { username: 1, email: 1, roles: 1 }
)

// Count users by role
db.users.aggregate([
  { $unwind: "$roles" },
  { $group: { _id: "$roles", count: { $sum: 1 } } }
])
```

### Check Menu Items

```javascript
// All available menu items
db.menuItems.find({ available: true })

// Items by category
db.menuItems.find({ category: "Tacos" })

// Items in price range
db.menuItems.find({ price: { $gte: 20, $lte: 50 } })
```

### Check Orders

```javascript
// Recent orders
db.restaurantOrders.find().sort({ createdAt: -1 }).limit(10)

// Orders by status
db.restaurantOrders.find({ status: "NEW" })

// Orders by customer
db.restaurantOrders.find({ customerName: "John Doe" })

// Total revenue
db.restaurantOrders.aggregate([
  { $group: { _id: null, total: { $sum: "$total" } } }
])
```

---

## Quick Reference

| Action | Command |
|--------|---------|
| Start MongoDB | `./start-mongodb.sh` |
| Stop MongoDB | `Ctrl+C` or `pkill mongod` |
| Connect to DB | `mongosh mongodb://localhost:27017/restaurant_app` |
| View users | `db.users.find()` |
| View menu | `db.menuItems.find()` |
| View orders | `db.restaurantOrders.find()` |
| Backup | `mongodump --uri="mongodb://localhost:27017/restaurant_app" --out=backup/` |
| Restore | `mongorestore --uri="mongodb://localhost:27017/restaurant_app" backup/restaurant_app/` |

---

## Production Considerations

For production deployment, consider:

1. **MongoDB Atlas** (Cloud-hosted MongoDB)
   - Free tier available
   - Automatic backups
   - No local installation needed
   - Update `application.yml` with Atlas connection string

2. **Environment Variables**
   ```yaml
   spring:
     data:
       mongodb:
         uri: ${MONGODB_URI:mongodb://localhost:27017/restaurant_app}
   ```

3. **Security**
   - Enable authentication
   - Use strong passwords
   - Restrict network access
   - Enable SSL/TLS

---

## Summary

Your MongoDB setup:
- ✅ Data stored in project folder (`data/mongo`)
- ✅ Startup script created (`start-mongodb.sh`)
- ✅ Port: `27017`
- ✅ Database: `restaurant_app`
- ✅ Collections: `users`, `menuItems`, `restaurantOrders`

**Ready to use!** Just run `./start-mongodb.sh` and your database will be up and running. 🚀
