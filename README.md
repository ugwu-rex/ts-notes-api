# Note-Taking API with TypeScript

A RESTful Note-Taking API built with Node.js, Express, TypeScript, MongoDB, and Mongoose. The project supports note management, categories, user authentication, JWT authorization, request validation, logging, and secure user-specific note access.

## Live Demo

**Live API URL:**
RENDER_LINK

## GitHub Repository

**Repository URL:**
[GITHUB_LINK](https://github.com/ugwu-rex/ts-notes-api.git)

---

# Features

## Task 1 - Basic Note Management

* Express server configured with TypeScript
* MongoDB integration using Mongoose
* CRUD operations for notes
* Custom error handling
* Postman testing support

### Note Properties

Each note contains:

* id
* title
* content
* createdAt
* updatedAt

### Endpoints

| Method | Endpoint       | Description       |
| ------ | -------------- | ----------------- |
| GET    | /api/notes     | Get all notes     |
| GET    | /api/notes/:id | Get a single note |
| POST   | /api/notes     | Create a note     |
| DELETE | /api/notes/:id | Delete a note     |

---

## Task 2 - Categories and Validation

### Features

* Category model and interface
* Note-category relationship
* Update note functionality
* Get notes by category
* Generic validation middleware
* Request logging middleware

### Category Properties

| Field | Type     |
| ----- | -------- |
| id    | ObjectId |
| name  | String   |

### Additional Endpoints

| Method | Endpoint                          | Description           |
| ------ | --------------------------------- | --------------------- |
| PUT    | /api/notes/:id                    | Update a note         |
| GET    | /api/notes/categories/:categoryId | Get notes by category |

---

## Task 3 - Authentication and Authorization

### Features

* User registration
* User login
* Password hashing using bcryptjs
* JWT authentication
* Protected routes
* User-specific notes
* Type-safe authentication
* Custom authentication type guard

### User Properties

| Field    | Type            |
| -------- | --------------- |
| id       | ObjectId        |
| email    | String          |
| password | String (hashed) |

### Authentication Endpoints

| Method | Endpoint           | Description           |
| ------ | ------------------ | --------------------- |
| POST   | /api/auth/register | Register a user       |
| POST   | /api/auth/login    | Login and receive JWT |

---

# Project Structure

```text
src
│
├── controllers
│   ├── auth.controller.ts
│   ├── category.controller.ts
│   └── note.controller.ts
│
├── interfaces
│   ├── auth.interface.ts
│   ├── category.interface.ts
│   ├── note.interface.ts
│   └── user.interface.ts
│
├── middleware
│   ├── auth.middleware.ts
│   ├── logger.middleware.ts
│   └── validate.middleware.ts
│
├── models
│   ├── Category.models.ts
│   ├── Note.model.ts
│   └── User.models.ts
│
├── routes
│   ├── auth.routes.ts
│   ├── category.routes.ts
│   └── note.routes.ts
│
├── services
│   └── database.service.ts
│
│
│
├── utils
│   └── custom-error.ts
│
└── server.ts
```

---

# Technologies Used

* Node.js
* Express.js
* TypeScript
* MongoDB
* Mongoose
* JWT
* bcryptjs
* dotenv
* ts-node-dev

---

# Installation

## Clone Repository

```bash
git clone YOUR_GITHUB_LINK
```

```bash
cd note-api
```

## Install Dependencies

```bash
npm install
```

---

# Environment Variables

Create a `.env` file in the root directory.

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key
```

---

# Running the Application

Development Mode

```bash
npm run dev
```

Production Build

```bash
npm run build
```

```bash
npm start
```

---

# API Usage

## Register User

Request

```http
POST /api/auth/register
```

Body

```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

---

## Login User

Request

```http
POST /api/auth/login
```

Body

```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

Response

```json
{
  "token": "your_jwt_token"
}
```

---

## Create Note

Request

```http
POST /api/notes
```

Headers

```text
Authorization: Bearer your_jwt_token
```

Body

```json
{
  "title": "My Note",
  "content": "Learning TypeScript",
  "category": "category_id"
}
```

---

# Authentication

Protected routes require a valid JWT token.

Example:

```text
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...
```

Users can only access, update, and delete notes that belong to their account.

---

# Testing

This API was tested using Postman.

Tested functionalities include:

* User registration
* User login
* JWT authentication
* Create note
* Update note
* Delete note
* Get all notes
* Get note by ID
* Get notes by category

---

# Deployment

The application is deployed on Render and connected to MongoDB Atlas.

Deployment steps:

1. Push project to GitHub.
2. Create a MongoDB Atlas cluster.
3. Add environment variables on Render.
4. Connect GitHub repository to Render.
5. Deploy the application.

---

# Author

Rex Ugwu

Backend Developer (Learning Track)

---

# License

This project was developed for educational and assessment purposes.
