const apiBase = location.origin.replace(/:\d+$/, ':4000');
const token = localStorage.getItem('token');
document.getElementById('btnAdd').addEventListener('click', async () => {
  const qText = document.getElementById('qText').value.trim();
  const options = [
    document.getElementById('opt0').value.trim(),
    document.getElementById('opt1').value.trim(),
    document.getElementById('opt2').value.trim(),
    document.getElementById('opt3').value.trim()
  ].filter(Boolean);
  const correctIndex = parseInt(document.getElementById('correctIndex').value, 10);
  const admMsg = document.getElementById('admMsg');
  if(!token){ admMsg.textContent = 'Please login as admin first'; return; }
  try{
    const res = await fetch(apiBase + '/api/questions', {
      method:'POST', headers:{'Content-Type':'application/json','Authorization':'Bearer '+token},
      body: JSON.stringify({question: qText, options, correctIndex})
    });
    const data = await res.json();
    if(res.ok){ admMsg.textContent = 'Question added'; } else { admMsg.textContent = data.error || 'Failed'; }
  }catch(e){
    admMsg.textContent = 'Network error';
  }
});
