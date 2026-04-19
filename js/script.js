/* ==========================================================================
   Firebase Configuration (Fatma's Real Keys)
   ========================================================================== */
const firebaseConfig = {
  apiKey: "AIzaSyAZvvJOO9pZUODb4v9MMbYsxhk-64Ai7Vc",
  authDomain: "fatma-portfolio.firebaseapp.com",
  projectId: "fatma-portfolio",
  storageBucket: "fatma-portfolio.firebasestorage.app",
  messagingSenderId: "611447591534",
  appId: "1:611447591534:web:b17ef5b85692885c964c7f",
  measurementId: "G-57NCH1TCSQ"
};

// Initialize Firebase
const app = firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

/* ==========================================================================
   State Management
   ========================================================================== */
let currentLang = localStorage.getItem('site_lang') || 'en';
let currentTheme = localStorage.getItem('site_theme') || 'dark';

const htmlElement = document.documentElement;
const langToggleBtn = document.getElementById('langToggle');
const themeToggleBtn = document.getElementById('themeToggle');
const sunIcon = document.querySelector('.sun-icon');
const moonIcon = document.querySelector('.moon-icon');

function init() {
    document.getElementById('year').textContent = new Date().getFullYear();
    setLanguage(currentLang);
    setTheme(currentTheme);
    loadProjects();
    loadReviews();
    setupIntersectionObservers();
    setupChatbot();
}

/* ==========================================================================
   Translations
   ========================================================================== */
const translations = {
    en: {
        nav_home: "Home", nav_about: "About", nav_services: "Services", nav_projects: "Projects", nav_testimonials: "Reviews", nav_contact: "Contact",
        hero_pill: "WordPress Developer | Digital Marketing Specialist",
        hero_title: "Building Beautiful <span>WordPress Websites</span> That Attract, Engage, and Convert",
        hero_subtitle: "I create modern, fast, and user-friendly WordPress websites designed to help your business grow and stand out in the digital world.",
        hero_cta1: "View My Work", hero_cta2: "Start Your Project",
        about_heading: "About Me", about_text: "I am a passionate WordPress developer with a strong background in digital marketing and content creation.",
        services_heading: "My Services", projects_heading: "Featured Projects", projects_subtitle: "A showcase of my recent WordPress websites and creative design work.", testimonials_heading: "What Clients Say", contact_heading: "Let’s Build Something Amazing Together",
        filter_all: "All", filter_wp: "WordPress Websites", filter_other: "Other Projects",
        chat_status: "Online", chat_ph: "Type a message...", chat_q1: "Pricing & Value", chat_q2: "Your Services", chat_q3: "Hire Fatma"
    },
    ar: {
        nav_home: "الرئيسية", nav_about: "نبذة عني", nav_services: "خدماتي", nav_projects: "مشاريعي", nav_testimonials: "الآراء", nav_contact: "تواصل معي",
        hero_pill: "مطور ووردبريس | أخصائي تسويق رقمي",
        hero_title: "بناء <span>مواقع ووردبريس</span> جذابة وتفاعلية تحول الزوار إلى عملاء",
        hero_subtitle: "أقوم بإنشاء مواقع ووردبريس حديثة وسريعة وسهلة الاستخدام مصممة لمساعدة عملك على النمو والتميز في العالم الرقمي.",
        hero_cta1: "شاهد أعمالي", hero_cta2: "ابدأ مشروعك",
        about_heading: "نبذة عني", about_text: "أنا مطور ووردبريس شغوف بخلفية قوية في التسويق الرقمي وإنشاء المحتوى.",
        services_heading: "خدماتي", projects_heading: "أبرز المشاريع", projects_subtitle: "عرض لأحدث المواقع التي قمت ببنائها باستخدام ووردبريس بالإضافة إلى مشاريعي الإبداعية الأخرى.", testimonials_heading: "ماذا يقول العملاء", contact_heading: "لنقم ببناء شيء مذهل معاً",
        filter_all: "الكل", filter_wp: "مواقع ووردبريس", filter_other: "مشاريع أخرى",
        chat_status: "نشط الآن", chat_ph: "اكتب رسالة...", chat_q1: "الأسعار والقيمة", chat_q2: "خدمات فاطمة", chat_q3: "توظيف فاطمة"
    }
};

