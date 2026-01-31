require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cors = require('cors');

const User = require('./models/User');
const Question = require('./models/Question');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 4000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/quiz_platform';
const JWT_SECRET = process.env.JWT_SECRET || 'changeme';

mongoose.connect(MONGODB_URI, {useNewUrlParser:true, useUnifiedTopology:true})
  .then(()=> console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB error', err));

function authMiddleware(req, res, next){
  const auth = req.headers.authorization;
  if(!auth) return res.status(401).json({error: 'No token'});
  const parts = auth.split(' ');
  if(parts.length !== 2) return res.status(401).json({error:'Invalid token'});
  const token = parts[1];
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    req.userId = payload.id;
    next();
  } catch(e){
    return res.status(401).json({error:'Invalid token'});
  }
}

app.post('/api/auth/register', async (req,res) => {
  const {username, email, password} = req.body;
  if(!username || !email || !password) return res.status(400).json({error:'Missing fields'});
  try{
    const existing = await User.findOne({email});
    if(existing) return res.status(400).json({error:'Email in use'});
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(password, salt);
    const user = new User({username, email, passwordHash: hash});
    await user.save();
    const token = jwt.sign({id: user._id}, JWT_SECRET, {expiresIn:'7d'});
    res.json({token});
  }catch(e){
    console.error(e);
    res.status(500).json({error:'Server error'});
  }
});

app.post('/api/auth/login', async (req,res) => {
  const {email, password} = req.body;
  if(!email || !password) return res.status(400).json({error:'Missing fields'});
  try{
    const user = await User.findOne({email});
    if(!user) return res.status(400).json({error:'Invalid credentials'});
    const ok = await bcrypt.compare(password, user.passwordHash);
    if(!ok) return res.status(400).json({error:'Invalid credentials'});
    const token = jwt.sign({id: user._id}, JWT_SECRET, {expiresIn:'7d'});
    res.json({token});
  }catch(e){
    console.error(e);
    res.status(500).json({error:'Server error'});
  }
});

// Public: fetch questions (but do not include correctIndex)
app.get('/api/questions', async (req,res) => {
  try{
    const qs = await Question.find({});
    const safe = qs.map(q => ({_id: q._id, question: q.question, options: q.options}));
    res.json(safe);
  }catch(e){
    console.error(e);
    res.status(500).json({error:'Server error'});
  }
});

// Create question - admin only
app.post('/api/questions', authMiddleware, async (req,res) => {
  try{
    const user = await User.findById(req.userId);
    if(!user || !user.isAdmin) return res.status(403).json({error:'Admin only'});
    const {question, options, correctIndex} = req.body;
    if(!question || !options || typeof correctIndex !== 'number') return res.status(400).json({error:'Missing fields'});
    const q = new Question({question, options, correctIndex});
    await q.save();
    res.json({message:'Question saved', id: q._id});
  }catch(e){
    console.error(e);
    res.status(500).json({error:'Server error'});
  }
});

// Submit quiz answers, calculate score, save to user
app.post('/api/submit', authMiddleware, async (req,res) => {
  try{
    const {answers} = req.body; // [{questionId, answerIndex}, ...]
    if(!Array.isArray(answers)) return res.status(400).json({error:'Invalid payload'});
    const questionIds = answers.map(a => a.questionId);
    const questions = await Question.find({_id: {$in: questionIds}});
    let correct = 0;
    const details = [];
    for(const a of answers){
      const q = questions.find(x => x._id.toString() === a.questionId);
      if(!q) continue;
      const isCorrect = q.correctIndex === a.answerIndex;
      if(isCorrect) correct++;
      details.push({questionId: q._id, selectedIndex: a.answerIndex, correctIndex: q.correctIndex});
    }
    const total = answers.length;
    const scoreRecord = {score: correct, total, details};
    const user = await User.findById(req.userId);
    user.scores.push(scoreRecord);
    await user.save();
    // Return feedback including correct answers
    const feedback = details.map(d => ({
      questionId: d.questionId,
      selectedIndex: d.selectedIndex,
      correctIndex: d.correctIndex
    }));
    res.json({score: correct, total, feedback});
  }catch(e){
    console.error(e);
    res.status(500).json({error:'Server error'});
  }
});

app.get('/api/users/me', authMiddleware, async (req,res) => {
  try{
    const user = await User.findById(req.userId).select('-passwordHash');
    if(!user) return res.status(404).json({error:'User not found'});
    res.json(user);
  }catch(e){
    console.error(e);
    res.status(500).json({error:'Server error'});
  }
});

app.listen(PORT, ()=> console.log('Server running on', PORT));
