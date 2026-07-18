import './scss/style.scss';

// ==========================================
// 1. Translation System (i18n)
// ==========================================
const translations = {
  en: {
    nav: {
      home: "Home",
      about: "About",
      services: "Services",
      projects: "Projects",
      contact: "Contact",
      cta: "Get in Touch"
    },
    hero: {
      title: 'LumenDev - <span class="glow-text">Turnkey Web Services Development</span>',
      sub: "Creating websites and applications optimized to drive sales and leads. Key values: exceptional quality, AI-readiness, and seamless business integration.",
      ctaPrimary: "Discuss Project",
      ctaSecondary: 'View Services <span class="btn__arrow">→</span>',
      scroll: "Scroll"
    },
    about: {
      title: "Crafting High-Converting Digital Tools",
      desc1: "We believe in merging traditional web engineering with cutting-edge artificial intelligence. At LumenDev, we focus on delivering clean code architecture, peak performance optimization, and ready-to-use AI integrations.",
      desc2: "Every project is crafted from scratch with business conversion in mind, ensuring your site is not just a digital brochure, but an automated lead generation machine.",
      cta: "Contact Us",
      stats: {
        valResponse: "&lt; 1h",
        statResponse: "Response Time",
        valProj: "20+",
        statProj: "Projects Completed",
        valExp: "3+",
        statExp: "Years of Experience"
      }
    },
    services: {
      title: "Services",
      subtitle: "My fields",
      infoTitle: "What products do I develop?",
      s1: {
        title: "Websites",
        desc: "Development of custom web resources of any scale: from high-converting landing pages and compact business card sites to large multi-page corporate portals and feature-rich e-commerce stores."
      },
      s2: {
        title: "Telegram Mini Apps",
        desc: "Interactive web applications launching directly inside Telegram. Seamless integration with chat bots, inline payments, and user auth systems."
      },
      s3: {
        title: "Mobile Applications",
        desc: "High-performance cross-platform mobile apps (iOS & Android) with App Store & Google Play deployments, offline access, and native hardware features."
      },
      pricing: {
        overline: "Pricing",
        featured: "Popular",
        s1: {
          title: "Websites",
          price: "from $200",
          f1: "Landing pages & Corporate sites",
          f2: "SEO & Speed Optimization",
          f3: "CMS / Admin Panel integration",
          f4: "Responsive Layouts"
        },
        s2: {
          title: "Telegram Mini Apps",
          price: "from $150",
          f1: "Launch directly inside Telegram",
          f2: "Seamless user authentication",
          f3: "Inline payments & Shop integration",
          f4: "WebBot interaction & push APIs"
        },
        s3: {
          title: "Mobile Applications",
          price: "from $900",
          f1: "Cross-platform iOS & Android",
          f2: "App Store & Google Play publish",
          f3: "Offline-first local databases",
          f4: "Hardware integration (GPS, Camera)"
        }
      }
    },
    projects: {
      title: "Projects",
      filters: {
        all: "All",
        web: "Web Apps",
        ai: "AI Solutions",
        landing: "Landings",
        bizCard: "Business Cards"
      },
      items: {
        soda: {
          title: "Soda Landing",
          desc: "A refreshing, futuristic landing page for a soda brand, showcasing modern high-tech layout designs and web performance integrations."
        },
        prism: {
          title: "Prism Landing",
          desc: "A premium light-bending visual landing page featuring glassmorphic designs, responsive animations, and elegant typography."
        },
        loopstack: {
          title: "Loopstack",
          desc: "A sleek developer personal card site structured with recursive geometric block accents and high-fidelity layouts."
        },
        aether: {
          title: "Aether Dashboard",
          desc: "A premium, high-speed SaaS dashboard monitoring app featuring real-time financial tracking, custom web-hooks, and interactive grid charting modules."
        },
        cognitive: {
          title: "Cognitive Assistant",
          desc: "An intelligent automation platform integrating custom LLM orchestration with context retention databases and multi-agent customer pipeline loops."
        },
        solana: {
          title: "Solana NFT Gateway",
          desc: "A premium crypto decentralized app providing wallet authentication, contract validations, and metadata minting streams for high-traffic assets."
        }
      },
      code: "Code",
      demo: "Demo"
    },
    contact: {
      title: "Contact",
      infoTitle: "Get in touch",
      infoSub: "Have a project idea or need help scaling your digital workflows? Reach out through any channel or send a message using the form.",
      labels: {
        email: "Email",
        telegram: "Telegram",
        github: "GitHub",
        location: "Location"
      },
      form: {
        labelName: "Name",
        labelEmail: "Email",
        labelMessage: "Message",
        submit: "Send Message",
        success: "Message sent successfully! We will contact you shortly.",
        error: "Please fill in all required fields correctly."
      }
    },
    footer: {
      copy: "&copy; 2026 LumenDev. All rights reserved. Premium digital engineering."
    }
  },
  ru: {
    nav: {
      home: "Главная",
      about: "О нас",
      services: "Услуги",
      projects: "Проекты",
      contact: "Контакты",
      cta: "Связаться"
    },
    hero: {
      title: 'LumenDev - <span class="glow-text">Разработка веб-сервисов под ключ</span>',
      sub: "Создание сайтов и приложений, оптимизированных для роста продаж и лидов. Ключевые ценности: исключительное качество, готовность к интеграции ИИ и бесшовная интеграция в бизнес.",
      ctaPrimary: "Обсудить проект",
      ctaSecondary: 'Наши услуги <span class="btn__arrow">→</span>',
      scroll: "Листать"
    },
    about: {
      title: "Создание эффективных цифровых инструментов",
      desc1: "Мы верим в объединение традиционной веб-разработки с передовыми технологиями искусственного интеллекта. В LumenDev мы фокусируемся на предоставлении чистой архитектуры кода, максимальной оптимизации производительности и готовых ИИ-интеграций.",
      desc2: "Каждый проект создается с нуля с фокусом на конверсию бизнеса, гарантируя, что ваш сайт будет не просто цифровой визиткой, а автоматизированной машиной для генерации лидов.",
      cta: "Напишите нам",
      stats: {
        valResponse: "&lt; 1ч",
        statResponse: "Время ответа",
        valProj: "20+",
        statProj: "Проектов",
        valExp: "3+",
        statExp: "Года опыта"
      }
    },
    services: {
      title: "Услуги",
      subtitle: "Направления",
      infoTitle: "Какие продукты я разрабатываю?",
      s1: {
        title: "Сайты",
        desc: "Разработка веб-ресурсов любого масштаба: от конверсионных лендингов и компактных сайтов-визиток до крупных многостраничных корпоративных порталов и интернет-магазинов."
      },
      s2: {
        title: "Telegram Mini Apps",
        desc: "Интерактивные веб-приложения, запускаемые прямо внутри Telegram. Бесшовная интеграция с чат-ботами, встроенными платежами и авторизацией."
      },
      s3: {
        title: "Мобильные приложения",
        desc: "Высокопроизводительные кроссплатформенные мобильные приложения (iOS и Android) с публикацией в App Store и Google Play, автономным режимом и доступом к нативным функциям устройств."
      },
      pricing: {
        overline: "Стоимость услуг",
        featured: "Популярно",
        s1: {
          title: "Сайты",
          price: "от $200",
          f1: "Лендинги и корпоративные сайты",
          f2: "SEO и оптимизация скорости",
          f3: "Интеграция CMS и панелей управления",
          f4: "Адаптивная верстка"
        },
        s2: {
          title: "Telegram Mini Apps",
          price: "от $150",
          f1: "Запуск прямо внутри Telegram",
          f2: "Бесшовная авторизация пользователей",
          f3: "Встроенные платежи и корзина",
          f4: "Работа с ботами и push-уведомлениями"
        },
        s3: {
          title: "Мобильные приложения",
          price: "от $900",
          f1: "Кроссплатформенность iOS & Android",
          f2: "Публикация в App Store & Google Play",
          f3: "Локальные базы данных (Offline-first)",
          f4: "Доступ к функциям (GPS, камера, датчики)"
        }
      }
    },
    projects: {
      title: "Проекты",
      filters: {
        all: "Все",
        web: "Веб-приложения",
        ai: "ИИ решения",
        landing: "Лендинги",
        bizCard: "Сайты-визитки"
      },
      items: {
        soda: {
          title: "Промо-сайт Soda",
          desc: "Освежающий футуристический лендинг для бренда газировки, демонстрирующий современный высокотехнологичный макет и интеграцию производительности."
        },
        prism: {
          title: "Промо-сайт Prism",
          desc: "Премиальный лендинг с эффектом преломления света, отличающийся глассморфизмом, адаптивной анимацией и элегантной типографикой."
        },
        loopstack: {
          title: "Сайт-визитка Loopstack",
          desc: "Стильный персональный сайт-визитка разработчика, структурированный геометрическими блоками и высококачественным интерфейсом."
        },
        aether: {
          title: "Панель управления Aether",
          desc: "Премиальный высокоскоростной дашборд для мониторинга SaaS с отслеживанием финансовых показателей в реальном времени и интерактивными графиками."
        },
        cognitive: {
          title: "ИИ-ассистент Cognitive",
          desc: "Интеллектуальная платформа автоматизации, объединяющая оркестрацию LLM с базами данных контекста и цепочками агентного взаимодействия."
        },
        solana: {
          title: "NFT-шлюз на Solana",
          desc: "Премиальное децентрализованное крипто-приложение, обеспечивающее авторизацию кошелька, валидацию смарт-контрактов и минтинг активов."
        }
      },
      code: "Код",
      demo: "Демо-версия"
    },
    contact: {
      title: "Контакты",
      infoTitle: "Связаться с нами",
      infoSub: "У вас есть идея проекта или нужно автоматизировать рабочие процессы? Свяжитесь с нами любым удобным способом или заполните форму.",
      labels: {
        email: "Эл. почта",
        telegram: "Телеграм",
        github: "GitHub",
        location: "Локация"
      },
      form: {
        labelName: "Имя",
        labelEmail: "Эл. почта",
        labelMessage: "Сообщение",
        submit: "Отправить сообщение",
        success: "Сообщение успешно отправлено! Мы свяжемся с вами в ближайшее время.",
        error: "Пожалуйста, заполните все обязательные поля корректно."
      }
    },
    footer: {
      copy: "&copy; 2026 LumenDev. Все права защищены. Премиальный цифровой инжиниринг."
    }
  }
};

