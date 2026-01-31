const apiBase = location.origin.replace(/:\d+$/, ':4000');
const token = localStorage.getItem('token');
const profileArea = document.getElementById('profileArea');
async function loadProfile(){
  if(!token){ profileArea.innerHTML = '<p>Please login to see your profile.</p>'; return; }
  try{
    const res = await fetch(apiBase + '/api/users/me', {headers:{'Authorization':'Bearer '+token}});
    if(!res.ok){ profileArea.innerHTML = '<p>Failed to load profile</p>'; return; }
    const user = await res.json();
    let html = `<p><strong>${user.username}</strong> — ${user.email}</p>`;
    if(!user.scores || !user.scores.length) html += '<p>No scores yet</p>';
    else {
      html += '<h3>Your Scores</h3><ul>';
      user.scores.slice().reverse().forEach(s => {
        const d = new Date(s.date).toLocaleString();
        html += `<li>${s.score} / ${s.total} — ${d}</li>`;
      });
      html += '</ul>';
    }
    profileArea.innerHTML = html;
  }catch(e){
    profileArea.innerHTML = '<p>Network error</p>';
  }
}
loadProfile();
