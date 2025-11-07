// auth.js - mock signup/login handlers
document.addEventListener('DOMContentLoaded', ()=>{
  const signupForm = document.getElementById('signup-form');
  if(signupForm) signupForm.addEventListener('submit', signup);

  const loginForm = document.getElementById('login-form');
  if(loginForm) loginForm.addEventListener('submit', login);

  const logoutBtn = document.getElementById('logout-btn');
  if(logoutBtn) logoutBtn.addEventListener('click', logout);

  // show user name if logged in
  const user = JSON.parse(localStorage.getItem('bright_user')||'null');
  const userDisplay = document.getElementById('user-display');
  if(user && userDisplay){ userDisplay.textContent = user.name || user.email; }
});

function signup(e){
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const pw = document.getElementById('password').value;
  if(!email || !pw){ alert('Please provide email and password'); return; }
  const user = {name: name || 'Student', email};
  localStorage.setItem('bright_user', JSON.stringify(user));
  alert('Signup successful — welcome, ' + user.name);
  location.href = 'dashboard.html';
}

function login(e){
  e.preventDefault();
  const email = document.getElementById('email').value.trim();
  const pw = document.getElementById('password').value;
  if(!email || !pw){ alert('Enter email and password'); return; }
  // mock check — accept any credentials
  const user = {name: email.split('@')[0], email};
  localStorage.setItem('bright_user', JSON.stringify(user));
  alert('Login successful — welcome back, ' + user.name);
  location.href = 'dashboard.html';
}

function logout(e){
  e.preventDefault();
  localStorage.removeItem('bright_user');
  alert('Logged out');
  location.href = 'index.html';
}
