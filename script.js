// ==========================================
// HUGO PINTA – Portfolio JavaScript
// Language switcher, mobile menu, animations
// ==========================================

// ---------- TRANSLATIONS ----------
const translations = {
  fi: {
    'nav.about': 'Tietoa',
    'nav.skills': 'Osaaminen',
    'nav.projects': 'Projektit',
    'nav.background': 'Tausta',
    'nav.contact': 'Yhteystiedot',
    'hero.badge': 'Avoin kesäharjoittelulle 2027',
    'hero.title': 'Hugo Pinta',
    'hero.subtitle': 'Kauppatieteet (Strateginen rahoitus) · Rahoitus & Uudet Teknologiat',
    'hero.description': 'Opiskelen kauppatieteitä LUT-yliopistossa pääaineenani strateginen rahoitus. Yhdistän analyyttisen rahoitusosaamisen, kiinnostuksen uusiin teknologioihin sekä tavoitteellisen joukkueurheilutaustan. Etsin parhaillaan ensi kesäksi harjoittelupaikkaa rahoituksen, analyysin tai liiketoiminnan parista.',
    'hero.cta': 'Ota yhteyttä',
    'hero.cv': 'Lataa CV (PDF)',
    'about.label': 'Koulutus & Profiili',
    'about.title': 'Analyyttinen ote. Strateginen ajattelu.',
    'about.desc': 'Rakennan osaamistani yhdistämällä akateemisen rahoituskoulutuksen, käytännön markkinatuntemuksen ja modernin teknologiatyökalupakin.',
    'about.edu.title': 'LUT-yliopisto',
    'about.edu.subtitle': 'Lappeenrannan–Lahden teknillinen yliopisto',
    'about.edu.detail': 'Kauppatieteiden kandidaatti / maisteri',
    'about.edu.major': 'Pääaine: Strateginen rahoitus',
    'about.interests.title': 'Kiinnostuksen kohteet',
    'about.interests.i1': 'Strateginen rahoitus & arvonmääritys',
    'about.interests.i2': 'Osakesijoittaminen & markkinat',
    'about.interests.i3': 'Data-analytiikka & uudet teknologiat',
    'about.interests.i4': 'Yrittäjyys & liiketoiminnan kehitys',
    'about.goal.title': 'Tavoite kesä 2027',
    'about.goal.body': 'Etsin harjoittelupaikkaa rahoituksen, analyysin tai liiketoiminnan kehityksen parista. Erityisesti varainhoito, yritysrahoitus, konsultointi ja fintech kiinnostavat.',
    'skills.label': 'Osaaminen',
    'skills.title': 'Taidot & Työkalut',
    'skills.desc': 'Yhdistän liiketaloudellisen pohjan teknisiin työkaluihin ja pehmeisiin taitoihin.',
    'skills.cat1.title': 'Rahoitus & Analyysi',
    'skills.cat1.s1': 'Talousmallinnus & Excel',
    'skills.cat1.s2': 'Arvonmääritys (DCF, vertailuanalyysi)',
    'skills.cat1.s3': 'Osakeanalyysi',
    'skills.cat1.s4': 'Makrotalouden analyysi',
    'skills.cat1.s5': 'Strateginen rahoitus',
    'skills.cat2.title': 'Teknologia & Data',
    'skills.cat2.s1': 'Data-analytiikka',
    'skills.cat2.s2': 'Python & Automaatiot',
    'skills.cat2.s3': 'Uudet teknologiat / AI',
    'skills.cat2.s4': 'Git & GitHub',
    'skills.cat2.s5': 'Web-kehitys (HTML/CSS/JS)',
    'skills.cat3.title': 'Tiimityö & Johtajuus',
    'skills.cat3.s1': 'Tiimityö & kommunikaatio',
    'skills.cat3.s2': 'Paineensietokyky',
    'skills.cat3.s3': 'Analyyttinen ongelmanratkaisu',
    'skills.cat3.s4': 'Johtajuus & vastuunotto',
    'skills.cat3.s5': 'Suomi / Englanti / Ruotsi',
    'projects.label': 'Projektit',
    'projects.title': 'Valittuja projekteja',
    'projects.desc': 'Rahoitus-, analyysi- ja teknologiaprojekteja, joissa olen soveltanut osaamistani käytäntöön.',
    'projects.p1.badge': 'Hackathon',
    'projects.p1.title': 'Since AI Hackathon – Lindströmin haaste',
    'projects.p1.desc': 'Osallistuin tiimini kanssa Since AI Hackathon -tapahtumaan, jossa ratkoimme Lindströmin liiketoimintahaasteen. Kehitimme tekoälypohjaisen konseptin intensiivisessä tiimityössä todellisen yrityselämän tarpeisiin.',
    'projects.p1.t2': 'Tiimityö',
    'projects.p1.t3': 'Liiketoimintakonsepti',
    'projects.p2.badge': 'Analyysi',
    'projects.p2.title': 'Osakeanalyysi & arvonmääritys',
    'projects.p2.desc': 'DCF-pohjainen arvonmääritysmalli, jolla analysoidaan julkisesti noteeratun yrityksen fundamentteja, kassavirtoja ja kasvuajureita.',
    'projects.p2.t3': 'Tilinpäätösanalyysi',
    'projects.p3.badge': 'Web-kehitys',
    'projects.p3.title': 'Henkilökohtainen portfolio',
    'projects.p3.desc': 'Moderni, responsiivinen portfoliosivusto kielivalitsimella. Suunniteltu ja rakennettu AI-avusteisella kehitysputkella, julkaistu GitHub Pagesiin.',
    'projects.p3.t3': 'AI-avusteinen kehitys',
    'projects.ghlink': 'Katso GitHubissa',
    'bg.label': 'Tausta & Saavutukset',
    'bg.title': 'Urheilu, sitoutuminen & harrastukset',
    'bg.desc': 'Pitkä kilpaurheilutausta on opettanut pitkäjänteisyyttä, paineensietokykyä ja tiimipelaamista – ominaisuuksia, jotka tuon työelämään.',
    'bg.floorball.title': 'Kilpasalibandy',
    'bg.floorball.team': 'SBS Masku / SBS Wirmo -yhteisjoukkue',
    'bg.floorball.body': 'Vuosien kilpaurheilutausta salibandyssa huipputasolla. Joukkueurheilu on opettanut vastuunottoa, nopeaa päätöksentekoa ja kykyä suoriutua paineen alla.',
    'bg.floorball.a1': '3× SM-hopea',
    'bg.floorball.a1y': '2019, 2022, 2023',
    'bg.other.title': 'Muut harrastukset',
    'bg.other.i1': 'Aktiivinen kuntosaliharjoittelu & monipuolinen urheilu',
    'bg.other.i2': 'Pitkäjänteinen osakesijoittaminen',
    'bg.other.i3': 'Teknologia- ja markkinauutisten seuraaminen',
    'contact.label': 'Yhteystiedot',
    'contact.title': 'Otetaan yhteyttä',
    'contact.desc': 'Etsin aktiivisesti kesäharjoittelupaikkaa 2027. Kerron mielelläni lisää osaamisestani ja motivaatiostani – laita rohkeasti viestiä!',
    'contact.email': 'Sähköposti',
    'footer.text': 'Kauppatieteet, Strateginen rahoitus & Uudet teknologiat',
  },
  en: {
    'nav.about': 'About',
    'nav.skills': 'Skills',
    'nav.projects': 'Projects',
    'nav.background': 'Background',
    'nav.contact': 'Contact',
    'hero.badge': 'Open for Summer Internship 2027',
    'hero.title': 'Hugo Pinta',
    'hero.subtitle': 'Business Administration (Strategic Finance) · Finance & New Technologies',
    'hero.description': 'I study Business Administration at LUT University, majoring in Strategic Finance. I combine analytical financial expertise, a passion for new technologies, and a competitive team sports background. Currently seeking a summer internship in finance, analysis, or business development.',
    'hero.cta': 'Get in touch',
    'hero.cv': 'Download CV (PDF)',
    'about.label': 'Education & Profile',
    'about.title': 'Analytical mindset. Strategic thinking.',
    'about.desc': 'Building my expertise by combining academic finance education, practical market knowledge, and a modern technology toolkit.',
    'about.edu.title': 'LUT University',
    'about.edu.subtitle': 'Lappeenranta–Lahti University of Technology',
    'about.edu.detail': 'B.Sc. / M.Sc. in Business Administration',
    'about.edu.major': 'Major: Strategic Finance',
    'about.interests.title': 'Areas of Interest',
    'about.interests.i1': 'Strategic finance & valuation',
    'about.interests.i2': 'Equity investing & capital markets',
    'about.interests.i3': 'Data analytics & new technologies',
    'about.interests.i4': 'Entrepreneurship & business development',
    'about.goal.title': 'Goal: Summer 2027',
    'about.goal.body': 'Seeking an internship in finance, analysis, or business development. Particularly interested in asset management, corporate finance, consulting, and fintech.',
    'skills.label': 'Skills',
    'skills.title': 'Skills & Tools',
    'skills.desc': 'Combining a business foundation with technical tools and soft skills.',
    'skills.cat1.title': 'Finance & Analysis',
    'skills.cat1.s1': 'Financial Modeling & Excel',
    'skills.cat1.s2': 'Valuation (DCF, Comparable Analysis)',
    'skills.cat1.s3': 'Equity Analysis',
    'skills.cat1.s4': 'Macroeconomic Analysis',
    'skills.cat1.s5': 'Strategic Finance',
    'skills.cat2.title': 'Technology & Data',
    'skills.cat2.s1': 'Data Analytics',
    'skills.cat2.s2': 'Python & Automation',
    'skills.cat2.s3': 'New Technologies / AI',
    'skills.cat2.s4': 'Git & GitHub',
    'skills.cat2.s5': 'Web Development (HTML/CSS/JS)',
    'skills.cat3.title': 'Teamwork & Leadership',
    'skills.cat3.s1': 'Teamwork & Communication',
    'skills.cat3.s2': 'Performing Under Pressure',
    'skills.cat3.s3': 'Analytical Problem Solving',
    'skills.cat3.s4': 'Leadership & Accountability',
    'skills.cat3.s5': 'Finnish / English / Swedish',
    'projects.label': 'Projects',
    'projects.title': 'Selected Projects',
    'projects.desc': 'Finance, analysis, and technology projects where I have applied my skills in practice.',
    'projects.p1.badge': 'Hackathon',
    'projects.p1.title': 'Since AI Hackathon – Lindström Challenge',
    'projects.p1.desc': 'Participated with my team in the Since AI Hackathon, where we tackled a business challenge by Lindström. We developed an AI-powered concept through intensive teamwork to address real-world business needs.',
    'projects.p1.t2': 'Teamwork',
    'projects.p1.t3': 'Business Concept',
    'projects.p2.badge': 'Analysis',
    'projects.p2.title': 'Equity Analysis & Valuation',
    'projects.p2.desc': 'A DCF-based valuation model for analyzing a publicly listed company\'s fundamentals, cash flows, and growth drivers.',
    'projects.p2.t3': 'Financial Statement Analysis',
    'projects.p3.badge': 'Web Development',
    'projects.p3.title': 'Personal Portfolio',
    'projects.p3.desc': 'A modern, responsive portfolio website with language switcher. Designed and built using an AI-assisted development pipeline, deployed to GitHub Pages.',
    'projects.p3.t3': 'AI-Assisted Development',
    'projects.ghlink': 'View on GitHub',
    'bg.label': 'Background & Achievements',
    'bg.title': 'Sports, dedication & hobbies',
    'bg.desc': 'A long competitive sports career has taught me perseverance, composure under pressure, and teamwork – qualities I bring to the workplace.',
    'bg.floorball.title': 'Competitive Floorball',
    'bg.floorball.team': 'SBS Masku / SBS Wirmo combined team',
    'bg.floorball.body': 'Years of competitive floorball at the elite level. Team sports have taught me accountability, quick decision-making, and the ability to perform under pressure.',
    'bg.floorball.a1': '3× Finnish National Silver',
    'bg.floorball.a1y': '2019, 2022, 2023',
    'bg.other.title': 'Other Hobbies',
    'bg.other.i1': 'Active gym training & versatile sports',
    'bg.other.i2': 'Long-term equity investing',
    'bg.other.i3': 'Following technology & market news',
    'contact.label': 'Contact',
    'contact.title': 'Let\'s connect',
    'contact.desc': 'Actively seeking a summer internship for 2027. Happy to tell you more about my skills and motivation – don\'t hesitate to reach out!',
    'contact.email': 'Email',
    'footer.text': 'Business Administration, Strategic Finance & New Technologies',
  }
};