function getValueByPath(obj, path) {
  return path.split('.').reduce((acc, part) => acc && acc[part], obj);
}

// ==========================================
// Portfolio Projects Configuration & Render Engine
// ==========================================
const projects = {
  landings: {
    categoryKey: "projects.filters.landing",
    items: [
      {
        id: "soda",
        titleKey: "projects.items.soda.title",
        descKey: "projects.items.soda.desc",
        cover: "/projects/soda.png",
        tags: ["HTML", "CSS", "JavaScript"],
        codeLink: "#",
        demoLink: "https://soda-landing-rust.vercel.app/"
      },
      {
        id: "prism",
        titleKey: "projects.items.prism.title",
        descKey: "projects.items.prism.desc",
        cover: "/projects/prism.png",
        tags: ["HTML", "CSS", "JavaScript"],
        codeLink: "#",
        demoLink: "https://prism-nine-xi.vercel.app/"
      }
    ]
  },
  "business-cards": {
    categoryKey: "projects.filters.bizCard",
    items: [
      {
        id: "loopstack",
        titleKey: "projects.items.loopstack.title",
        descKey: "projects.items.loopstack.desc",
        cover: "/projects/loopstack.png",
        tags: ["HTML", "CSS", "JavaScript"],
        codeLink: "#",
        demoLink: "https://loopstack-navy.vercel.app/"
      }
    ]
  }
};

