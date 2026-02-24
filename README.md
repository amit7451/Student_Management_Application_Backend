# Student Registration Backend

RESTful API built with Node.js, Express, and MongoDB (Mongoose) to manage student course registrations.

## Project Structure

```txt
student-registration-backend/
|
|-- src/
|   |-- config/
|   |   `-- db.js
|   |
|   |-- models/
|   |   `-- Student.js
|   |
|   |-- controllers/
|   |   `-- studentController.js
|   |
|   |-- routes/
|   |   `-- studentRoutes.js
|   |
|   |-- middlewares/
|   |   `-- errorMiddleware.js
|   |
|   `-- app.js
|
|-- .env
|-- server.js
|-- package.json
`-- README.md
```

## Features

- Add new students
- View all students
- View a student by ID
- Update student details
- Delete a student
- Search students by course

## Local Run Commands

```bash
cd student-registration-backend
npm install
npm run dev
```

For production mode:

```bash
npm start
```

## Environment Variables

Create/update `.env`:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
NODE_ENV=development
```

## API Endpoints

Base URL: `http://localhost:5000`

- `POST /api/students` - Add student
- `GET /api/students` - Get all students
- `GET /api/students/:id` - Get student by ID
- `PUT /api/students/:id` - Update student
- `DELETE /api/students/:id` - Delete student
- `GET /api/students/search?course=<courseName>` - Search students by course
- `GET /health` - Health check

## Example Request Body (Create/Update)

```json
{
  "name": "Amit Sharma",
  "email": "amit.sharma@example.com",
  "course": "Computer Science",
  "age": 20,
  "enrollmentYear": 2024
}
```

## Deploy on Render

1. Push this project to GitHub.
2. In Render, click **New +** -> **Web Service**.
3. Connect your GitHub repository.
4. Use these settings:
   - Runtime: `Node`
   - Build Command: `npm install`
   - Start Command: `npm start`
5. Add environment variables in Render:
   - `MONGO_URI` = your MongoDB URI
   - `NODE_ENV` = `production`
6. Deploy.

Optional health check path in Render: `/health`
