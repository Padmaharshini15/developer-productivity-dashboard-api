# Users, Projects & Tasks REST API

## Project overview
This project is a REST API backend that powers user, project, and task data. It is built as Task 2 of the Innovation Hacks Full Stack Development Internship.

## Task 2 objective
Design and build a professional REST API backend that powers user, project, and task data. The backend serves as the API layer and uses an in-memory data store for persistence.

## Features
- Complete CRUD operations for Users, Projects, and Tasks.
- Task status management.
- Centralized error handling.
- Input validation using express-validator.
- In-memory data store for persistence.

## Technology stack
- Node.js
- Express.js
- JavaScript
- dotenv
- cors
- express-validator
- nodemon

## Project architecture
- `src/controllers`: Request handlers for endpoints.
- `src/routes`: API route definitions.
- `src/middleware`: Custom middleware for error handling, validation, and 404s.
- `src/data`: In-memory data store.
- `src/validators`: Validation rules for incoming requests.
- `src/utils`: Utility functions, including standard response formatting.

## API endpoint summary
- `GET /api/health`: Health check
- `POST /api/users`: Create a user
- `GET /api/users`: Get all users
- `GET /api/users/:id`: Get a specific user
- `PUT /api/users/:id`: Update a user
- `DELETE /api/users/:id`: Delete a user
- `POST /api/projects`: Create a project
- `GET /api/projects`: Get all projects
- `GET /api/projects/:id`: Get a specific project
- `POST /api/tasks`: Create a task
- `GET /api/tasks`: Get all tasks
- `GET /api/tasks/:id`: Get a specific task
- `PUT /api/tasks/:id`: Update a task
- `DELETE /api/tasks/:id`: Delete a task
- `PATCH /api/tasks/:id/status`: Update task status

## Installation instructions
1. Clone the repository.
2. Navigate to the project directory.
3. Run `npm install` to install dependencies.

## Environment variable instructions
Copy the `.env.example` file to `.env` and configure the variables:
- `PORT`: The port the server will run on (default 5000).
- `NODE_ENV`: The environment (default development).

## How to run the server
- Development mode: `npm run dev`
- Production mode: `npm start`

## How to test the API
Use the provided Postman collection to test the API endpoints.

## Postman collection information
A Postman collection is available at `postman/Task2_API_Collection.json`. Import this file into Postman to test all endpoints.

## API documentation location
Detailed API documentation is located at `docs/API_DOCUMENTATION.md`.

## HTTP status code handling
- `200 OK`: Successful request.
- `201 Created`: Resource successfully created.
- `204 No Content`: Resource successfully deleted.
- `400 Bad Request`: Validation failure or invalid input.
- `404 Not Found`: Resource not found.
- `409 Conflict`: Resource conflict (e.g., duplicate email).
- `500 Internal Server Error`: Server error.

## Validation
Input validation is handled using `express-validator`. Validation rules are defined in the `src/validators` directory and applied via middleware.

## Centralized error handling
All errors are caught and processed by a centralized error handling middleware (`src/middleware/errorMiddleware.js`), ensuring a consistent JSON error response format.

## Example API requests
Create User:
POST /api/users
{
  "name": "John Doe",
  "email": "john@example.com",
  "role": "developer"
}

## Example API responses
Success Response:
{
  "success": true,
  "message": "User created successfully",
  "data": {
    "id": "uuid",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "developer",
    "createdAt": "2023-10-27T10:00:00.000Z"
  }
}

Error Response:
{
  "success": false,
  "message": "User not found"
}

## Future database integration note
This API currently uses an in-memory data store. Database integration is planned for Task 3.

## Task 2 evaluation alignment
This project is aligned with the evaluation criteria for Task 2, focusing on API functionality, code quality, and clear structure.

Author: Padmaharshini A
Innovation Hacks Full Stack Development Internship
