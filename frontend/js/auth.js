const apiBase = location.origin.replace(/:\d+$/, ':4000'); // assumes backend on :4000; adjust if needed

document.getElementById('btnRegister').addEventListener('click', async () => {
  const username = document.getElementById('regName').value.trim();
  const email = document.getElementById('regEmail').value.trim();
  const password = document.getElementById('regPassword').value;
  const msg = document.getElementById('msg');
  try{
    const res = await fetch(apiBase + '/api/auth/register', {
      method:'POST', headers:{'Content-Type':'application/json'},
      body: JSON.stringify({username, email, password})
    });
    const data = await res.json();
    if(res.ok){
      localStorage.setItem('token', data.token);
      msg.textContent = 'Registered and logged in!';
    } else {
      msg.textContent = data.error || 'Registration failed';
    }
  }catch(e){
    msg.textContent = 'Network error';
  }
});

document.getElementById('btnLogin').addEventListener('click', async () => {
  const email = document.getElementById('loginEmail').value.trim();
  const password = document.getElementById('loginPassword').value;
  const msg = document.getElementById('msg');
  try{
    const res = await fetch(apiBase + '/api/auth/login', {
      method:'POST', headers:{'Content-Type':'application/json'},
      body: JSON.stringify({email, password})
    });
    const data = await res.json();
    if(res.ok){
      localStorage.setItem('token', data.token);
      msg.textContent = 'Logged in!';
    } else {
      msg.textContent = data.error || 'Login failed';
    }
  }catch(e){
    msg.textContent = 'Network error';
  }
});
