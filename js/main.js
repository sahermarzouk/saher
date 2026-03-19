(function() { emailjs.init("JDD06ftoZFm3hWTRV"); })();

document.getElementById('contact-form').addEventListener('submit', function(event) {
    event.preventDefault();
    const btn = event.target.querySelector('button');
    const originalText = btn.textContent;
    btn.textContent = currentLang === 'en' ? 'Sending... ⏳' : 'جاري الإرسال... ⏳';
    
    emailjs.sendForm('service_1qx75yh', 'template_hiwvkgg', this)
        .then(function() {
            alert(currentLang === 'en' ? 'Message Sent! 😀' : 'تم الإرسال بنجاح! 😀');
            btn.textContent = originalText;
            document.getElementById('contact-form').reset();
        }, function(error) {
            alert(currentLang === 'en' ? 'Failed to send ☹️' : 'فشل الإرسال ☹️');
            btn.textContent = originalText;
        });
});

let currentLang = 'en';
const typewriter = document.getElementById('typewriter');
let tIdx = 0; let charIdx = 0; let isDeleting = false;

function typeEffect() {
    const titles = currentLang === 'en' ? DATA.personal.titles_en : DATA.personal.titles_ar;
    const currentTitle = titles[tIdx];
    if (isDeleting) { typewriter.textContent = currentTitle.substring(0, charIdx--); } 
    else { typewriter.textContent = currentTitle.substring(0, charIdx++); }
    let speed = isDeleting ? 50 : 150;
    if (!isDeleting && charIdx > currentTitle.length) { isDeleting = true; speed = 2000; } 
    else if (isDeleting && charIdx < 0) { isDeleting = false; tIdx = (tIdx + 1) % titles.length; speed = 500; }
    setTimeout(typeEffect, speed);
}

const themeBtn = document.getElementById('themeBtn');
themeBtn.onclick = () => {
    document.body.classList.toggle('light-mode');
    themeBtn.innerHTML = document.body.classList.contains('light-mode') ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
};

const langBtn = document.getElementById('langBtn');
langBtn.onclick = () => {
    currentLang = currentLang === 'en' ? 'ar' : 'en';
    langBtn.textContent = currentLang === 'en' ? 'عربي' : 'English';
    render();
};

const menuBtn = document.getElementById('menuToggle');
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('overlay');
const navItems = document.querySelectorAll('.nav-item');

function toggleMenu() {
    sidebar.classList.toggle('active');
    overlay.classList.toggle('active');
    const icon = menuBtn.querySelector('i');
    if(sidebar.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
}

menuBtn.addEventListener('click', toggleMenu);
overlay.addEventListener('click', toggleMenu);

navItems.forEach(item => {
    item.addEventListener('click', toggleMenu);
});

function render() {
  const t = DATA.lang[currentLang];
  document.body.className = currentLang === 'ar' ? 'rtl' : '';
  if(document.body.classList.contains('light-mode')) document.body.classList.add('light-mode'); 

  document.querySelectorAll('[data-i18n]').forEach(el => el.textContent = t[el.getAttribute('data-i18n')]);
  document.getElementById('from_name').placeholder = t.ph_name;
  document.getElementById('email_id').placeholder = t.ph_email;
  document.getElementById('message').placeholder = t.ph_msg;
  document.getElementById('heroName').textContent = currentLang === 'en' ? DATA.personal.name_en : DATA.personal.name_ar;
  document.getElementById('detailedBio').innerHTML = currentLang === 'en' ? DATA.personal.bio_en : DATA.personal.bio_ar; 
  document.getElementById('heroCV').href = DATA.personal.cv_link;

  const renderCard = (item, type) => {
      if (type === 'skill' || type === 'tool') {
         return `<div class="tech-card" style="text-align:center; border-bottom: 4px solid ${item.color};">
                       <i class="${item.icon} tech-icon" style="color: ${item.color}; text-shadow: 0 0 15px ${item.color}66;"></i>
                       <div class="tech-title">${item.name}</div>
                    </div>`;
      }
      if (type === 'project') {
         return `<a href="${item.link}" target="_blank" class="tech-card">
                       <div class="tech-title">${item.title}</div>
                       <p style="color:var(--text-muted); font-size:0.95rem;">${item.desc}</p>
                       <div class="card-tags">${item.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}</div>
                    </a>`;
      }
      if (type === 'cert') {
         return `<a href="${item.link}" target="_blank" class="tech-card">
                       <i class="fas fa-award tech-icon" style="color:#f1c40f;"></i>
                       <div class="tech-title">${item.name}</div>
                       <p style="color:var(--text-muted);">${item.org} - ${item.date}</p>
                    </a>`;
      }
  };

  document.getElementById('skillsGrid').innerHTML = DATA.skills.map(i => renderCard(i, 'skill')).join('');
  document.getElementById('toolsGrid').innerHTML = DATA.tools.map(i => renderCard(i, 'tool')).join('');
  document.getElementById('projectsGrid').innerHTML = DATA.projects.map(i => renderCard(i, 'project')).join('');
  document.getElementById('certsGrid').innerHTML = DATA.certs.map(i => renderCard(i, 'cert')).join('');
}

render();
typeEffect();