/* ==========================================================================
   Theme & Language Functions
   ========================================================================== */
function setTheme(theme) {
    htmlElement.setAttribute('data-theme', theme);
    localStorage.setItem('site_theme', theme);
    sunIcon.style.display = theme === 'dark' ? 'block' : 'none';
    moonIcon.style.display = theme === 'dark' ? 'none' : 'block';
}
themeToggleBtn.addEventListener('click', () => setTheme(currentTheme === 'dark' ? 'light' : 'dark'));

function setLanguage(lang) {
    localStorage.setItem('site_lang', lang);
    htmlElement.setAttribute('lang', lang);
    htmlElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang][key]) el.innerHTML = translations[lang][key];
    });
    document.querySelectorAll('[data-i18n-ph]').forEach(el => {
        const key = el.getAttribute('data-i18n-ph');
        if (translations[lang][key]) el.setAttribute('placeholder', translations[lang][key]);
    });
}
langToggleBtn.addEventListener('click', () => { currentLang = currentLang === 'en' ? 'ar' : 'en'; setLanguage(currentLang); });

/* ==========================================================================
   Projects Management (Firebase Firestore)
   ========================================================================== */
function loadProjects() {
    // Initial Projects Sync (One-time or if empty)
    syncDefaultProjects();

    db.collection("projects").orderBy("createdAt", "desc").onSnapshot((snapshot) => {
        const projects = [];
        snapshot.forEach(doc => projects.push({id: doc.id, ...doc.data()}));
        renderProjects(projects);
        setupProjectFilters(projects);
    });
}

function syncDefaultProjects() {
    const defaultProjects = [
        {
            title: "Fatma Rabea Portfolio V1",
            desc: "My initial portfolio website built with modern design principles and optimized for performance.",
            image: "wp_portfolio_image_1776635045081.png",
            link: "https://fatmaana.netlify.app/",
            category: "WordPress",
            createdAt: firebase.firestore.Timestamp.now()
        },
        {
            title: "NurseLearn Platform",
            desc: "An educational platform designed for nursing students to manage graduation projects and resources.",
            image: "nurse_learn_image_1776635062252.png",
            link: "https://nurselearn1.netlify.app/",
            category: "WordPress",
            createdAt: firebase.firestore.Timestamp.now()
        },
        {
            title: "Fatma Customer Support",
            desc: "A streamlined portal for managing customer relationships and support requests efficiently.",
            image: "https://images.unsplash.com/photo-1556745753-b2904692b3cd?q=80&w=800&auto=format&fit=crop",
            link: "https://fatmacustomer.netlify.app/",
            category: "WordPress",
            createdAt: firebase.firestore.Timestamp.now()
        },
        {
            title: "LearnWithMe Hub",
            desc: "A comprehensive learning hub for graduates to enhance their digital skills and career growth.",
            image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?q=80&w=800&auto=format&fit=crop",
            link: "http://learnwithme.42web.io/",
            category: "WordPress",
            createdAt: firebase.firestore.Timestamp.now()
        },
        {
            title: "Wedding Invitation Design",
            desc: "Bespoke digital invitation design with elegant aesthetics and modern typography.",
            image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=800&auto=format&fit=crop",
            link: "https://canva.link/8vnnlluoys6nh3b",
            category: "Other",
            createdAt: firebase.firestore.Timestamp.now()
        },
        {
            title: "Nursing Care Video",
            desc: "Educational video production focusing on nursing care techniques and professional standards.",
            image: "https://images.unsplash.com/photo-1576091160550-2173bdd9962a?q=80&w=800&auto=format&fit=crop",
            link: "https://canva.link/pskodg7m15m2uec",
            category: "Other",
            createdAt: firebase.firestore.Timestamp.now()
        },
        {
            title: "Elderly Care Support",
            desc: "A heartfelt video project focusing on the importance and methods of compassionate elderly care.",
            image: "https://images.unsplash.com/photo-1581578731522-aa796ca87648?q=80&w=800&auto=format&fit=crop",
            link: "#",
            category: "Other",
            createdAt: firebase.firestore.Timestamp.now()
        },
        {
            title: "Child Care & Upbringing",
            desc: "Educational content focused on nurturing child development and positive upbringing strategies.",
            image: "https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?q=80&w=800&auto=format&fit=crop",
            link: "#",
            category: "Other",
            createdAt: firebase.firestore.Timestamp.now()
        }
    ];

    // Check if projects already exist to avoid duplicates
    db.collection("projects").get().then((querySnapshot) => {
        if (querySnapshot.empty) {
            defaultProjects.forEach(proj => db.collection("projects").add(proj));
        }
    });
}

