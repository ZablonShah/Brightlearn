// blog.js - sample blog posts loader
const POSTS = [
  {id:'p1',title:'How to get started with web development',summary:'A practical 6-step guide to start building web apps',date:'2025-06-01',thumb:'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=60'},
  {id:'p2',title:'Design thinking for student projects',summary:'Structure your team projects with design thinking methodologies',date:'2025-07-15',thumb:'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=60'}
];

function renderBlogList(containerId){
  const ct = document.getElementById(containerId); if(!ct) return;
  ct.innerHTML = '';
  POSTS.forEach(p=>{
    const el = document.createElement('div'); el.className='card';
    el.style.marginBottom='12px';
    el.innerHTML = `
      <img src="${p.thumb}" alt="${p.title}" style="width:100%;height:180px;object-fit:cover;border-radius:8px">
      <h3 style="margin:10px 0 6px">${p.title}</h3>
      <div class="muted" style="font-size:0.9rem">${p.date}</div>
      <p class="muted" style="margin-top:8px">${p.summary}</p>
      <a href="blog-post.html?id=${p.id}" class="btn btn-primary" style="margin-top:8px;display:inline-block">Read</a>
    `;
    ct.appendChild(el);
  });
}

function getPostById(id){ return POSTS.find(p=>p.id===id); }
