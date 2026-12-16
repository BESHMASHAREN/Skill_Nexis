# Notes App Backend

## Description
A RESTful backend API for a Notes application that allows users to create, view, update, and delete notes. The application uses MongoDB to store notes and Express.js to handle API requests.

## Technologies Used
- Node.js
- Express.js
- MongoDB
- Mongoose
- dotenv
- CORS

## Features
- Create new notes
- View all saved notes
- View a single note by ID
- Update existing notes
- Delete notes
- MongoDB database integration
- RESTful API development

## CRUD Operations
- **Create (POST):** Add a new note.
- **Read (GET):** View all notes or a specific note.
- **Update (PUT):** Edit an existing note.
- **Delete (DELETE):** Remove a note.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Check server status |
| POST | `/api/notes` | Create a note |
| GET | `/api/notes` | Get all notes |
| GET | `/api/notes/:id` | Get a single note |
| PUT | `/api/notes/:id` | Update a note |
| DELETE | `/api/notes/:id` | Delete a note |

## Installation and Setup

1. Clone the repository.
2. Install dependencies:

   `npm install`

3. Create a `.env` file:

   ```env
   PORT=5002
   MONGO_URI=your_mongodb_connection_string
   ```

4. Start the development server:

   `npm run dev`

## Learning Outcomes
- Understanding CRUD operations.
- Learning REST API development.
- Connecting Node.js applications with MongoDB.
- Working with Mongoose models and schemas.
- Handling API requests and responses.

## Project Status
Completed – All CRUD operations tested successfully using Postman.
