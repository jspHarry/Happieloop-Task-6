const mongoose = require('mongoose');

const ScoreSchema = new mongoose.Schema({
  score: Number,
  total: Number,
  date: { type: Date, default: Date.now },
  details: Array // {questionId, selectedIndex, correctIndex}
});

const UserSchema = new mongoose.Schema({
  username: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true },
  isAdmin: { type: Boolean, default: false },
  scores: [ScoreSchema]
});

module.exports = mongoose.model('User', UserSchema);
