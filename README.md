# Cross-State Student Scholarship Verification Application

A full-stack web application for managing and verifying student scholarship requests across different institutions. 

## Tech Stack
- **Frontend**: HTML, CSS, Vanilla JS
- **Backend**: Node.js, Express.js
- **Database**: MongoDB, Mongoose

## Features
- Role-based authentication (Student, Institution, Admin)
- Student request submission with document upload (Multer)
- Institution dashboard to approve/reject requests
- Admin dashboard with statistics and institution management
- Responsive, modern glassmorphism UI

## Setup Instructions

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Database Setup**
   - Ensure MongoDB is running locally on default port `27017` or update `MONGO_URI` in `.env`.
   - Run the sample data seed script to populate initial data:
     ```bash
     node sample-data.js
     ```

3. **Start the server**
   ```bash
   npm start
   ```
   Or for development (requires nodemon):
   ```bash
   npm run dev
   ```

4. **Access the application**
   Open your browser and navigate to `http://localhost:5000`

## Default Credentials (from `sample-data.js`)
- **Admin**: `admin@scholarship.com` / `password123`
- **Institution**: `inst@college.edu` / `password123` (Code: `INST001`)
- **Student**: `student@example.com` / `password123`
