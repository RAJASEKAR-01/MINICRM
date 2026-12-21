<div align="center">

# Mini CRM

A small CRM to keep track of leads, companies and follow-up tasks.

![React](https://img.shields.io/badge/React-18-4f46e5?style=for-the-badge&logo=react&logoColor=white)
![MUI](https://img.shields.io/badge/MUI-6-6d28d9?style=for-the-badge&logo=mui&logoColor=white)
![Node](https://img.shields.io/badge/Node.js-Express-161a3a?style=for-the-badge&logo=nodedotjs&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose-fbbf24?style=for-the-badge&logo=mongodb&logoColor=161a3a)

### [Open the live app](https://mini-crm-projects.netlify.app)

</div>

I built this for a MERN interview assignment. To try it, sign up with any email and a password of at least 8 characters. You get your own private workspace.

> The backend runs on a free plan, so the first request can take about a minute.
<img width="1915" height="902" alt="image" src="https://github.com/user-attachments/assets/8aa6a26d-35cf-42ac-89ed-009a893e48fb" />

## What you can do

| Module | Features |
|---|---|
| Dashboard | Total leads, qualified leads, tasks due today, completed tasks |
| Leads | Add, edit, search, filter by status, paginate, soft delete |
| Companies | Add a company and see the leads linked to it |
| Tasks | Create tasks for leads and mark them done |
| Accounts | Sign up and log in |

## Decisions worth knowing

**Who can change what.** Every private route checks the JWT. Only the person a task is assigned to can change its status. The server compares the task with the logged-in user and returns `403` otherwise, so hiding a button is never the only protection.

**Private workspaces.** Every record belongs to a workspace, and every query is filtered by it. One account can't read another's data.

**Soft delete.** Deleting a lead sets `isDeleted: true`. It disappears from lists, search and dashboard counts, but stays in the database.

**Qualified leads.** The assignment lists only New, Contacted and Lost, so I count Contacted leads as qualified.

## Run it on your machine

You need Node 20 or later and a MongoDB database.

**Backend**: create `backend/.env`

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=a_long_random_string
JWT_EXPIRES_IN=1d
CLIENT_URL=http://localhost:5173
```

```bash
cd backend
npm install
npm run dev
```

**Frontend**: in a second terminal

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173`.

## API

All routes start with `/api`. Only register and login are public.

| Method | Route |
|---|---|
| POST | `/auth/register`, `/auth/login` |
| GET | `/auth/me`, `/users`, `/dashboard/stats` |
| GET, POST | `/leads`, `/companies`, `/tasks` |
| GET, PUT, DELETE | `/leads/:id` |
| PATCH | `/leads/:id/status`, `/tasks/:id/status` |
| GET | `/companies/:id`, `/companies/:id/leads` |

## Hosting

Frontend on Netlify, backend on Render, database on MongoDB Atlas.

---

<div align="center">

Made by **Rajasekar**

[Portfolio](https://rajasekar-modern-portfolio.vercel.app) | [LinkedIn](https://linkedin.com/in/rajasekar-developer) | [GitHub](https://github.com/RAJASEKAR-01)

</div>
