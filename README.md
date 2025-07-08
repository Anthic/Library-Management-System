# Library Management System
A RESTful API for managing a library's books and borrowing system, built with **Node.js**, **Express**, **TypeScript**, and **MongoDB** (via Mongoose).
## Features
- **Book Management**:
  - Add, update, delete, and retrieve books.
  - Filter books by genre, sort, and limit results.
  - Retrieve book details by ID.
- **Borrowing System**:
  - Borrow books (with quantity and due date).
  - Automatically updates book availability and copies.
  - Get a summary of all borrowed books.
## Project Structure
src/
│
├── config/
│   └── index.ts                # Loads environment variables and exports config
│
├── modules/
│   ├── BookList/
│   │   ├── book.controller.ts  # Book CRUD logic
│   │   ├── book.interface.ts   # Book TypeScript interface
│   │   ├── book.module.ts      # Book Mongoose schema/model
│   │   └── book.route.ts       # Book API routes
│   │
│   ├── BorrowBooks/
│   │   ├── borrow.controller.ts   # Borrowing logic
│   │   ├── borrow.inerface.ts     # Borrow types/interfaces
│   │   ├── borrow.model.ts        # Borrow Mongoose schema/model
│   │   ├── borrow.route.ts        # Borrow API routes
│   │   └── borrow.service.ts      # Borrowing business logic
│   │
│   └── router/
│       └── allRoute.ts         # Combines all module routes
│
├── server.ts                   # Express app entry point
└── ...

## API Endpoints
### Book Management
- `POST   /api/books/`
Add a new book.
- `GET    /api/books/`
Get all books (supports filtering, sorting, and limiting).
- `GET    /api/books/:bookId`
Get a book by ID.
- `PUT    /api/books/:bookId`
Update a book by ID.
- `DELETE /api/books/:bookId`
Delete a book by ID.
### Borrowing
- `POST   /api/borrow/`
Borrow a book (requires book ID, quantity, and due date).
- `GET    /api/borrow/`
Get a summary of all borrowed books.
## Book Model
A book has the following fields:
- `title` (string, required)
- `author` (string, required)
- `genre` (enum: FICTION, NON_FICTION, SCIENCE, HISTORY, BIOGRAPHY, FANTASY)
- `isbn` (string, required)
- `description` (string, optional)
- `copies` (number, required)
- `available` (boolean, default: true)
## Borrow Model
A borrow record has:
- `book` (ObjectId, references Books)
- `quantity` (number)
- `dueDate` (Date)
- `createdAt`, `updatedAt` (timestamps)
## Getting Started
### Prerequisites
- Node.js (v16+ recommended)
- MongoDB instance (local or cloud)
### Installation
1. **Clone the repository:**
git clone <your-repo-url>
cd Library-Management-System
1. **Install dependencies:**
npm install
1. **Configure environment variables:**
2. Create a `.env` file in the root with:
PORT=****
NODE_ENV=******
MONGO_URL=******************
1. **Run the development server:**
npm run dev
## Scripts
- `npm run dev` — Start the server with hot-reloading using ts-node-dev.
## Technologies Used
- [Express](https://expressjs.com/)
- [TypeScript](https://www.typescriptlang.org/)
- [Mongoose](https://mongoosejs.com/)
- [MongoDB](https://www.mongodb.com/)
- [ts-node-dev](https://github.com/wclr/ts-node-dev)
- [dotenv](https://github.com/motdotla/dotenv)
- [CORS](https://github.com/expressjs/cors)

