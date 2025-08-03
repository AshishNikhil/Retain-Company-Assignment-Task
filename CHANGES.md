Task - 1

## Major Issues Identified

### 1. Monolithic Python Codebase
- All routes, logic, and DB operations were tightly coupled in a few large files.
- Lacked a modular architecture and reusability.

### 2. Security Flaws
- Passwords were stored in plaintext.
- No input validation or sanitization.
- Sensitive configurations were hardcoded.

### 3. Poor Error Handling
- Inconsistent or missing status codes.
- Raw exceptions were exposed in API responses.

### 4. No Tests or Documentation
- No tests to verify critical functionality like user creation or login.
- No inline comments or API usage guidance.

---

## Changes Made

### 1. Tech Stack Migration
- Rewrote the backend using Node.js and Express for cleaner structure and better developer tooling.
- Maintained all original endpoints and their behavior.

### 2. Clean Project Structure

- Separated concerns into modular files for better scalability.

### 3. Security Improvements
- Hashed passwords using bcrypt.
- Validated inputs using express-validator.
- Removed all hardcoded secrets; values are now loaded from process.env.

### 4. Error Handling & Status Codes
- Centralized error handling middleware.
- Uniform and meaningful HTTP status codes across all routes.
- Clear API response structure for success and error cases.

### 5. Basic Testing
- Added simple test cases using Jest for:
  - Creating a user
  - Logging in
  - Fetching users

---


## How to Run

\`\`\`bash
npm install
node src/app.js
\`\`\`

API will be running at: [http://localhost:5000](http://localhost:5000)

Task - 2

## Core Features Implemented

### 1. Shorten URL Endpoint
- **`POST /api/shorten`**
- Accepts a long URL in the request body.
- Validates the URL format.
- Generates a unique 6-character alphanumeric short code.
- Returns a short URL pointing to the service.

### 2. Redirect Endpoint
- **`GET /:shortCode`**
- Redirects to the original long URL if the short code exists.
- Increments a click counter for tracking.
- Returns a 404 response if the short code is invalid.

### 3. Analytics Endpoint
- **`GET /api/stats/:shortCode`**
- Returns:
  - The original long URL
  - Total click count
  - Creation timestamp
- Returns a 404 if the short code doesn't exist.

---

### Modular Codebase

- Clear separation of logic, routing, and helpers for better maintainability.

---

## How to Run

```bash
npm install
node src/app.js
```

API will be available at: [http://localhost:5000](http://localhost:5000)

---

AI Usage:
I have used GitHub Copilot for auto-completing suggestions and resolving minor bugs in the terminal and code. Additionally, I used ChatGPT to understand the folder structure and get optimization ideas to better structure and organize my code.
