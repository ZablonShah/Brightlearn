// dashboard.js - student dashboard simulation
document.addEventListener('DOMContentLoaded', ()=>{
  const user = JSON.parse(localStorage.getItem('bright_user')||'null');
  if(!user){
    // redirect to login if not logged in
    // For demo, allow viewing but prompt login for enrolling
    // location.href = 'login.html';
  } else {
    const nameEl = document.getElementById('dashboard-name');
    if(nameEl) nameEl.textContent = user.name || user.email;
  }
  renderEnrolled();
});

function renderEnrolled(){
  const out = document.getElementById('enrolled-list');
  if(!out) return;
  const enrolled = JSON.parse(localStorage.getItem('bright_enrolled')||'[]');
  if(enrolled.length===0){
    out.innerHTML = '<p class="muted">You have not enrolled in any courses yet. Browse <a href="courses.html">courses</a>.</p>';
    return;
  }

  // course lookup using COURSES global (from courses.js)
  out.innerHTML = '';
  enrolled.forEach(id=>{
    const c = (typeof COURSES !== 'undefined') ? COURSES.find(x=>x.id===id) : null;
    const title = c ? c.title : id;
    const el = document.createElement('div'); el.className='card';
    el.style.marginBottom = '12px';
    el.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center">
        <div>
          <h4 style="margin:0">${title}</h4>
          <p class="muted" style="margin:6px 0 0">${c? (c.length + ' • ' + c.level) : ''}</p>
        </div>
        <div style="width:140px;text-align:right">
          <div style="font-size:13px;color:var(--muted)">Progress</div>
          <div style="height:10px;background:#eef2ff;border-radius:8px;overflow:hidden;margin-top:6px">
            <div style="width:${Math.floor(Math.random()*80)+10}%;height:100%;background:linear-gradient(90deg,var(--accent),var(--accent-2))"></div>
          </div>
        </div>
      </div>
    `;
    out.appendChild(el);
  });
}