function renderPortfolio(lang = 'en') {
  const filtersContainer = document.getElementById('projects-filters');
  const gridContainer = document.getElementById('projects-grid');
  if (!filtersContainer || !gridContainer) return;

  // 1. Generate unique categories from projects
  const uniqueCategories = Object.keys(projects).map(catId => ({
    id: catId,
    key: projects[catId].categoryKey
  }));

  // 2. Render filter buttons
  let filtersHTML = `<button class="projects__filter-btn projects__filter-btn--active" data-filter="all" data-i18n="projects.filters.all">${getValueByPath(translations[lang], 'projects.filters.all')}</button>`;
  
  uniqueCategories.forEach(cat => {
    const translationLabel = getValueByPath(translations[lang], cat.key) || cat.id;
    filtersHTML += `<button class="projects__filter-btn" data-filter="${cat.id}" data-i18n="${cat.key}">${translationLabel}</button>`;
  });
  
  filtersContainer.innerHTML = filtersHTML;

  // 3. Render project cards
  let cardsHTML = '';
  Object.keys(projects).forEach(category => {
    const categoryData = projects[category];
    categoryData.items.forEach(project => {
      const titleText = getValueByPath(translations[lang], project.titleKey) || project.id;
      const descText = getValueByPath(translations[lang], project.descKey) || '';
      
      cardsHTML += `
        <div class="card project-card" data-category="${category}">
          <div class="project-card__cover-wrapper">
            <img src="${project.cover}" alt="${titleText}" class="project-card__cover" loading="lazy" />
          </div>
          <div class="project-card__content">
            <h3 class="card__title" data-i18n="${project.titleKey}">${titleText}</h3>
            <p class="card__description" data-i18n="${project.descKey}">${descText}</p>
            <div class="card__tags">
              ${project.tags.map(tag => `<span class="card__tag">${tag}</span>`).join('')}
            </div>
            <div class="card__links">
              <a href="${project.demoLink}" class="card__link" target="_blank" data-i18n="projects.demo">
                <svg viewBox="0 0 24 24"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
                ${getValueByPath(translations[lang], 'projects.demo')}
              </a>
            </div>
          </div>
        </div>
      `;
    });
  });
  
  gridContainer.innerHTML = cardsHTML;

  // 4. Bind click events for filtering
  bindPortfolioFilters();
}

