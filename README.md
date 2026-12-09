# E-Com

E-Com is an e-commerce application built with Next.js, Auth0, MongoDB, Tailwind CSS, and shadcn/ui.

## Assignment 1 — Authentication and User Management

### Features

- User registration, login, and logout with Auth0
- Role-based authorization
- Protected user and admin routes
- User and admin dashboards
- User profile management
- Contact email and address updates
- Persistent user profiles with MongoDB
- Light and dark themes
- Responsive user interface

### Tech Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- shadcn/ui
- Auth0
- MongoDB

### Getting Started

Install dependencies:

```bash
//npm install
```

Create a `.env.local` file using `.env.example` as a reference and provide your Auth0 and MongoDB credentials.

Configure the following URLs in your Auth0 application:

- Allowed Callback URLs: `http://localhost:3000/auth/callback`
- Allowed Logout URLs: `http://localhost:3000`
- Allowed Web Origins: `http://localhost:3000`

Start the development server:

```bash
//npm run dev
```

Open `http://localhost:3000` in your browser.

### Authorization

Admin routes are restricted to users with the `Admin` or `SuperAdmin` role.

Auth0 must include the assigned roles in the ID token using the following custom claim:

`https://e-com.example.com/roles`

Unauthorized users are redirected to the user dashboard. Unauthenticated users are redirected to login.

### User Profile

User profiles are stored in MongoDB and associated with the authenticated user's Auth0 ID.

Users can view and update their name, contact email, and address. Updating the contact email does not change the Auth0 login email.

### Theming

The application supports light and dark themes. Theme preferences are persisted using cookies.

### Code Quality

```bash
npm run lint
npx tsc --noEmit
npm run build
```
