const mongoose = require('mongoose');
require('dotenv').config();

const Question = require('./models/Question');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/quiz_platform';

const questions = [
  {
    question: "What is the capital of India?",
    options: ["Mumbai", "New Delhi", "Chennai", "Kolkata"],
    correctIndex: 1
  },
  {
    question: "Which language runs in the browser?",
    options: ["Python", "Java", "C++", "JavaScript"],
    correctIndex: 3
  },
  {
    question: "MongoDB is a ___ database?",
    options: ["Relational", "NoSQL", "Graph", "Hierarchical"],
    correctIndex: 1
  },
  {
    question: "Which company developed Node.js?",
    options: ["Google", "Microsoft", "Joyent", "Facebook"],
    correctIndex: 2
  }
];

async function seed() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log("MongoDB connected");

    await Question.deleteMany({});
    await Question.insertMany(questions);

    console.log("Questions seeded successfully!");
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

seed();