function bindPortfolioFilters() {
  const filterBtns = document.querySelectorAll('.projects__filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      if (btn.classList.contains('projects__filter-btn--active')) return;

      filterBtns.forEach(b => b.classList.remove('projects__filter-btn--active'));
      btn.classList.add('projects__filter-btn--active');

      const filterVal = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const cat = card.getAttribute('data-category');

        if (filterVal === 'all' || cat === filterVal) {
          card.classList.remove('filtered-out');
          card.classList.remove('fade-out');
          card.classList.add('fade-in');
        } else {
          card.classList.remove('fade-in');
          card.classList.add('fade-out');
          
          setTimeout(() => {
            if (card.classList.contains('fade-out')) {
              card.classList.add('filtered-out');
            }
          }, 400);
        }
      });
    });
  });
}

function switchLanguage(lang) {
  document.querySelectorAll('[data-i18n]').forEach(element => {
    const key = element.getAttribute('data-i18n');
    const translation = getValueByPath(translations[lang], key);
    if (translation) {
      element.innerHTML = translation;
    }
  });

  // Translate placeholders of inputs
  document.querySelectorAll('[data-placeholder-' + lang + ']').forEach(element => {
    const placeholderVal = element.getAttribute('data-placeholder-' + lang);
    if (placeholderVal) {
      element.setAttribute('placeholder', placeholderVal);
    }
  });

  // Set active language switcher styling
  document.querySelectorAll('.lang-switcher__btn').forEach(btn => {
    if (btn.getAttribute('data-lang') === lang) {
      btn.classList.add('lang-switcher__btn--active');
    } else {
      btn.classList.remove('lang-switcher__btn--active');
    }
  });

  // Persist language setting
  localStorage.setItem('lumendev_lang', lang);
}

// Initial Language Configuration
const savedLanguage = localStorage.getItem('lumendev_lang') || 'en';
renderPortfolio(savedLanguage);
switchLanguage(savedLanguage);

document.querySelectorAll('.lang-switcher__btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const selectedLang = btn.getAttribute('data-lang');
    switchLanguage(selectedLang);
  });
});

// ==========================================
// 2. Header Scroll Behaviors
// ==========================================
const header = document.querySelector('.header');
window.addEventListener('scroll', () => {
  if (window.scrollY > 20) {
    header.classList.add('header--scrolled');
  } else {
    header.classList.remove('header--scrolled');
  }
});

// ==========================================
// 3. Navigation Scroll Spy & Smooth Scroll offsets
// ==========================================
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.header__nav-link');

window.addEventListener('scroll', () => {
  let activeSectionId = '';
  const scrollPosition = window.scrollY + 150; // offset for detection

  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
      activeSectionId = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('header__nav-link--active');
    if (link.getAttribute('href') === `#${activeSectionId}`) {
      link.classList.add('header__nav-link--active');
    }
  });
});

// ==========================================
// 4. Hamburger Menu Logic
// ==========================================
const hamburger = document.querySelector('.header__hamburger');
const navMenu = document.querySelector('.header__nav');

if (hamburger && navMenu) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('header__hamburger--active');
    navMenu.classList.toggle('header__nav--active');
  });

  // Close menu when clicking links
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('header__hamburger--active');
      navMenu.classList.remove('header__nav--active');
    });
  });
  
  // Close menu when clicking Get In Touch
  const ctaBtn = document.querySelector('.header__cta');
  if (ctaBtn) {
    ctaBtn.addEventListener('click', () => {
      hamburger.classList.remove('header__hamburger--active');
      navMenu.classList.remove('header__nav--active');
    });
  }
}

