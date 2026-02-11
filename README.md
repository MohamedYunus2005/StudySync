# StudySync - Collaborative Study Platform

## Tech Stack
- **Frontend**: React.js, Tailwind CSS, Socket.io-client
- **Backend**: Node.js, Express.js, Socket.io
- **Database**: MongoDB

## Prerequisites
- Node.js installed
- MongoDB installed and running locally on port 27017

## Getting Started

### 1. Setup Backend
```bash
cd server
npm install
npm start
```
The server will run on `http://localhost:5000`.

### 2. Setup Frontend
Open a new terminal:
```bash
cd client
npm install
npm run dev
```
The client will run on `http://localhost:5173` (or similar).

## Features to Test
1. **Register/Login**: Create a user (Student or Tutor).
2. **Dashboard**: Create a new Study Group.
3. **Group Room**: 
    - Copy the invite code from the header.
    - Open an Incognito window, login as another user, and Join Group using the code.
    - Test **Real-time Chat**: Messages should appear instantly.
    - Test **Whiteboard**: Drawing should sync between users.
    - Test **Resources**: Upload a mock file (URL) and see it listed.
    - Test **Quizzes**: Create a quiz and take it.
4. **Tutor Marketplace**:
    - Register as a Tutor (or update profile if already one).
    - As a Student, view the marketplace and book a session.

## Environment Variables
**server/.env**
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/studysync
JWT_SECRET=supersecretkey123
```
