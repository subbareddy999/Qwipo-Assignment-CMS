# Customer & Address Management System

A full-stack web application for managing customer data and their multiple associated addresses. Built using React (frontend), Node.js/Express (backend), and SQLite (database). Supports complete CRUD functionality, along with search, sorting, and pagination.

## Features

- **Customer Management:** Create, view, update, and delete customers.
- **Address Management:** Manage multiple addresses (shipping/billing) per customer.
- **Search:** Search customers by name or phone number.
- **Pagination:** Server-side pagination for efficient data handling.
- **Sorting:** Server-side sorting by ID or name (asc/desc).
- **API Testing:** Automated tests using Jest and Supertest.
- **Responsive UI:** Works seamlessly across devices.
- **User Notifications:** Clean, non-intrusive feedback system.

## Tech Stack

- **Frontend:** React, React Router, Axios, Vite
- **Backend:** Node.js, Express.js
- **Database:** SQLite
- **Testing:** Jest, Supertest

## Project Setup

### Prerequisites

- Node.js (v18 or higher)
- npm

### Installation

1. **Clone the Repository:**
   Place the code in a root folder (e.g., `customer-manager`).

2. **Backend Setup:**
   ```bash
   cd server
   npm install
   npm start
   ```
   Server runs at `http://localhost:5000`.

3. **Frontend Setup:**
   Open a new terminal:
   ```bash
   cd client
   npm install
   npm run dev
   ```
   App runs at `http://localhost:5173`.

## API Endpoints

| Method  | Endpoint              | Description                               |
| ------- | ---------------------| ----------------------------------------- |
| GET     | `/api/customers`     | List customers with search/sort/pagination|
| POST    | `/api/customers`     | Create a new customer                     |
| GET     | `/api/customers/:id` | Get a customer and their addresses        |
| PUT     | `/api/customers/:id` | Update customer info                      |
| DELETE  | `/api/customers/:id` | Delete a customer                         |
| POST    | `/api/addresses`     | Add address for a customer                |
| PUT     | `/api/addresses/:id` | Update an existing address                |
| DELETE  | `/api/addresses/:id` | Delete an address                         |

## Running Tests

1. Navigate to the `server` directory:
   ```bash
   cd server
   npm test
   ```
