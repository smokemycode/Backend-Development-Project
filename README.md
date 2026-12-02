# TaskMaster API

Backend API for **TaskMaster**, a productivity app by Productivity Inc.
Users sign up, log in, and manage their own projects and tasks. Nobody can see or change anyone else's.

## Tech
Node.js · Express · MongoDB Atlas · Mongoose · bcrypt · JSON Web Tokens · dotenv

## Data Models
| Model   | Fields                                                         |
|---------|----------------------------------------------------------------|
| User    | username, email (unique), password (hashed with bcrypt)        |
| Project | name, description, user (ref → User, required)                 |
| Task    | title, description, status (To Do / In Progress / Done), project (ref → Project) |

**Relationships:** a User owns many Projects → a Project has many Tasks.

## Endpoints
| Method | Route                              | What it does                     | Login needed |
|--------|------------------------------------|----------------------------------|--------------|
| POST   | /api/users/register                | Create an account                | No           |
| POST   | /api/users/login                   | Log in, get a token              | No           |
| POST   | /api/projects                      | Create a project                 | Yes          |
| GET    | /api/projects                      | List MY projects                 | Yes          |
| GET    | /api/projects/:id                  | Get one of my projects           | Yes (owner)  |
| PUT    | /api/projects/:id                  | Update one of my projects        | Yes (owner)  |
| DELETE | /api/projects/:id                  | Delete one of my projects        | Yes (owner)  |
| POST   | /api/projects/:projectId/tasks     | Add a task to my project         | Yes (owner)  |
| GET    | /api/projects/:projectId/tasks     | List tasks in my project         | Yes (owner)  |
| PUT    | /api/tasks/:taskId                 | Update a task in my project      | Yes (owner)  |
| DELETE | /api/tasks/:taskId                 | Delete a task in my project      | Yes (owner)  |

## Security
- Passwords are hashed before saving (never stored as plain text)
- Protected routes need a header: `Authorization: Bearer <token>`
- No token → **401 Unauthorized** · Someone else's data → **403 Forbidden**

## Project Structure
config/connection.js     → connects to MongoDB Atlas
models/                  → User, Project, Task schemas
routes/api/userRoutes.js    → register + login
routes/api/projectRoutes.js → project CRUD (owner only)
routes/api/taskRoutes.js    → task CRUD (project owner only)
utils/auth.js            → signToken + authMiddleware
server.js                → entry point

## Example Requests
**Register** `POST /api/users/register`
{ "username": "userA", "email": "usera@test.com", "password": "password123" }

**Create a project** `POST /api/projects` (Header: `Authorization: Bearer <token>`)
{ "name": "Study Plan", "description": "Finish the TaskMaster lab" }

**Create a task** `POST /api/projects/:projectId/tasks`
{ "title": "Write README", "status": "To Do" }
Allowed status values: `To Do`, `In Progress`, `Done`

## Setup
1. Clone the repo and run `npm install`
2. Create a `.env` file:
   MONGO_URI=your-atlas-connection-string
   PORT=3001
   JWT_SECRET=any-long-random-string
3. Run `npm run dev` → server at http://localhost:3001

## Testing (Postman)
- ✅ Register / login return a JWT
- ✅ All project and task routes return **401** with no token
- ✅ A fake token returns **401** `Invalid or expired token`
- ✅ User B gets an empty list from `GET /api/projects`
- ✅ User B gets **403 Forbidden** on every route using User A's project or task IDs