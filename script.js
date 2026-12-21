/* ==========================================================================
   Hugo Pinta – Kevyt JavaScript (kielivalitsin & mobiilivalikko)
   Sisältö vastaa cv.pdf-tiedostoa.
   ========================================================================== */

const translations = {
  fi: {
    'nav.portfolio': 'Portfolio',
    'nav.profile': 'Koulutus',
    'nav.experience': 'Kokemus',
    'nav.projects': 'Projektit',
    'nav.background': 'Tausta',
    'nav.contact': 'Yhteystiedot',
    'nav.menu': 'Valikko',

    'hero.kicker': 'Portfolio · Turku',
    'hero.subtitle': 'Kauppatieteiden opiskelija (Strateginen rahoitus) | LUT-yliopisto',
    'hero.lead': 'Tavoitteellinen 3. vuoden kauppatieteiden opiskelija (LUT-yliopisto, strateginen rahoitus). Etsin kesäharjoittelupaikkaa rahoituksen, analyysin tai liiketoiminnan kehityksen parista. Kokemukseni yrittäjyydestä, myynnistä ja GMP-tuotantoympäristöstä on hionut tarkkuutta, vastuullisuutta ja itsenäistä työotetta.',
    'hero.ctaContact': 'Ota yhteyttä',
    'hero.ctaCv': 'Lataa CV (PDF)',

    'edu.heading': 'Koulutus & Osaaminen',
    'edu.schoolLabel': 'Koulutus',
    'edu.institution': 'LUT-yliopisto',
    'edu.fullName': 'Lappeenrannan–Lahden teknillinen yliopisto',
    'edu.degree': 'Kauppatieteet, 3. vsk (2024–2027)',
    'edu.major': 'Pääaine: Strateginen rahoitus',
    'edu.coursesLabel': 'Keskeisiä kursseja',
    'edu.c1': 'Numerical Programming',
    'edu.c2': 'Mikroteoria',
    'edu.c3': 'Kansantaloustiede',
    'edu.c4': 'Hankintatoimi',
    'edu.c5': 'Business Writing',
    'edu.c6': 'Tilastollisen tutkimuksen perusteet',

    'skills.label': 'Osaaminen',
    'skills.s1': 'Strateginen rahoitus & DCF',
    'skills.s2': 'Tilinpäätösanalyysi & sijoittaminen',
    'skills.s3': 'Numeerinen ohjelmointi & AI',
    'skills.s4': 'Myynti, asiakaspalvelu & yrittäjyys',

    'lang.label': 'Kielitaito',
    'lang.fi': 'Suomi',
    'lang.fiLevel': 'Äidinkieli',
    'lang.en': 'Englanti',
    'lang.enLevel': 'Erinomainen',
    'lang.sv': 'Ruotsi',
    'lang.svLevel': 'Hyvä',
    'lang.it': 'Italia',
    'lang.itLevel': 'Alkeet',

    'exp.heading': 'Työkokemus',
    'exp.intro': 'Kokemusta yrittäjyydestä, myynnistä, asiakaspalvelusta ja laatukriittisestä tuotantoympäristöstä.',
    'exp.e1.role': 'Kevytyrittäjä (ajoneuvonsiirrot)',
    'exp.e1.date': '09/2024 – nykyhetki',
    'exp.e1.desc': 'Toteuttanut itsenäisesti ~100 ajoneuvonsiirtoa vastaten aikatauluista, ajoneuvojen huolellisesta käsittelystä, laskutuksesta ja asiakasrajapinnasta.',
    'exp.e2.role': 'Vaatemyyjä',
    'exp.e2.desc': 'Aktiivinen myyntityö, asiakkaiden tarpeiden kartoitus ja henkilökohtainen asiakaspalvelu myymäläympäristössä.',
    'exp.e3.desc': 'Asiakaskokemus, jäsenneuvonta sekä kuntosalin päivittäisestä toiminnasta ja yleisestä siisteydestä vastaaminen.',
    'exp.e4.role': 'Varaston ja punnituksen työntekijä',
    'exp.e4.desc': 'Työskentely tarkkuutta vaativassa lääkealan tuotantoympäristössä GMP-standardien mukaisesti (dokumentointi ja laatukriittiset prosessit).',

    'projects.heading': 'Projektit & Tapahtumat',
    'projects.intro': 'Rahoitusanalyysiä, tiimityötä ja omia ohjelmistoprojekteja.',
    'projects.toolsLabel': 'Työkalut:',
    'projects.p1.meta': 'Rahoitus · Arvonmääritys · 2026',
    'projects.p1.title': 'Orion Oyj – Tilinpäätös- ja osakeanalyysi 2026',
    'projects.p1.desc': 'Itsenäinen tilinpäätös- ja DCF-arvonmääritysanalyysi (Excel & raportti, 2023–2026E), jossa yhdistyvät rahoitusmallinnus, herkkyysanalyysi ja käytännön GMP-tuotantotuntemus.',
    'projects.p1.tools': 'Excel, DCF, Herkkyysanalyysi, Tilinpäätösanalyysi',
    'projects.p2.meta': 'Hackathon · Turku',
    'projects.p2.title': 'Since AI Hackathon – Lindström-haaste',
    'projects.p2.desc': 'Monialaisessa tiimissä raakadatan jäsentäminen luettavaan ja visuaaliseen muotoon asiakkaan lisäarvon konkretisoimiseksi; toteutimme toimivan tekoälyprototyypin.',
    'projects.p2.tools': 'Tekoäly, Datan visualisointi, Tiimityö',
    'projects.p3.meta': 'Oma projekti · Python',
    'projects.p3.desc': 'Python-työkalu osakkeiden kurssien ja valuaatiokertoimien (mm. P/E, osinkotuotto, markkina-arvo) seurantaan sekä markkinakatsausten tuottamiseen.',
    'projects.p4.meta': 'Oma projekti · Web-sovellus',
    'projects.p4.title': 'Kalori- ja Makrovahti',
    'projects.p4.desc': 'Selainpohjainen sovellus ravinnon, painonkehityksen ja salitreenien seurantaan. Tiedot tallentuvat vain käyttäjän omalle laitteelle.',
    'projects.repoLink': 'Tarkastele GitHubissa ↗',

    'bg.heading': 'Tausta & Vapaa-aika',
    'bg.sportsLabel': 'Urheilu',
    'bg.sportsTitle': 'Salibandy — SBS Masku / SBS Wirmo',
    'bg.sportsDesc': 'Pitkä joukkueurheilutausta kilpatasolla on kehittänyt pitkäjänteisyyttä, paineensietokykyä sekä tavoitteellista toimintaa osana joukkuetta.',
    'bg.achievementsLabel': 'Saavutukset',
    'bg.achievementsValue': '3× SM-hopea (2019, 2022, 2023)',
    'bg.leisureLabel': 'Harrastukset',
    'bg.l1': 'Kuntosali',
    'bg.l2': 'Osakesijoittaminen',
    'bg.l3': 'Sulkapallo',
    'bg.militaryLabel': 'Varusmiespalvelus',
    'bg.militaryTitle': 'Asepalvelus (01/2024 – 09/2024)',
    'bg.militaryDesc': 'Suoritettu EA 1- ja EA 2 -ensiapukoulutukset sekä STCW-palokoulutus.',

    'contact.heading': 'Yhteystiedot',
    'contact.intro': 'Keskustelen mielelläni kesäharjoittelupaikoista ja yhteistyömahdollisuuksista.',
    'contact.emailLabel': 'Sähköposti',
    'contact.refsLabel': 'Suosittelijat',
    'contact.refsValue': 'Saatavilla pyydettäessä',

    'footer.note': 'Portfolio · Turku · Kauppatieteet (Strateginen rahoitus)'
  },
  en: {
    'nav.portfolio': 'Portfolio',
    'nav.profile': 'Education',
    'nav.experience': 'Experience',
    'nav.projects': 'Projects',
    'nav.background': 'Background',
    'nav.contact': 'Contact',
    'nav.menu': 'Menu',

    'hero.kicker': 'Portfolio · Turku',
    'hero.subtitle': 'Business Administration student (Strategic Finance) | LUT University',
    'hero.lead': 'Goal-oriented third-year Business Administration student (LUT University, Strategic Finance). I am looking for a summer internship in finance, analysis or business development. My experience in entrepreneurship, sales and a GMP production environment has sharpened my precision, sense of responsibility and ability to work independently.',
    'hero.ctaContact': 'Contact me',
    'hero.ctaCv': 'Download CV (PDF)',

    'edu.heading': 'Education & Skills',
    'edu.schoolLabel': 'Education',
    'edu.institution': 'LUT University',
    'edu.fullName': 'Lappeenranta–Lahti University of Technology',
    'edu.degree': 'Business Administration, 3rd year (2024–2027)',
    'edu.major': 'Major: Strategic Finance',
    'edu.coursesLabel': 'Key courses',
    'edu.c1': 'Numerical Programming',
    'edu.c2': 'Microeconomics',
    'edu.c3': 'Economics',
    'edu.c4': 'Procurement',
    'edu.c5': 'Business Writing',
    'edu.c6': 'Fundamentals of Statistical Research',

    'skills.label': 'Skills',
    'skills.s1': 'Strategic finance & DCF',
    'skills.s2': 'Financial statement analysis & investing',
    'skills.s3': 'Numerical programming & AI',
    'skills.s4': 'Sales, customer service & entrepreneurship',

    'lang.label': 'Languages',
    'lang.fi': 'Finnish',
    'lang.fiLevel': 'Native',
    'lang.en': 'English',
    'lang.enLevel': 'Excellent',
    'lang.sv': 'Swedish',
    'lang.svLevel': 'Good',
    'lang.it': 'Italian',
    'lang.itLevel': 'Basic',

    'exp.heading': 'Work Experience',
    'exp.intro': 'Experience in entrepreneurship, sales, customer service and a quality-critical production environment.',
    'exp.e1.role': 'Self-employed (vehicle transfers)',
    'exp.e1.date': '09/2024 – present',
    'exp.e1.desc': 'Independently carried out ~100 vehicle transfers, responsible for schedules, careful handling of vehicles, invoicing and the customer interface.',
    'exp.e2.role': 'Sales Associate (clothing)',
    'exp.e2.desc': 'Active sales work, identifying customer needs and providing personal customer service in a retail environment.',
    'exp.e3.desc': 'Customer experience, member guidance, and responsibility for the gym\'s daily operations and general cleanliness.',
    'exp.e4.role': 'Warehouse and Weighing Operator',
    'exp.e4.desc': 'Worked in a precision-demanding pharmaceutical production environment in accordance with GMP standards (documentation and quality-critical processes).',

    'projects.heading': 'Projects & Events',
    'projects.intro': 'Financial analysis, teamwork and personal software projects.',
    'projects.toolsLabel': 'Tools:',
    'projects.p1.meta': 'Finance · Valuation · 2026',
    'projects.p1.title': 'Orion Corporation – Financial Statement & Equity Analysis 2026',
    'projects.p1.desc': 'Independent financial statement and DCF valuation analysis (Excel & report, 2023–2026E), combining financial modelling, sensitivity analysis and practical knowledge of GMP production.',
    'projects.p1.tools': 'Excel, DCF, Sensitivity analysis, Financial statement analysis',
    'projects.p2.meta': 'Hackathon · Turku',
    'projects.p2.title': 'Since AI Hackathon – Lindström Challenge',
    'projects.p2.desc': 'In a multidisciplinary team, structured raw data into a readable and visual form to make the value delivered to the client concrete; we built a working AI prototype.',
    'projects.p2.tools': 'AI, Data visualization, Teamwork',
    'projects.p3.meta': 'Personal project · Python',
    'projects.p3.desc': 'A Python tool for tracking stock prices and valuation multiples (e.g. P/E, dividend yield, market cap) and producing market reports.',
    'projects.p4.meta': 'Personal project · Web app',
    'projects.p4.title': 'Calorie & Macro Tracker',
    'projects.p4.desc': 'A browser-based app for tracking nutrition, weight development and gym workouts. Data is stored only on the user\'s own device.',
    'projects.repoLink': 'View on GitHub ↗',

    'bg.heading': 'Background & Free Time',
    'bg.sportsLabel': 'Sports',
    'bg.sportsTitle': 'Floorball — SBS Masku / SBS Wirmo',
    'bg.sportsDesc': 'A long competitive team sports background has built perseverance, composure under pressure and goal-oriented teamwork.',
    'bg.achievementsLabel': 'Achievements',
    'bg.achievementsValue': '3× Finnish Championship silver (2019, 2022, 2023)',
    'bg.leisureLabel': 'Hobbies',
    'bg.l1': 'Gym training',
    'bg.l2': 'Stock investing',
    'bg.l3': 'Badminton',
    'bg.militaryLabel': 'Military service',
    'bg.militaryTitle': 'Conscript service (01/2024 – 09/2024)',
    'bg.militaryDesc': 'Completed EA 1 and EA 2 first aid training and STCW fire safety training.',

    'contact.heading': 'Contact',
    'contact.intro': 'I am happy to discuss summer internship opportunities and potential collaborations.',
    'contact.emailLabel': 'Email',
    'contact.refsLabel': 'References',
    'contact.refsValue': 'Available upon request',

    'footer.note': 'Portfolio · Turku · Business Administration (Strategic Finance)'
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
