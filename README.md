# Mini CRM
React, React Router, Axios, MUI, Vite | Node, Express, MongoDB, Mongoose | JWT, bcrypt

## Run locally (Node 20+, MongoDB local or Atlas)
    cd backend && cp .env.example .env && npm install && npm run seed && npm run dev
    cd frontend && cp .env.example .env && npm install && npm run dev
Open http://localhost:5173. Demo logins: john@crm.com, priya@crm.com, arun@crm.com (password `Password@123`).

## API (all under /api; only login and register are public)
- POST /auth/register, POST /auth/login, GET /auth/me, GET /users
- GET|POST /leads (search, status, page, limit); GET|PUT|DELETE /leads/:id; PATCH /leads/:id/status
- GET|POST /companies; GET /companies/:id; GET /companies/:id/leads
- GET|POST /tasks; PATCH /tasks/:id/status
- GET /dashboard/stats?today=YYYY-MM-DD

## Authentication and authorization
Login compares the password with its bcrypt hash and returns a JWT access token. The middleware verifies the token on every private route and loads the user.
Every record belongs to a workspace. A new signup gets an empty private workspace; the three demo users share one. Users can manage records only inside their own workspace. **Only the assigned user can update a task's status**: the server compares `task.assignedTo` with the user from the token and returns 403 otherwise. The disabled button in the UI is only a convenience.

## Soft delete
Delete sets `isDeleted: true`. A Mongoose query hook hides these leads from lists, search, counts and company pages; the dashboard aggregation filters them explicitly. Their tasks are hidden too.

## Qualified leads
The assignment defines only New, Contacted and Lost, so "Contacted" is counted as Qualified.

## Folders
`backend/src`: models, controllers, routes, middleware. `frontend/src`: pages, components, context, services.

## Deployment
1. MongoDB Atlas: create a cluster and copy the connection string.
2. Render (root `backend`): build `npm install`, start `npm start`; set MONGODB_URI, JWT_SECRET, JWT_EXPIRES_IN, CLIENT_URL (the Netlify URL, no trailing slash). Seed once from your computer using the Atlas URI.
3. Netlify (base `frontend`): build `npm run build`, publish `frontend/dist`; set VITE_API_BASE_URL to `https://<your-api>.onrender.com/api`.

## Submission
Push both folders to one GitHub repository and submit its link with the live URL.