// ==========================================
// 5. Canvas Distortion Grid Particle System
// ==========================================
const canvas = document.getElementById('hero-canvas');
if (canvas) {
  const ctx = canvas.getContext('2d');
  let mouse = { x: null, y: null };
  let isMouseOnCanvas = false;
  let particles = [];
  const spacing = 32; // Grid cell sizes

  const heroSection = document.getElementById('hero');
  if (heroSection) {
    heroSection.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      isMouseOnCanvas = true;
    });

    heroSection.addEventListener('pointerleave', (e) => {
      if (e.pointerType !== 'mouse') return;
      isMouseOnCanvas = false;
      mouse.x = null;
      mouse.y = null;
    });
  }

  class Particle {
    constructor(x, y) {
      this.baseX = x;
      this.baseY = y;
      this.x = x;
      this.y = y;
      this.color = 'rgba(255, 255, 255, 0.12)';
    }

    update() {
      if (!isMouseOnCanvas || mouse.x === null || mouse.y === null) {
        // Return to coordinates smoothly
        this.x += (this.baseX - this.x) * 0.08;
        this.y += (this.baseY - this.y) * 0.08;
        this.color = 'rgba(255, 255, 255, 0.12)';
        return;
      }

      const dx = this.baseX - mouse.x;
      const dy = this.baseY - mouse.y;
      const distance = Math.sqrt(dx * dx + dy * dy);
      const maxDistance = 150; // warp radius

      if (distance < maxDistance) {
        const force = (maxDistance - distance) / maxDistance;
        // Push dots outwards radial-wise
        this.x = this.baseX + (dx / distance) * force * 20;
        this.y = this.baseY + (dy / distance) * force * 20;
        // Light up color
        this.color = `rgba(0, 229, 255, ${0.12 + force * 0.8})`;
      } else {
        // Slowly ease back outside circle
        this.x += (this.baseX - this.x) * 0.08;
        this.y += (this.baseY - this.y) * 0.08;
        this.color = 'rgba(255, 255, 255, 0.12)';
      }
    }

    draw() {
      ctx.fillStyle = this.color;
      ctx.beginPath();
      ctx.arc(this.x, this.y, 1.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function initGrid() {
    particles = [];
    const cols = Math.ceil(canvas.width / spacing);
    const rows = Math.ceil(canvas.height / spacing);

    for (let c = 0; c < cols; c++) {
      for (let r = 0; r < rows; r++) {
        // Centering calculation offset
        const x = c * spacing + (canvas.width % spacing) / 2;
        const y = r * spacing + (canvas.height % spacing) / 2;
        particles.push(new Particle(x, y));
      }
    }
  }

  function resizeCanvas() {
    const parent = document.getElementById('hero');
    canvas.width = parent.clientWidth;
    canvas.height = parent.clientHeight;
    initGrid();
  }

  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw the glow spotlight
    if (isMouseOnCanvas && mouse.x !== null && mouse.y !== null) {
      const radius = 150;
      const grad = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, radius);
      grad.addColorStop(0, 'rgba(0, 229, 255, 0.15)');
      grad.addColorStop(0.5, 'rgba(0, 229, 255, 0.04)');
      grad.addColorStop(1, 'rgba(0, 229, 255, 0)');
      
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(mouse.x, mouse.y, radius, 0, Math.PI * 2);
      ctx.fill();
    }

    particles.forEach(p => {
      p.update();
      p.draw();
    });

    requestAnimationFrame(animate);
  }
  animate();
}

// ==========================================
// 6. Marquee Speed Deceleration (JS RequestAnimationFrame Loop)
// ==========================================
const marqueeTrack = document.getElementById('marquee-track');
if (marqueeTrack) {
  // Get original unique set of tags (first 8 tags in the DOM)
  const tags = Array.from(marqueeTrack.querySelectorAll('.about-marquee__tag'));
  const uniqueCount = 8;
  const uniqueTagsHTML = tags.slice(0, uniqueCount).map(el => el.outerHTML).join('');

  // Clone the unique set 6 times to ensure it easily covers wide viewports (4K/ultra-wide screens)
  const cloneCount = 6;
  let newHTML = '';
  for (let i = 0; i < cloneCount; i++) {
    newHTML += uniqueTagsHTML;
  }
  marqueeTrack.innerHTML = newHTML;

  // Render variables
  let currentX = 0;
  let targetSpeed = 1.2;  // Speed in pixels per frame
  let currentSpeed = 1.2;

  // Speed transition on hover
  marqueeTrack.addEventListener('mouseenter', () => {
    targetSpeed = 0.36; // 70% slower speed
  });

  marqueeTrack.addEventListener('mouseleave', () => {
    targetSpeed = 1.2; // Return to standard speed
  });

  function updateMarquee() {
    // Easing the speed change for inertia effect
    currentSpeed += (targetSpeed - currentSpeed) * 0.08;
    currentX -= currentSpeed;

    const trackWidth = marqueeTrack.offsetWidth;
    const singleSetWidth = trackWidth / cloneCount;

    // Reset loop seamlessly when offset exceeds the width of one set
    if (currentX <= -singleSetWidth) {
      currentX += singleSetWidth;
    }

    marqueeTrack.style.transform = `translateX(${currentX}px) translateZ(0)`;
    requestAnimationFrame(updateMarquee);
  }

  // Run the loop once page is loaded and width calculations are stable
  if (document.readyState === 'complete') {
    requestAnimationFrame(updateMarquee);
  } else {
    window.addEventListener('load', () => {
      requestAnimationFrame(updateMarquee);
    });
  }
}

// ==========================================
// 7. Projects Filters (handled dynamically via renderPortfolio)
// ==========================================

// ==========================================
// 8. Contact Form Verification & Glow highlighting
// ==========================================
const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

