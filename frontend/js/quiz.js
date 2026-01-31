const apiBase = location.origin.replace(/:\d+$/, ':4000');
const token = localStorage.getItem('token');

const quizArea = document.getElementById('quizArea');
const btnSubmit = document.getElementById('btnSubmit');
let questions = [];
let answers = {}; // questionId -> selectedIndex

async function loadQuestions(){
  try{
    const res = await fetch(apiBase + '/api/questions');
    questions = await res.json();
    renderQuestions();
  }catch(e){
    quizArea.textContent = 'Failed to load questions';
  }
}

function renderQuestions(){
  if(!questions.length){
    quizArea.innerHTML = '<p>No questions yet. Ask an admin to add some.</p>';
    return;
  }
  quizArea.innerHTML = '';
  questions.forEach((q, qi) => {
    const div = document.createElement('div');
    div.className = 'question';
    const h = document.createElement('h3');
    h.textContent = (qi+1) + '. ' + q.question;
    div.appendChild(h);
    q.options.forEach((opt, oi) => {
      const o = document.createElement('div');
      o.className = 'option';
      o.textContent = opt;
      o.addEventListener('click', () => {
        answers[q._id] = oi;
        // update selection UI
        const opts = div.querySelectorAll('.option');
        opts.forEach((el, idx) => el.classList.toggle('selected', idx===oi));
      });
      div.appendChild(o);
    });
    quizArea.appendChild(div);
  });
}

btnSubmit.addEventListener('click', async () => {
  if(!token){
    alert('Please log in first from the home page.');
    return;
  }
  const payload = {answers: Object.keys(answers).map(qid => ({questionId: qid, answerIndex: answers[qid]}))};
  try{
    const res = await fetch(apiBase + '/api/submit', {
      method:'POST', headers:{'Content-Type':'application/json','Authorization':'Bearer '+token},
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if(!res.ok){ alert(data.error || 'Error submitting'); return; }
    showResults(data);
  }catch(e){
    alert('Network error');
  }
});

function showResults(data){
  const {score, total, feedback} = data;
  const area = document.getElementById('resultArea');
  area.innerHTML = `<h3>Your score: ${score} / ${total}</h3>`;
  // Mark correct/incorrect in UI
  feedback.forEach(f => {
    const qIndex = questions.findIndex(q=> q._id === f.questionId);
    if(qIndex === -1) return;
    const qDiv = quizArea.children[qIndex];
    const optDivs = qDiv.querySelectorAll('.option');
    optDivs.forEach((el, idx) => {
      el.classList.remove('correct','incorrect');
      if(idx === f.correctIndex) el.classList.add('correct');
      if(idx === f.selectedIndex && f.selectedIndex !== f.correctIndex) el.classList.add('incorrect');
    });
  });
}

loadQuestions();
