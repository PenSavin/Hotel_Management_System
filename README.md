# Hotel Management System API

A REST API built with Express and MySQL for user registration, login, and user administration. The server code is in `backend/`.

## Requirements

- Node.js and npm
- MySQL

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a MySQL database and a `users` table. The API expects these columns: `user_id`, `username`, `email`, `password`, `full_name`, `role`, and `status`. For example:

   ```sql
   CREATE DATABASE hotel_management;
   USE hotel_management;

   CREATE TABLE users (
     user_id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
     username VARCHAR(100) NOT NULL,
     email VARCHAR(255) NOT NULL UNIQUE,
     password VARCHAR(255) NOT NULL,
     full_name VARCHAR(255) NOT NULL,
     role VARCHAR(30) NOT NULL DEFAULT 'customer',
     status VARCHAR(30) NOT NULL DEFAULT 'active'
   );
   ```

3. Create a `.env` file in the project root:

   ```env
   PORT=3000
   DB_HOST=localhost
   DB_USER=your_mysql_user
   DB_PASSWORD=your_mysql_password
   DB_NAME=hotel_management
   DB_PORT=3306
   JWT_SECRET=replace_with_a_unique_random_secret
   ```

   Keep `.env` private. It is excluded from Git. Replace the JWT secret placeholder before starting the server. Generate a unique secret locally with:

   ```bash
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```

   Do not commit or share the generated secret. Use a dedicated MySQL account with only the permissions this application needs; avoid using the MySQL root account.

## Run the server

```bash
npm start
```

For development with automatic restarts:

```bash
npm run dev
```

The API listens on `http://localhost:3000` by default. Set `PORT` in `.env` to use a different port. On startup, the app checks its MySQL connection.

## API endpoints

All request and response bodies use JSON.

| Method | Path | Access | Description |
| --- | --- | --- | --- |
| `GET` | `/` | Public | API health response |
| `POST` | `/api/auth/register` | Public | Register a customer account |
| `POST` | `/api/auth/login` | Public | Log in and receive a JWT |
| `GET` | `/api/users` | Public | List users |
| `GET` | `/api/users/:id` | Public | Get a user by ID |
| `POST` | `/api/users` | Admin | Create a user |
| `PUT` | `/api/users/:id` | Admin | Update a user's full name |
| `DELETE` | `/api/users/:id` | Admin | Delete a user |

### Register

`POST /api/auth/register`

```json
{
  "username": "alex",
  "fullName": "Alex Morgan",
  "email": "alex@example.com",
  "password": "choose-a-password"
}
```

Registration sets the account role to `customer` and stores a bcrypt password hash.

### Log in

`POST /api/auth/login`

```json
{
  "email": "alex@example.com",
  "password": "choose-a-password"
}
```

The response includes a JWT that expires after one hour. Send it to admin-only endpoints in the authorization header:

```http
Authorization: Bearer <token>
```

### Create, update, and delete users

These endpoints require a valid JWT for a user whose `role` is `admin`.

`POST /api/users` accepts `username`, `fullName`, `email`, and `password`. The inserted account's role and status use the database defaults.

`PUT /api/users/:id` accepts:

```json
{
  "name": "Alex Morgan"
}
```

The `name` field updates the database's `full_name` column.

Public registration creates customer accounts, so an administrator account must first be assigned the `admin` role in the database. For example:

```sql
UPDATE users SET role = 'admin' WHERE email = 'admin@example.com';
```

## Security notes

- `GET /api/users` and `GET /api/users/:id` currently have no authentication. They return user profile fields, including email and role. Keep the API on a trusted network until access control is added to these routes.
- The app currently uses Express `cors()` with its default settings, which allows cross-origin requests from any origin. Restrict CORS to your frontend origin before exposing the API publicly.
- Use HTTPS when the API is accessed over a network. Never send passwords or JWTs over an untrusted connection.
- Public registration always assigns the `customer` role. Only promote a trusted account to `admin` using a secure database administration session, and verify the target email and database before running the example SQL.
- The `.env` file contains credentials and is ignored by Git. Do not paste its contents into issues, chat, or logs.

## Project structure

```text
backend/
  config/        MySQL connection pool
  controllers/   Authentication and user request handlers
  middleware/    JWT and admin checks
  models/        Database access
  routes/        Express API routes
  app.js         Express app configuration
  index.js       Database connection and server startup
```
