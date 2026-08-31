# API Documentation

## Base URL
`http://localhost:5000/api`

---

## Health Check

### GET `/api/health`
**Purpose:** Check if the API is running.
**Success Response:** 
- Status: `200 OK`
```json
{
  "success": true,
  "message": "API is running",
  "timestamp": "ISO_DATE"
}
```

---

## Users

### POST `/api/users`
**Purpose:** Create a new user.
**Request Body:**
- `name` (string, required)
- `email` (string, required, valid email, unique)
- `role` (string, required, one of: admin, developer, manager)
**Success Response:** Status `201 Created`
**Error Responses:** Status `400 Bad Request` (Validation errors), `409 Conflict` (Duplicate email)

### GET `/api/users`
**Purpose:** Get all users.
**Success Response:** Status `200 OK`

### GET `/api/users/:id`
**Purpose:** Get user by ID.
**Parameters:** `id` (User ID)
**Success Response:** Status `200 OK`
**Error Responses:** Status `404 Not Found`

### PUT `/api/users/:id`
**Purpose:** Update user details.
**Parameters:** `id` (User ID)
**Request Body:** Optional fields (`name`, `email`, `role`)
**Success Response:** Status `200 OK`
**Error Responses:** Status `404 Not Found`, `400 Bad Request`, `409 Conflict`

### DELETE `/api/users/:id`
**Purpose:** Delete a user.
**Parameters:** `id` (User ID)
**Success Response:** Status `204 No Content`
**Error Responses:** Status `404 Not Found`

---

## Projects

### POST `/api/projects`
**Purpose:** Create a new project.
**Request Body:**
- `name` (string, required)
- `description` (string, required)
- `ownerId` (string, required)
- `status` (string, optional, default: planning)
- `priority` (string, optional, default: medium)
- `progress` (integer, optional)
- `dueDate` (date, optional)
**Success Response:** Status `201 Created`
**Error Responses:** Status `400 Bad Request`, `404 Not Found` (Owner not found)

### GET `/api/projects`
**Purpose:** Get all projects.
**Success Response:** Status `200 OK`

### GET `/api/projects/:id`
**Purpose:** Get project by ID.
**Parameters:** `id` (Project ID)
**Success Response:** Status `200 OK`
**Error Responses:** Status `404 Not Found`

---

## Tasks

### POST `/api/tasks`
**Purpose:** Create a new task.
**Request Body:**
- `title` (string, required)
- `description` (string, required)
- `projectId` (string, required)
- `assigneeId` (string, required)
- `status` (string, optional, default: todo)
- `priority` (string, optional, default: medium)
- `dueDate` (date, optional)
**Success Response:** Status `201 Created`
**Error Responses:** Status `400 Bad Request`, `404 Not Found` (Project/Assignee not found)

### GET `/api/tasks`
**Purpose:** Get all tasks.
**Success Response:** Status `200 OK`

### GET `/api/tasks/:id`
**Purpose:** Get task by ID.
**Parameters:** `id` (Task ID)
**Success Response:** Status `200 OK`
**Error Responses:** Status `404 Not Found`

### PUT `/api/tasks/:id`
**Purpose:** Update a task.
**Parameters:** `id` (Task ID)
**Request Body:** Optional fields
**Success Response:** Status `200 OK`
**Error Responses:** Status `404 Not Found`, `400 Bad Request`

### DELETE `/api/tasks/:id`
**Purpose:** Delete a task.
**Parameters:** `id` (Task ID)
**Success Response:** Status `204 No Content`
**Error Responses:** Status `404 Not Found`

### PATCH `/api/tasks/:id/status`
**Purpose:** Update task status.
**Parameters:** `id` (Task ID)
**Request Body:**
- `status` (string, required, one of: todo, in-progress, done)
**Success Response:** Status `200 OK`
**Error Responses:** Status `404 Not Found`, `400 Bad Request`
