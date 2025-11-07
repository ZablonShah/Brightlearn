// contact.js - mock contact form
document.addEventListener('DOMContentLoaded', ()=>{
  const form = document.getElementById('contact-form');
  if(form) form.addEventListener('submit', handleContact);
});

function handleContact(e){
  e.preventDefault();
  const name = document.getElementById('c-name').value.trim();
  const email = document.getElementById('c-email').value.trim();
  const msg = document.getElementById('c-message').value.trim();
  if(!name || !email || !msg){ alert('Please complete all fields'); return; }
  // For demo, we'll store messages in localStorage
  const messages = JSON.parse(localStorage.getItem('bright_messages')||'[]');
  messages.push({name,email,msg,at:new Date().toISOString()});
  localStorage.setItem('bright_messages', JSON.stringify(messages));
  alert('Message sent — we will get back to you shortly');
  e.target.reset();
}
