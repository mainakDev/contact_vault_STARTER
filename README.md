# ContactVault API

## Project Description

ContactVault is a backend API for managing personal or professional contacts. Built using Node.js, Express.js, and PostgreSQL, it allows users to store, retrieve, update, and delete contact information such as names, emails, and phone numbers. The API supports search and pagination features to efficiently handle large contact lists.

---

## Steps Involved

### 1. Project Setup
- Initialize Node.js project
- Install dependencies: `express`, `pg`, `dotenv`, `body-parser`
- Configure PostgreSQL and environment variables

### 2. Folder Structure
- `models/` – Define contact schema and database queries
- `controllers/` – Handle business logic for contact operations
- `routes/` – Set up API endpoints for CRUD and search
- `config/` – Database connection and environment setup

### 3. CRUD Operations
- **Create Contact:** Add new contact with name, email, and phone
- **Read Contacts:** View all contacts or a specific contact by ID
- **Update Contact:** Modify contact details
- **Delete Contact:** Remove contact from the database

### 4. Bonus Features
- **Search:** Filter contacts by name or email using query parameters
- **Pagination:** Limit and offset results for large datasets

### 5. Testing
- Use Postman or curl to test all endpoints
- Validate JSON responses and error handling

### 6. Environment Configuration
To run this project locally, you need to create a .env file in the root directory. This file stores sensitive configuration values and should be kept out of version control (already included in .gitignore).

#### Sample .env File
##### Server Configuration
PORT=5000

##### PostgreSQL Database Configuration
PG_HOST=localhost
PG_PORT=5432
PG_USER=your_db_username
PG_PASSWORD=your_db_password
PG_DATABASE=contactvault_db

---

## Outcome

By completing ContactVault, you will:
- Build a functional contact management backend
- Understand CRUD operations with PostgreSQL
- Implement search and pagination in RESTful APIs
- Structure your project for scalability and maintainability
- Gain hands-on experience with Express.js and relational databases

---

## Technologies Used
- Node.js
- Express.js
- PostgreSQL
- RESTful API Design
- JSON Responses