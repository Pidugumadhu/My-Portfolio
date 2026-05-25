 const projects = [
  {title: 'Project One', desc: 'A short description.', demo: '#', code: '#'},
  {title: 'Project Two', desc: 'A short description.', demo: '#', code: '#'},
  {title: 'Project Three', desc: 'A short description.', demo: '#', code: '#'}
];

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('year').textContent = new Date().getFullYear();
  renderProjects();
  setupNavToggle();
  setupThemeToggle();
  setupContactForm();
});

function renderProjects(){
  const grid = document.getElementById('projectsGrid');
  const tpl = document.getElementById('projectCardTpl');
  projects.forEach(p => {
    const node = tpl.content.cloneNode(true);
    node.querySelector('img').src = 'assets/images/default.png'; // use a real image
    node.querySelector('.card-title').textContent = p.title;
    node.querySelector('.card-desc').textContent = p.desc;
    const links = node.querySelectorAll('.card-actions a');
    links[0].href = p.demo;
    links[1].href = p.code;
    grid.appendChild(node);
  });
}

function setupNavToggle(){
  const nav = document.getElementById('mainNav');
  const btn = document.getElementById('navToggle');
  btn.addEventListener('click', () => {
    const visible = nav.style.display === 'flex';
    nav.style.display = visible ? 'none' : 'flex';
  });
}

function setupThemeToggle(){
  const btn = document.getElementById('themeToggle');
  btn.addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    if(isDark){
      document.documentElement.removeAttribute('data-theme');
      btn.textContent = '🌙';
    } else {
      document.documentElement.setAttribute('data-theme','dark');
      btn.textContent = '☀️';
    }
  });
}

function setupContactForm(){
  const form = document.getElementById('contactForm');
  if(!form){
    console.error("Contact form not found!");
    return;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);

    if(!data.get('name') || !data.get('email') || !data.get('message')){
      alert('Please fill out all fields.');
      return;
    }

    alert('Thanks! This demo form does not send messages — implement a backend or email service to handle submissions.');
    form.reset();
  });
}