function renderProjects(projects) {
    const container = document.getElementById('projectsContainer');
    if (!container) return;
    if (projects.length === 0) {
        container.innerHTML = `<p class="text-center w-full" style="grid-column: 1/-1;">${currentLang === 'ar' ? 'لا توجد مشاريع حالياً.' : 'No projects available yet.'}</p>`;
        return;
    }
    
    // Sort logic: "WordPress" first, then "Other", ensuring last two are in "Other"
    // (Firebase handles sorting by date, but we can do extra logic if needed)
    
    container.innerHTML = '';
    projects.forEach(proj => {
        const div = document.createElement('div');
        div.className = `project-card glass fade-up visible ${proj.category}`;
        div.innerHTML = `
            <div class="project-img-container">
                <img src="${proj.image}" alt="${proj.title}" class="project-img" onerror="this.src='https://images.unsplash.com/photo-1547658719-da2b51169166?q=80&w=600&auto=format&fit=crop'">
                <div class="project-overlay">
                    <a href="${proj.link}" class="btn btn-primary" target="_blank">${currentLang === 'ar' ? 'مشاهدة المشروع' : 'View Project'}</a>
                </div>
            </div>
            <div class="project-info">
                <span class="project-category">${proj.category === 'WordPress' ? (currentLang === 'ar' ? 'موقع ووردبريس' : 'WordPress Website') : (currentLang === 'ar' ? 'مشروع آخر' : 'Other Project')}</span>
                <h3>${proj.title}</h3>
                <p>${proj.desc}</p>
            </div>`;
        container.appendChild(div);
    });
}

