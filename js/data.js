const DATA = {
  personal: {
    name_en: "Saher Ehab Ahmed Marzouk", name_ar: "ساهر إيهاب أحمد مرزوق",
    titles_en: ["Communications Engineer", "Cybersecurity Specialist", "Programmer"],
    titles_ar: ["مهندس اتصالات وشبكات", "خبير أمن سيبراني", "مبرمج"],
    bio_en: "An Electronics and Communications Engineering student, combining academic excellence with hands-on experience gained through specialized courses. I possess a strong background in Networking and Cybersecurity, along with advanced programming skills in C, C++, Python, and JavaScript. This enables me to effectively bridge the gap between engineering systems and software development.",
    bio_ar: "طالب هندسة إلكترونيات واتصالات، أجمع بين التميز الأكاديمي والخبرة العملية المكتسبة من خلال دورات متخصصة. أمتلك خلفية قوية في مجال الشبكات والأمن السيبراني، بالإضافة إلى مهارات برمجة متقدمة في لغات C وC++ وPython وJavaScript.",
    cv_link: "https://drive.google.com/your-cv-link" 
  },
  skills: [
    { name: "Networking", icon: "fas fa-network-wired", color: "#00c6ff" },
    { name: "CCNA", icon: "fas fa-certificate", color: "#0070ad" },
    { name: "Cybersecurity", icon: "fas fa-shield-alt", color: "#ff0070" },
    { name: "Linux Admin", icon: "fab fa-linux", color: "#f1c40f" },
    { name: "Python", icon: "fab fa-python", color: "#2ecc71" },
    { name: "Arduino", icon: "devicon-arduino-plain", color: "#00979D" },
    { name: "JavaScript", icon: "devicon-javascript-plain", color: "#F7DF1E" },
    { name: "C++", icon: "devicon-cplusplus-plain", color: "#00599C" },
    { name: "C Language", icon: "devicon-c-plain", color: "#A8B9CC" }
  ],
  tools: [
    { name: "ChatGPT", icon: "fas fa-robot", color: "#10a37f" },
    { name: "Gemini", icon: "fas fa-star", color: "#4285F4" },
    { name: "VS Code", icon: "devicon-vscode-plain", color: "#007acc" },
    { name: "GitHub", icon: "fab fa-github", color: "#ffffff" },
    { name: "NetlookLM", icon: "fas fa-brain", color: "#ff9900" },
    { name: "Cisco Packet Tracer", icon: "fas fa-network-wired", color: "#0070ad" }
  ],
  projects: [
    { title: "Enterprise Network", desc: "Cisco Packet Tracer.", tags: ["Cisco"], link: "https://drive.google.com/drive/folders/1OcdGFifuDLqsHVPSS6VcMj86ROtofRST?usp=sharing" }
  ],
  certs: [
    { name: "CCNA and AI Enterprise", org: "Cisco", date: "2026", link: "https://drive.google.com/drive/folders/12emPtzjHLj2uGypKSF-hb5oZ-FWRh6f4?usp=sharing" }
  ],
  lang: {
    en: { 
        nav_about: "About Me", nav_skills: "Skills", nav_tools: "Tools", nav_projects: "Projects", nav_contact: "Contact", nav_certs: "Certificates", 
        hero_welcome: "HELLO, I'M", btn_cv: "Download CV", stat_proj: "Projects", stat_cert: "Certificates", btn_proj: "View Projects", btn_certs: "Certificates",
        lbl_email: "Email:", lbl_whatsapp: "WhatsApp:", lbl_chat: "Chat directly", btn_send: "Send Message 🚀", rights: "All Rights Reserved",
        ph_name: "Name", ph_email: "Email", ph_msg: "Message"
    },
    ar: { 
        nav_about: "نبذة عني", nav_skills: "المهارات", nav_tools: "الأدوات", nav_projects: "المشاريع", nav_contact: "تواصل معي", nav_certs: "الشهادات", 
        hero_welcome: "أهلاً، أنا", btn_cv: "تحميل الـ CV", stat_proj: "مشروع", stat_cert: "شهادة", btn_proj: "عرض المشاريع", btn_certs: "الشهادات",
        lbl_email: "البريد:", lbl_whatsapp: "واتساب:", lbl_chat: "تحدث معي مباشرة", btn_send: "إرسال الرسالة 🚀", rights: "جميع الحقوق محفوظة",
        ph_name: "الاسم", ph_email: "البريد الإلكتروني", ph_msg: "الرسالة"
    }
  }
};