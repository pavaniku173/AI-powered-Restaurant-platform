#!/bin/bash

echo "================================"
echo "Testing Spring Security with JWT"
echo "================================"
echo ""

BASE_URL="http://localhost:8080/api"

echo "1. Testing signup endpoint..."
echo "Creating a regular user:"
SIGNUP_RESPONSE=$(curl -s -X POST "$BASE_URL/auth/signup" \
  -H "Content-Type: application/json" \
  -d '{
    "username": "john_doe",
    "email": "john@example.com",
    "password": "password123",
    "roles": ["ROLE_USER"]
  }')
echo "$SIGNUP_RESPONSE"
echo ""

echo "Creating an admin user:"
SIGNUP_ADMIN_RESPONSE=$(curl -s -X POST "$BASE_URL/auth/signup" \
  -H "Content-Type: application/json" \
  -d '{
    "username": "admin",
    "email": "admin@example.com",
    "password": "admin123",
    "roles": ["ROLE_ADMIN"]
  }')
echo "$SIGNUP_ADMIN_RESPONSE"
echo ""

echo "Creating a manager user:"
SIGNUP_MANAGER_RESPONSE=$(curl -s -X POST "$BASE_URL/auth/signup" \
  -H "Content-Type: application/json" \
  -d '{
    "username": "manager",
    "email": "manager@example.com",
    "password": "manager123",
    "roles": ["ROLE_MANAGER"]
  }')
echo "$SIGNUP_MANAGER_RESPONSE"
echo ""

echo "================================"
echo "2. Testing login endpoint..."
echo "Logging in as regular user:"
LOGIN_RESPONSE=$(curl -s -X POST "$BASE_URL/auth/login" \
  -H "Content-Type: application/json" \
  -d '{
    "username": "john_doe",
    "password": "password123"
  }')
echo "$LOGIN_RESPONSE"
echo ""

USER_TOKEN=$(echo $LOGIN_RESPONSE | grep -o '"token":"[^"]*' | grep -o '[^"]*$')
echo "User JWT Token: $USER_TOKEN"
echo ""

echo "Logging in as admin:"
ADMIN_LOGIN_RESPONSE=$(curl -s -X POST "$BASE_URL/auth/login" \
  -H "Content-Type: application/json" \
  -d '{
    "username": "admin",
    "password": "admin123"
  }')
echo "$ADMIN_LOGIN_RESPONSE"
echo ""

ADMIN_TOKEN=$(echo $ADMIN_LOGIN_RESPONSE | grep -o '"token":"[^"]*' | grep -o '[^"]*$')
echo "Admin JWT Token: $ADMIN_TOKEN"
echo ""

echo "================================"
echo "3. Testing /me endpoint (get current user info)..."
if [ ! -z "$USER_TOKEN" ]; then
  ME_RESPONSE=$(curl -s -X GET "$BASE_URL/auth/me" \
    -H "Authorization: Bearer $USER_TOKEN")
  echo "$ME_RESPONSE"
else
  echo "No token available, skipping..."
fi
echo ""

echo "================================"
echo "4. Testing RBAC - Menu endpoints..."
echo "Trying to GET menu items (should work for all):"
MENU_GET=$(curl -s -X GET "$BASE_URL/menu")
echo "Status: $?"
echo ""

echo "Trying to POST menu item without authentication (should fail):"
MENU_POST_NO_AUTH=$(curl -s -w "\nHTTP Status: %{http_code}" -X POST "$BASE_URL/menu" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Item",
    "description": "Test Description",
    "price": 10.99,
    "category": "Test",
    "available": true
  }')
echo "$MENU_POST_NO_AUTH"
echo ""

echo "Trying to POST menu item as regular user (should fail - requires ADMIN or MANAGER):"
if [ ! -z "$USER_TOKEN" ]; then
  MENU_POST_USER=$(curl -s -w "\nHTTP Status: %{http_code}" -X POST "$BASE_URL/menu" \
    -H "Authorization: Bearer $USER_TOKEN" \
    -H "Content-Type: application/json" \
    -d '{
      "name": "Test Item",
      "description": "Test Description",
      "price": 10.99,
      "category": "Test",
      "available": true
    }')
  echo "$MENU_POST_USER"
else
  echo "No user token available, skipping..."
fi
echo ""

echo "Trying to POST menu item as admin (should succeed):"
if [ ! -z "$ADMIN_TOKEN" ]; then
  MENU_POST_ADMIN=$(curl -s -w "\nHTTP Status: %{http_code}" -X POST "$BASE_URL/menu" \
    -H "Authorization: Bearer $ADMIN_TOKEN" \
    -H "Content-Type: application/json" \
    -d '{
      "name": "Admin Special",
      "description": "Created by admin",
      "price": 15.99,
      "category": "Special",
      "available": true
    }')
  echo "$MENU_POST_ADMIN"
else
  echo "No admin token available, skipping..."
fi
echo ""

echo "================================"
echo "Test completed!"
echo "================================"
