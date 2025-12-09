MERN Counter App

A simple and clean MERN stack Counter Application built using MongoDB, Express.js, React.js, Node.js.
The counter value is stored in MongoDB, and increment/decrement actions update the database in real time.

🚀 Features

✔️ Fully functional counter

✔️ Increment & Decrement with backend

✔️ Data stored in MongoDB

✔️ REST API using Express

✔️ React frontend with Axios

✔️ CORS enabled

✔️ Modular folder structure
mern-counter-app/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── counterController.js
│   ├── models/
│   │   └── Counter.js
│   ├── routes/
│   │   └── counterRoutes.js
│   ├── server.js
│   └── .env
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   └── Counter.jsx
    │   ├── App.jsx
    │   └── main.jsx
    └── package.json
Technologies Used
Frontend:

React.js

Axios

Vite

Backend:

Node.js

Express.js

MongoDB + Mongoose

nstallation Guide
1️⃣ Clone the repository
cd mern-counter-app
Backend Setup
2️⃣ Install backend dependencies
cd backend
npm install
Create .env file
MONGO_URI=mongodb://127.0.0.1:27017/counter
PORT=5000
Start backend server
npm run dev

Backend will run on:
➡️ http://localhost:5000

Frontend Setup
5️⃣ Install frontend dependencies

cd ../frontend
npm install

| Method | Endpoint               | Description       |
| ------ | ---------------------- | ----------------- |
| GET    | /api/counter           | Get counter value |
| POST   | /api/counter/increment | Increment counter |
| POST   | /api/counter/decrement | Decrement counter |


<img width="610" height="258" alt="image" src="./image.png" />
<img width="459" height="255" alt="image" src="./image copy.png" />
<img width="523" height="321" alt="image" src="./image copy 2.png" />