if (contactForm && formStatus) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const nameField = document.getElementById('form-name');
    const emailField = document.getElementById('form-email');
    const msgField = document.getElementById('form-message');

    let isValid = true;
    const activeLang = localStorage.getItem('lumendev_lang') || 'en';

    // Verify Name
    if (!nameField.value.trim()) {
      nameField.style.borderColor = '#FF3366';
      nameField.style.boxShadow = '0 0 10px rgba(255, 51, 102, 0.25)';
      isValid = false;
    } else {
      nameField.style.borderColor = '';
      nameField.style.boxShadow = '';
    }

    // Verify Email
    const emailPat = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailField.value.trim() || !emailPat.test(emailField.value.trim())) {
      emailField.style.borderColor = '#FF3366';
      emailField.style.boxShadow = '0 0 10px rgba(255, 51, 102, 0.25)';
      isValid = false;
    } else {
      emailField.style.borderColor = '';
      emailField.style.boxShadow = '';
    }

    // Verify Message
    if (!msgField.value.trim()) {
      msgField.style.borderColor = '#FF3366';
      msgField.style.boxShadow = '0 0 10px rgba(255, 51, 102, 0.25)';
      isValid = false;
    } else {
      msgField.style.borderColor = '';
      msgField.style.boxShadow = '';
    }

    if (isValid) {
      // Show Green Success
      formStatus.textContent = getValueByPath(translations[activeLang], 'contact.form.success');
      formStatus.className = 'contact__form-status contact__form-status--success';
      formStatus.style.display = 'block';

      // Clear values
      nameField.value = '';
      emailField.value = '';
      msgField.value = '';

      setTimeout(() => {
        formStatus.style.display = 'none';
      }, 5000);
    } else {
      // Show Red Error
      formStatus.textContent = getValueByPath(translations[activeLang], 'contact.form.error');
      formStatus.className = 'contact__form-status contact__form-status--error';
      formStatus.style.display = 'block';
    }
  });

  // Clear red glow borders on keyup / focus
  const fields = [document.getElementById('form-name'), document.getElementById('form-email'), document.getElementById('form-message')];
  fields.forEach(field => {
    if (field) {
      field.addEventListener('input', () => {
        field.style.borderColor = '';
        field.style.boxShadow = '';
        formStatus.style.display = 'none';
      });
    }
  });
}

