/* ==========================================================================
   Hugo Pinta – Kevyt JavaScript (kielivalitsin & mobiilivalikko)
   ========================================================================== */

const translations = {
  fi: {
    'nav.projects': 'Projektit',
    'nav.background': 'Tausta',
    'nav.contact': 'Yhteystiedot',
    'nav.menu': 'Valikko',

    'hero.subtitle': 'Kauppatieteet (Strateginen rahoitus) | Rahoitus & Uudet Teknologiat',
    'hero.lead': 'Opiskelen kauppatieteitä LUT-yliopistossa pääaineenani strateginen rahoitus. Keskityn opinnoissani ja vapaa-ajallani rahoitusanalyysiin, arvonmääritykseen sekä uusien teknologioiden hyödyntämiseen liiketoiminnassa. Etsin parhaillaan ensi kesäksi harjoittelupaikkaa rahoituksen tai liiketoiminnan kehityksen parista.',
    'hero.ctaContact': 'Ota yhteyttä',
    'hero.ctaCv': 'Lataa CV (PDF)',

    'edu.heading': 'Koulutus & Osaaminen',
    'edu.schoolLabel': 'Koulutus',
    'edu.institution': 'LUT-yliopisto',
    'edu.fullName': 'Lappeenrannan–Lahden teknillinen yliopisto',
    'edu.degree': 'Kauppatieteet – pääaineena Strateginen rahoitus',

    'skills.label': 'Keskeinen osaaminen',
    'skills.s1': 'Talousmallinnus & Excel',
    'skills.s2': 'Osakeanalyysi & Arvonmääritys',
    'skills.s3': 'Data-analytiikka',
    'skills.s4': 'Uudet teknologiat',

    'projects.heading': 'Projektit',
    'projects.intro': 'Valikoituja rahoitus-, analyysi- ja teknologiaprojekteja.',
    'projects.toolsLabel': 'Työkalut:',
    'projects.p1.meta': 'Hackathon · Yrityshaaste',
    'projects.p1.title': 'Since AI Hackathon – Lindströmin haaste',
    'projects.p1.desc': 'Tiimityönä toteutettu tekoälypohjainen konsepti ja liiketoimintaratkaisu tekstiilipalvelu- ja kiertotalousyritys Lindströmin haasteeseen.',
    'projects.p1.tools': 'Tekoälyratkaisut, Liiketoimintamallinnus, Tiimityö',
    'projects.p2.meta': 'Rahoitus · Arvonmääritys',
    'projects.p2.title': 'Osakeanalyysi & DCF-arvonmääritys',
    'projects.p2.desc': 'Kassavirtapohjainen arvonmääritysmalli ja tilinpäätösanalyysi julkisesti noteeratun yhtiön kannattavuuden, riskien ja arvostustason arviointiin.',
    'projects.p2.tools': 'Excel, Python, Tilinpäätösanalyysi',
    'projects.p3.meta': 'Teknologia · Web-kehitys',
    'projects.p3.title': 'Henkilökohtainen portfolio',
    'projects.p3.desc': 'Käsintehty, kevyt ja responsiivinen verkkosivusto puhtaalla HTML5-, CSS- ja JavaScript-toteutuksella ilman ulkoisia kirjastoja.',
    'projects.githubLink': 'GitHub-profiili ↗',
    'projects.repoLink': 'Tarkastele GitHubissa ↗',

    'bg.heading': 'Tausta & Muut kiinnostuksen kohteet',
    'bg.sportsLabel': 'Kilpaurheilu',
    'bg.sportsTitle': 'Salibandy — SBS Masku / SBS Wirmo yhteisjoukkue',
    'bg.sportsDesc': 'Pitkä joukkueurheilutausta kilpatasolla on kehittänyt pitkäjänteisyyttä, paineensietokykyä sekä tavoitteellista toimintaa osana joukkuetta.',
    'bg.achievementsLabel': 'Saavutukset',
    'bg.achievementsValue': '3x SM-hopea (2019, 2022 ja 2023)',
    'bg.leisureLabel': 'Vapaa-aika',
    'bg.l1': 'Aktiivinen kuntosaliharjoittelu',
    'bg.l2': 'Monipuolinen urheilu',
    'bg.l3': 'Pitkäjänteinen osakesijoittaminen',

    'contact.heading': 'Yhteystiedot',
    'contact.intro': 'Keskustelen mielelläni ensi kesän harjoittelupaikoista ja yhteistyömahdollisuuksista.',
    'contact.emailLabel': 'Sähköposti',

    'footer.note': 'Turku · Kauppatieteet (Strateginen rahoitus)'
  },
  en: {
    'nav.projects': 'Projects',
    'nav.background': 'Background',
    'nav.contact': 'Contact',
    'nav.menu': 'Menu',

    'hero.subtitle': 'Business Administration (Strategic Finance) | Finance & New Technologies',
    'hero.lead': 'I study Business Administration at LUT University, majoring in Strategic Finance. In my studies and free time, I focus on financial analysis, valuation, and applying new technologies in business. I am currently seeking a summer internship in finance or business development.',
    'hero.ctaContact': 'Contact me',
    'hero.ctaCv': 'Download CV (PDF)',

    'edu.heading': 'Education & Core Competencies',
    'edu.schoolLabel': 'Education',
    'edu.institution': 'LUT University',
    'edu.fullName': 'Lappeenranta–Lahti University of Technology',
    'edu.degree': 'Business Administration – Major in Strategic Finance',

    'skills.label': 'Core Competencies',
    'skills.s1': 'Financial Modeling & Excel',
    'skills.s2': 'Equity Analysis & Valuation',
    'skills.s3': 'Data Analytics',
    'skills.s4': 'New Technologies',

    'projects.heading': 'Projects',
    'projects.intro': 'Selected projects in finance, analysis, and technology.',
    'projects.toolsLabel': 'Tools:',
    'projects.p1.meta': 'Hackathon · Corporate Challenge',
    'projects.p1.title': 'Since AI Hackathon – Lindström Challenge',
    'projects.p1.desc': 'An AI-based concept and business solution developed as a team for textile services and circular economy company Lindström.',
    'projects.p1.tools': 'AI Solutions, Business Modeling, Teamwork',
    'projects.p2.meta': 'Finance · Valuation',
    'projects.p2.title': 'Equity Analysis & DCF Valuation',
    'projects.p2.desc': 'A discounted cash flow valuation model and financial statement analysis for assessing the profitability, risks, and valuation of a publicly listed company.',
    'projects.p2.tools': 'Excel, Python, Financial Analysis',
    'projects.p3.meta': 'Technology · Web Development',
    'projects.p3.title': 'Personal Portfolio',
    'projects.p3.desc': 'A handcrafted, lightweight, and responsive website built with clean HTML5, CSS, and JavaScript without external frameworks.',
    'projects.githubLink': 'GitHub Profile ↗',
    'projects.repoLink': 'View on GitHub ↗',

    'bg.heading': 'Background & Other Interests',
    'bg.sportsLabel': 'Competitive Sports',
    'bg.sportsTitle': 'Floorball — SBS Masku / SBS Wirmo Combined Team',
    'bg.sportsDesc': 'A long competitive team sports background has built perseverance, composure under pressure, and goal-oriented teamwork.',
    'bg.achievementsLabel': 'Achievements',
    'bg.achievementsValue': '3x Finnish National Silver (2019, 2022 and 2023)',
    'bg.leisureLabel': 'Free Time',
    'bg.l1': 'Active gym training',
    'bg.l2': 'Versatile sports',
    'bg.l3': 'Long-term equity investing',

    'contact.heading': 'Contact',
    'contact.intro': 'I am happy to discuss summer internship opportunities and potential collaborations.',
    'contact.emailLabel': 'Email',

    'footer.note': 'Turku · Business Administration (Strategic Finance)'
  }
};

function applyLanguage(lang) {
  const dict = translations[lang];
  if (!dict) return;

  localStorage.setItem('lang', lang);
  document.documentElement.lang = lang;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll('.lang-opt').forEach((opt) => {
    opt.classList.toggle('active', opt.getAttribute('data-lang') === lang);
  });
}

// Kielivalitsin
const langSwitch = document.getElementById('lang-switch');
let activeLang = localStorage.getItem('lang') === 'en' ? 'en' : 'fi';
applyLanguage(activeLang);

if (langSwitch) {
  langSwitch.addEventListener('click', () => {
    activeLang = activeLang === 'fi' ? 'en' : 'fi';
    applyLanguage(activeLang);
  });
}

// Mobiilivalikko
const menuToggle = document.getElementById('menu-toggle');
const siteNav = document.getElementById('site-nav');

if (menuToggle && siteNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = siteNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  siteNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      siteNav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}