let currentLang = localStorage.getItem('lang') || 'fi';

function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('lang', lang);

  // Update HTML lang attribute
  document.documentElement.lang = lang;

  // Update all translated elements
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang] && translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });

  // Update language toggle visual
  document.querySelectorAll('.lang-option').forEach(opt => {
    opt.classList.toggle('active', opt.getAttribute('data-lang') === lang);
  });
}

// ---------- LANGUAGE TOGGLE ----------
const langToggle = document.getElementById('lang-toggle');
if (langToggle) {
  langToggle.addEventListener('click', () => {
    const newLang = currentLang === 'fi' ? 'en' : 'fi';
    setLanguage(newLang);
  });
}

// Initialize language on load
setLanguage(currentLang);

// ---------- MOBILE MENU ----------
const mobileToggle = document.getElementById('mobile-toggle');
const navLinks = document.getElementById('nav-links');

if (mobileToggle && navLinks) {
  mobileToggle.addEventListener('click', () => {
    mobileToggle.classList.toggle('open');
    navLinks.classList.toggle('open');
    // Prevent body scroll when menu is open
    document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
  });

  // Close mobile menu when clicking a link
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileToggle.classList.remove('open');
      navLinks.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
}

// ---------- NAVBAR SCROLL EFFECT ----------
const navbar = document.getElementById('navbar');
let lastScrollY = 0;

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;

  // Add "scrolled" class after 50px
  if (scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  lastScrollY = scrollY;
}, { passive: true });

// ---------- FADE IN ON SCROLL ----------
function initFadeIn() {
  // Add fade-in class to animated elements
  const targets = document.querySelectorAll('.info-card, .skill-category, .project-card, .bg-card, .contact-card, .section-header');
  targets.forEach(el => el.classList.add('fade-in'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  });

  targets.forEach(el => observer.observe(el));
}

// ---------- SMOOTH SCROLL FOR ANCHOR LINKS ----------
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = navbar.offsetHeight + 16;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ---------- INIT ----------
document.addEventListener('DOMContentLoaded', () => {
  initFadeIn();
});