// ==========================================
// 9. Vertical Stats Slider (Auto-scrolling and manual drag/swipe)
// ==========================================
function initStatsSlider() {
  const slider = document.getElementById('about-stats-slider');
  const track = document.getElementById('about-stats-track');
  if (!slider || !track) return;

  const originalCards = Array.from(track.children);
  const cardCount = originalCards.length;

  // Clone cards to create an infinite loop effect
  originalCards.forEach(card => {
    const clone = card.cloneNode(true);
    track.appendChild(clone);
  });

  let scrollY = 0;
  let isDragging = false;
  let startY = 0;
  let startScrollY = 0;
  let autoScrollSpeed = 0.5; // pixels per frame
  let isInteracting = false;
  let resumeTimeout = null;
  let animationFrameId = null;

  // Momentum scroll physics variables
  let lastY = 0;
  let lastTime = 0;
  let velocity = 0;
  let lastMoveTime = 0;

  // Calculate wrap threshold height
  function getThreshold() {
    if (track.children.length > cardCount) {
      // Top of the first cloned element is the height of the whole original set
      return track.children[cardCount].offsetTop;
    }
    return track.scrollHeight / 2;
  }

  function update() {
    const threshold = getThreshold();

    if (isDragging) {
      // scrollY is updated directly in move events, do not auto-scroll
    } else {
      // If we have inertia (residual velocity)
      if (Math.abs(velocity) > 0.1) {
        scrollY += velocity;
        velocity *= 0.95; // Friction: decelerate smoothly
      } else {
        velocity = 0;
        // Auto scroll if not dragging and inertia finished
        if (!isInteracting) {
          scrollY += autoScrollSpeed;
        }
      }
    }

    // Seamless loop wrapping
    if (scrollY >= threshold) {
      scrollY -= threshold;
      if (isDragging) startScrollY -= threshold;
    } else if (scrollY < 0) {
      scrollY += threshold;
      if (isDragging) startScrollY += threshold;
    }

    track.style.transform = `translateY(${-scrollY}px)`;

    animationFrameId = requestAnimationFrame(update);
  }

  // Interaction helper to temporarily pause auto scroll
  function pauseAutoScroll() {
    isInteracting = true;
    if (resumeTimeout) clearTimeout(resumeTimeout);
    resumeTimeout = setTimeout(() => {
      isInteracting = false;
    }, 800); // Resume auto scrolling after 800ms of inactivity
  }

  // Mouse drag events
  slider.addEventListener('mousedown', (e) => {
    isDragging = true;
    slider.classList.add('about__stats-slider--dragging');
    const clientY = e.clientY;
    startY = clientY;
    lastY = clientY;
    lastTime = performance.now();
    startScrollY = scrollY;
    velocity = 0;
    pauseAutoScroll();
    e.preventDefault();
  });

  window.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    const clientY = e.clientY;
    const currentTime = performance.now();
    const deltaY = clientY - lastY;
    const deltaTime = Math.max(1, currentTime - lastTime);

    scrollY = startScrollY - (clientY - startY);
    velocity = -(deltaY / deltaTime) * 16.6; // Velocity in px/frame

    lastY = clientY;
    lastTime = currentTime;
    lastMoveTime = currentTime;
    pauseAutoScroll();
  });

  window.addEventListener('mouseup', () => {
    if (isDragging) {
      isDragging = false;
      slider.classList.remove('about__stats-slider--dragging');
      // If user held drag static for more than 100ms before releasing, clear velocity
      if (performance.now() - lastMoveTime > 100) {
        velocity = 0;
      }
    }
  });

  // Touch drag events
  slider.addEventListener('touchstart', (e) => {
    isDragging = true;
    slider.classList.add('about__stats-slider--dragging');
    const clientY = e.touches[0].clientY;
    startY = clientY;
    lastY = clientY;
    lastTime = performance.now();
    startScrollY = scrollY;
    velocity = 0;
    pauseAutoScroll();
  }, { passive: true });

  slider.addEventListener('touchmove', (e) => {
    if (!isDragging) return;
    const clientY = e.touches[0].clientY;
    const currentTime = performance.now();
    const deltaY = clientY - lastY;
    const deltaTime = Math.max(1, currentTime - lastTime);

    scrollY = startScrollY - (clientY - startY);
    velocity = -(deltaY / deltaTime) * 16.6;

    lastY = clientY;
    lastTime = currentTime;
    lastMoveTime = currentTime;
    pauseAutoScroll();
  }, { passive: true });

  slider.addEventListener('touchend', () => {
    if (isDragging) {
      isDragging = false;
      slider.classList.remove('about__stats-slider--dragging');
      if (performance.now() - lastMoveTime > 100) {
        velocity = 0;
      }
    }
  });

  // Mouse wheel scroll event
  slider.addEventListener('wheel', (e) => {
    // Add impulse to velocity for wheel scrolling (smooth inertia)
    const wheelImpulse = e.deltaY * 0.08;
    velocity = Math.min(20, Math.max(-20, velocity + wheelImpulse));
    pauseAutoScroll();
    e.preventDefault(); // prevent page scroll when hovering over slider
  }, { passive: false });

  // Hover states: slow down or pause on hover
  slider.addEventListener('mouseenter', () => {
    if (!isInteracting) {
      autoScrollSpeed = 0.15; // slow down on hover for readability
    }
  });

  slider.addEventListener('mouseleave', () => {
    if (!isInteracting) {
      autoScrollSpeed = 0.5; // restore normal speed
    }
  });

  // Start loop
  animationFrameId = requestAnimationFrame(update);
}

// Initialize Stats Slider
initStatsSlider();

// ==========================================
// 10. Services Accordion Controller
// ==========================================
function initServicesAccordion() {
  const items = document.querySelectorAll('.services__item');
  items.forEach(item => {
    const header = item.querySelector('.services__header');
    if (!header) return;

    header.addEventListener('click', () => {
      const isActive = item.classList.contains('services__item--active');
      
      // Close all other items
      items.forEach(otherItem => {
        otherItem.classList.remove('services__item--active');
      });

      // Toggle current item
      if (!isActive) {
        item.classList.add('services__item--active');
      }
    });
  });
}

// Initialize Services Accordion
initServicesAccordion();

// ==========================================
// 11. Page Loading & Scroll Reveal Animation Controller
// ==========================================
function initPageAnimations() {
  // Preloader Logic
  const preloader = document.getElementById('preloader');
  const handlePageLoad = () => {
    if (preloader) {
      setTimeout(() => {
        preloader.classList.add('preloader--hidden');
      }, 600); // Small delay to show off preloader
    }
  };

  if (document.readyState === 'complete') {
    handlePageLoad();
  } else {
    window.addEventListener('load', handlePageLoad);
  }

  // Scroll Reveal Observer
  const revealElements = document.querySelectorAll('.reveal, .reveal-stagger');
  
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        if (entry.target.classList.contains('reveal')) {
          entry.target.classList.add('reveal--active');
        } else if (entry.target.classList.contains('reveal-stagger')) {
          entry.target.classList.add('reveal-stagger--active');
        }
        observer.unobserve(entry.target); // Unobserve once triggered
      }
    });
  }, {
    threshold: 0.15, // trigger when 15% of the element is visible
    rootMargin: '0px 0px -50px 0px' // slightly offset triggering point for premium effect
  });

  revealElements.forEach(el => {
    revealObserver.observe(el);
  });
}

