# Personal Expense Tracker

A simple, full-stack application to track your personal expenses. Built with Next.js for the frontend and a Node.js/Express API for the backend.

## Features

-   **Add Expenses**: Record new expenses with a note, amount, and date.
-   **View Expenses**: See a list of all your expenses, sorted by date.
-   **Update Expenses**: Easily edit the details of an existing expense.
-   **Delete Expenses**: Remove expenses you no longer need.
-   **Data Persistence**: All data is saved to a PostgreSQL database.
-   **Form Validation**: Ensures data integrity on both client and server.

## Tech Stack

-   **Frontend**: Next.js (React), TypeScript, Tailwind CSS
-   **Backend**: Node.js, Express, TypeScript
-   **Database**: PostgreSQL
-   **ORM**: Prisma
-   **API**: REST
-   **Client State Management**: React Query
-   **Form Handling**: React Hook Form with Zod for validation

## How to Run

### Prerequisites

-   [Node.js](https://nodejs.org/) (v18 or later)
-   [Docker](https://www.docker.com/products/docker-desktop/) and Docker Compose

### 1. Backend Setup

First, set up and run the backend server.

```bash
# Navigate to the backend directory
cd backend

# Install dependencies
npm install

# Start the PostgreSQL database using Docker
docker-compose up -d

# Create the database schema and generate the Prisma client
# This will read the .env file and apply migrations
npx prisma migrate dev --name init

# Run the backend server
npm run dev