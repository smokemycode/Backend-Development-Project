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

## Setup
1. `npm install`
2. Create `.env` with `MONGO_URI`, `PORT`, `JWT_SECRET`
3. `npm run dev`

## Testing (Postman)
- ✅ Register / login return a JWT
- ✅ All project and task routes return **401** with no token
- ✅ A fake token returns **401** `Invalid or expired token`
- ✅ User B gets an empty list from `GET /api/projects`
- ✅ User B gets **403 Forbidden** on every route using User A's project or task IDs