// Initialize Page Animations
initPageAnimations();

// ==========================================
// 12. Custom Dot + Ring Cursor
// ==========================================
function initCustomCursor() {
  if (window.matchMedia('(pointer: coarse)').matches) return;

  const dot = document.createElement('div');
  dot.className = 'custom-cursor__dot';
  dot.setAttribute('aria-hidden', 'true');

  const ring = document.createElement('div');
  ring.className = 'custom-cursor__ring';
  ring.setAttribute('aria-hidden', 'true');

  document.body.appendChild(dot);
  document.body.appendChild(ring);
  document.body.classList.add('custom-cursor-active');

  const buttonSelector = '.btn, .header__cta, .lang-switcher__btn, .projects__filter-btn';
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let dotX = mouseX;
  let dotY = mouseY;
  let ringX = mouseX;
  let ringY = mouseY;
  let dotScale = 1;
  let ringScale = 1;
  let cursorOpacity = 0;
  let visible = false;
  let absorbActive = false;
  let hoveredButton = null;

  const setVisible = (isVisible) => {
    visible = isVisible;
  };

  const getAbsorbTarget = () => {
    if (!hoveredButton) return { x: mouseX, y: mouseY };

    const rect = hoveredButton.getBoundingClientRect();
    return {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2
    };
  };

  const updateButtonGlow = () => {
    if (!hoveredButton) return;

    const rect = hoveredButton.getBoundingClientRect();
    const x = ((mouseX - rect.left) / rect.width) * 100;
    const y = ((mouseY - rect.top) / rect.height) * 100;

    hoveredButton.style.setProperty('--cursor-absorb-x', `${x}%`);
    hoveredButton.style.setProperty('--cursor-absorb-y', `${y}%`);
  };

  const buildTransform = (x, y, scale) =>
    `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) scale(${scale})`;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    if (!visible) {
      dotX = mouseX;
      dotY = mouseY;
      ringX = mouseX;
      ringY = mouseY;
      setVisible(true);
    }

    if (absorbActive) updateButtonGlow();
  });

  document.addEventListener('mouseleave', () => setVisible(false));
  document.addEventListener('mouseenter', () => {
    if (mouseX || mouseY) setVisible(true);
  });

  document.addEventListener('mouseover', (e) => {
    const btn = e.target.closest(buttonSelector);
    if (!btn || hoveredButton === btn) return;

    if (hoveredButton) {
      hoveredButton.style.removeProperty('--cursor-absorb-x');
      hoveredButton.style.removeProperty('--cursor-absorb-y');
    }

    hoveredButton = btn;
    absorbActive = true;
    document.body.classList.add('custom-cursor--absorb');
    updateButtonGlow();
  });

  document.addEventListener('mouseout', (e) => {
    if (!hoveredButton || !hoveredButton.contains(e.target)) return;

    const related = e.relatedTarget;
    if (related && hoveredButton.contains(related)) return;

    hoveredButton.style.removeProperty('--cursor-absorb-x');
    hoveredButton.style.removeProperty('--cursor-absorb-y');
    hoveredButton = null;
    absorbActive = false;
    document.body.classList.remove('custom-cursor--absorb');
  });

  const ringEase = reducedMotion ? 1 : 0.15;

  function animateCursor() {
    const target = absorbActive ? getAbsorbTarget() : { x: mouseX, y: mouseY };
    const targetDotScale = absorbActive ? 0 : 1;
    const targetRingScale = absorbActive ? 0 : 1;
    const targetOpacity = visible ? (absorbActive ? 0 : 1) : 0;

    const pullEase = absorbActive ? 0.24 : ringEase;
    const dotEase = absorbActive ? 0.28 : 1;

    if (absorbActive) {
      dotX += (target.x - dotX) * dotEase;
      dotY += (target.y - dotY) * dotEase;
    } else {
      dotX = mouseX;
      dotY = mouseY;
    }

    ringX += (target.x - ringX) * pullEase;
    ringY += (target.y - ringY) * pullEase;

    const scaleEase = absorbActive ? 0.18 : 0.14;
    dotScale += (targetDotScale - dotScale) * scaleEase;
    ringScale += (targetRingScale - ringScale) * (scaleEase + 0.04);
    cursorOpacity += (targetOpacity - cursorOpacity) * 0.16;

    dot.style.transform = buildTransform(dotX, dotY, dotScale);
    ring.style.transform = buildTransform(ringX, ringY, ringScale);
    dot.style.opacity = cursorOpacity;
    ring.style.opacity = cursorOpacity * 0.9;

    requestAnimationFrame(animateCursor);
  }

  animateCursor();
}

initCustomCursor();
