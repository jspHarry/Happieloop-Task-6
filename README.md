**🚀 Quiz Platform Backend**

A secure and scalable backend for a Quiz Platform built with Node.js, Express, and MongoDB.
Supports user authentication, question management, and JWT-based authorization.

📌 Overview

This project provides the backend infrastructure for a quiz application where users can register, log in, and interact with quiz questions. It ensures secure authentication using JWT and stores data efficiently with MongoDB.

✨ Features

✅ User Registration & Login
✅ Password hashing with bcrypt
✅ JWT-based Authentication
✅ MongoDB Database Integration
✅ RESTful API Structure
✅ CORS Enabled
✅ Environment Variable Support

🛠️ Tech Stack

Node.js

Express.js

MongoDB & Mongoose

JWT (JSON Web Tokens)

bcryptjs

dotenv

cors

📂 Project Structure
backend/
│── models/
│   ├── User.js
│   └── Question.js
│── .env
│── server.js
│── package.json

⚙️ Installation & Setup
1️⃣ Clone the Repository
git clone https://github.com/your-username/quiz-platform-backend.git
cd quiz-platform-backend/backend

2️⃣ Install Dependencies
npm install

3️⃣ Configure Environment Variables

Create a .env file in the backend folder and add:

PORT=4000
MONGODB_URI=mongodb://localhost:27017/quiz_platform
JWT_SECRET=your_secret_key

4️⃣ Run the Server
npm start


Server will run on:

http://localhost:4000

🔐 Authentication

This project uses JWT tokens for protected routes.

Include this header for authorized requests:

Authorization: Bearer <your_token>

📡 API Endpoints (Sample)
👤 User Routes

POST /register → Register new user

POST /login → Login user

❓ Question Routes

GET /questions → Fetch questions

POST /questions → Add new question (Protected)

🚀 Future Improvements

Admin dashboard

Quiz scoring system

Timer-based quizzes

Leaderboard

Frontend integration

🤝 Contributing

Contributions are welcome!
Feel free to fork this repo and submit pull requests.

👨‍💻 Author

Harry