function setupProjectFilters(allProjects) {
    const filters = document.querySelectorAll('.filter-btn');
    filters.forEach(btn => {
        btn.onclick = () => {
            filters.forEach(f => f.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.getAttribute('data-filter');
            const filtered = filter === 'all' ? allProjects : allProjects.filter(p => p.category === filter);
            renderProjects(filtered);
        };
    });
}

/* ==========================================================================
   Testimonials (Firebase Firestore)
   ========================================================================== */
function loadReviews() {
    db.collection("reviews").orderBy("createdAt", "desc").onSnapshot((snapshot) => {
        const reviews = [];
        snapshot.forEach(doc => reviews.push(doc.data()));
        const container = document.getElementById('testimonialsContainer');
        if (!container) return;
        container.innerHTML = reviews.length === 0 ? '<p>No reviews yet.</p>' : '';
        reviews.forEach(review => {
            const div = document.createElement('div');
            div.className = 'testimonial-card glass fade-up visible';
            div.innerHTML = `<div class="stars">★`.repeat(review.rating) + `☆`.repeat(5-review.rating) + `</div><p>"${review.text}"</p><p><strong>- ${review.name}</strong></p>`;
            container.appendChild(div);
        });
    });
}

/* ==========================================================================
   AI Chatbot Logic (Interactive & Persuasive)
   ========================================================================== */
function setupChatbot() {
    const chatToggleBtn = document.getElementById('chatToggleBtn');
    const chatCloseBtn = document.getElementById('chatCloseBtn');
    const chatInterface = document.getElementById('chatInterface');
    const chatInput = document.getElementById('chatInput');
    const chatSendBtn = document.getElementById('chatSendBtn');
    const chatBody = document.getElementById('chatBody');
    const quickReplies = document.querySelectorAll('.chat-chip');

    if (!chatInterface) return;

    // Toggle Chat
    const toggleChat = () => {
        const isVisible = chatInterface.style.display === 'flex';
        chatInterface.style.display = isVisible ? 'none' : 'flex';
        if (!isVisible && chatBody.children.length === 0) {
            sendBotMessage(getWelcomeMessage());
        }
    };

    chatToggleBtn?.addEventListener('click', toggleChat);
    chatCloseBtn?.addEventListener('click', () => { chatInterface.style.display = 'none'; });

    // Auto-open after 2 seconds
    setTimeout(() => {
        if (chatInterface.style.display !== 'flex') {
            toggleChat();
        }
    }, 2000);

    // Send Message
    const handleSend = () => {
        const text = chatInput.value.trim();
        if (!text) return;
        appendMessage('user', text);
        chatInput.value = '';
        processAIResponse(text);
    };

    chatSendBtn?.addEventListener('click', handleSend);
    chatInput?.addEventListener('keypress', (e) => { if (e.key === 'Enter') handleSend(); });

    // Quick Replies
    quickReplies.forEach(chip => {
        chip.addEventListener('click', () => {
            const msg = chip.textContent;
            appendMessage('user', msg);
            processAIResponse(chip.getAttribute('data-msg'));
        });
    });
}

function appendMessage(role, text) {
    const chatBody = document.getElementById('chatBody');
    if (!chatBody) return;
    const div = document.createElement('div');
    div.className = `chat-message ${role}`;
    div.innerHTML = text;
    chatBody.appendChild(div);
    chatBody.scrollTop = chatBody.scrollHeight;
}

function sendBotMessage(text) {
    setTimeout(() => {
        appendMessage('bot', text);
    }, 600);
}

function getWelcomeMessage() {
    return currentLang === 'ar' 
        ? "مرحباً! أنا مساعد فاطمة الذكي. كيف يمكنني مساعدتك في مشروع الووردبريس القادم الخاص بك اليوم؟ ✨"
        : "Hi there! I'm Fatma's AI assistant. How can I help you with your next WordPress project today? ✨";
}

function processAIResponse(input) {
    const lowerInput = input.toLowerCase();
    let response = "";

    if (currentLang === 'ar') {
        if (lowerInput.includes('pricing') || lowerInput.includes('سعر') || lowerInput.includes('تكلفة')) {
            response = "فاطمة تقدم باقات متنوعة تناسب احتياجاتك. هل تبحث عن متجر إلكتروني أم موقع تعريفي لخدماتك؟";
        } else if (lowerInput.includes('services') || lowerInput.includes('خدمات')) {
            response = "فاطمة متخصصة في تصميم مواقع الووردبريس، تحسين السرعة (SEO)، وإنشاء المتاجر الإلكترونية الاحترافية.";
        } else if (lowerInput.includes('contact') || lowerInput.includes('تواصل') || lowerInput.includes('توظيف')) {
            response = "يمكنك مراسلة فاطمة مباشرة عبر البريد الإلكتروني: fatmaana4444@gmail.com أو ملء نموذج التواصل أسفله!";
        } else {
            response = "أنا هنا للمساعدة! هل تود معرفة المزيد عن أعمال فاطمة السابقة في الووردبريس؟";
        }
    } else {
        if (lowerInput.includes('pricing') || lowerInput.includes('cost') || lowerInput.includes('price')) {
            response = "Fatma offers competitive pricing models. Are you looking for a simple portfolio or a full WooCommerce store?";
        } else if (lowerInput.includes('services') || lowerInput.includes('what do you do')) {
            response = "Fatma specializes in Custom WordPress Design, Speed Optimization, and E-commerce scaling.";
        } else if (lowerInput.includes('contact') || lowerInput.includes('hire')) {
            response = "You can reach Fatma at fatmaana4444@gmail.com. She usually responds within a few hours!";
        } else {
            response = "That sounds interesting! Fatma has helped many businesses grow with WordPress. Would you like to see her process?";
        }
    }
    sendBotMessage(response);
}



function setupIntersectionObservers() {
    const fadeElements = document.querySelectorAll('.fade-up, .fade-in, .scale-in');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('visible'); });
    }, { threshold: 0.1 });
    fadeElements.forEach(el => observer.observe(el));
}

document.addEventListener('DOMContentLoaded', init);
