// --- MULTILINGUAL SUPPORT ---
const translations = {
    pt: {
        header_title: "PLÍNIO MABESI | DEV PORTFOLIO",
        doc_title: "Plínio Mabesi — Blockchain & Web3 Full-Stack Developer",
        nav_contact: "CONTATO",
        menu_home: "INÍCIO",
        menu_skills: "SKILLS",
        menu_experience: "EXPERIÊNCIA",
        menu_education: "FORMAÇÃO",
        menu_projects: "PROJETOS",
        menu_events: "EVENTOS",
        menu_contact: "CONTATO",
        status_active: "[STATUS: DISPONÍVEL]",
        role_title: "Blockchain & Web3 Full-Stack Developer",
        about_title: "Sobre mim",
        about_text_1: "Desenvolvedor Full-Stack especializado em Blockchain e Web3. Uno smart contracts, dApps e automações on-chain a interfaces web e mobile em React e TypeScript, passando por APIs, Firebase e fluxos assistidos por IA. Meu trabalho vai do contrato Solidity testado com Hardhat à aplicação que o coloca em uso.",
        about_text_2: "O portfólio reúne desde bibliotecas e ferramentas para desenvolvedores — como o Controllex e o Kit Skill, de skills para agentes de código — até produtos Web3 completos, como o Cerberus, de automação em DEX, publicados em apps.mabesi.dev. Cada projeto é aberto, documentado e entregue com testes e evidência de funcionamento.",
        btn_view_projects: "VER PROJETOS",
        skills_title: "Competências Técnicas",
        skill_blockchain: "Blockchain & Smart Contracts",
        skill_web3: "Desenvolvimento Web3",
        skill_fullstack: "Full-Stack JavaScript",
        skill_bc_1: "Contratos inteligentes — Solidity, Ethers.js",
        skill_bc_2: "Testes e deploy — Hardhat, OpenZeppelin",
        skill_bc_3: "Otimização de gas — métricas e regressão em CI",
        skill_bc_4: "Tokens e NFTs — ERC-20, ERC-721",
        skill_bc_5: "Segurança on-chain — permissões e revisão",
        skill_web3_1: "dApps e carteiras — autenticação e conexão",
        skill_web3_2: "Integração com contratos — eventos e transações",
        skill_web3_3: "Automação on-chain — monitoramento em tempo real",
        skill_web3_4: "Redes EVM — Ethereum, Polygon, BNB Chain",
        skill_web3_5: "Mercados e liquidez — DEX, DeFi, NFTs",
        skill_fs_1: "Front-end — React, Next.js, React Native",
        skill_fs_2: "Back-end — Node.js, Firebase, APIs REST",
        skill_fs_3: "Linguagem — TypeScript, JavaScript",
        skill_fs_4: "IA aplicada — skills, contexto e evals (Kit Skill)",
        skill_fs_5: "Entrega — testes, CI e Git",
        exp_title: "Experiência Profissional",
        exp_1_role: "Blockchain / Web3 Full-Stack Developer",
        exp_1_company: "Self-Employed",
        exp_1_desc: "Desenvolvimento independente de projetos blockchain pessoais e didáticos. Foco em contratos inteligentes Solidity, testes com Hardhat e desenvolvimento full-stack de dApps usando React e Next.js.",
        exp_2_role: "Especialista em Comunicações de Dados",
        exp_2_company: "Força Aérea Brasileira - FAB",
        exp_2_desc: "Operador de rádio e sistemas de comunicação de voz e dados aeroembarcados. Transmissão de dados e sistemas de telecomunicações.",
        exp_3_role: "Administrador de Rede",
        exp_3_company: "Força Aérea Brasileira - FAB",
        exp_3_desc: "Administração de rede, servidores Linux Debian virtualizados e suporte a estações de trabalho. Manutenção de sistemas PHP/MySQL.",
        education_title: "Formação Acadêmica & Certificações",
        edu_1_course: "Especialização em Desenvolvimento Web",
        edu_1_desc: "Foco em tecnologias web modernas, arquitetura de software e melhores práticas de engenharia.",
        edu_2_course: "Tecnólogo em Gestão de TI",
        edu_2_desc: "Gestão de sistemas de informação, processos de negócios e infraestrutura de TI.",
        edu_3_course: "Bacharelado em Sistemas de Informação",
        edu_3_desc: "Fundamentos de ciência da computação, desenvolvimento de sistemas e administração.",
        cert_title: "Certificações / Cursos de Extensão",
        projects_title: "Projetos em Destaque",
        proj_cerberus_desc: "Plataforma SaaS educacional para automação de operações em DEX. Web2 + Web3, autenticação segura e monitoramento de mercado.",
        proj_mysplit_desc: "App de divisão de despesas compartilhadas. Lógica de tempo real com Firebase, autenticação e estrutura completa.",
        proj_rcomp_desc: "Biblioteca abrangente de componentes React de alta qualidade, personalizáveis e acessíveis, desenvolvida para acelerar o desenvolvimento de aplicações web modernas.",
        proj_geana_desc: "Sistema de Análise de Sinais Eletrônicos. Interfaces para filtragem, análise e relatório de dados de radar.",
        proj_rdsim_desc: "Simulador de Painel de Controle de Rádio e Data Link. Componentes interativos para treinamento operacional.",
        proj_view_all: "VER TODOS OS PROJETOS",
        proj_view_all_desc: "Acesse o portfólio completo em apps.mabesi.dev",
        events_title: "Participação em Eventos",
        event_1_desc: "Terceira edição do maior evento de blockchain e finanças digitais da América Latina. Reuniu milhares de participantes, empresas e palestrantes para discutir Web3, tokenização, DeFi, NFTs, regulamentação e inovação em ativos digitais.",
        event_2_desc: "Edição ampliada do maior encontro Web3 da América Latina, reunindo empresas, investidores, desenvolvedores e reguladores. Aborda tokenização, IA aplicada a blockchain, finanças digitais, segurança, infraestrutura Web3 e tendências globais.",
        event_3_desc: "Principal conferência de Ethereum da América Latina. Inclui hackathon, workshops, palestras e atividades focadas em desenvolvedores e builders do ecossistema EVM. Reúne profissionais, empresas e comunidade global do Ethereum.",
        contact_title: "Entre em Contato",
        contact_subtitle: "Preencha o formulário abaixo para iniciar uma conversa.",
        form_name: "Nome",
        form_email: "Email",
        form_message: "Mensagem",
        form_submit: "ENVIAR MENSAGEM",
        form_success: "[SUCCESS] Mensagem enviada com sucesso.",
        form_error: "Não foi possível enviar agora. Tente novamente ou escreva para mabesiapps@gmail.com.",
        projects_error: "Não foi possível carregar os projetos agora. Veja todos em apps.mabesi.dev.",
        form_processing: "PROCESSANDO..."
    },
    en: {
        header_title: "PLÍNIO MABESI | DEV PORTFOLIO",
        doc_title: "Plínio Mabesi — Blockchain & Web3 Full-Stack Developer",
        nav_contact: "CONTACT",
        menu_home: "HOME",
        menu_skills: "SKILLS",
        menu_experience: "EXPERIENCE",
        menu_education: "EDUCATION",
        menu_projects: "PROJECTS",
        menu_events: "EVENTS",
        menu_contact: "CONTACT",
        status_active: "[STATUS: OPEN TO WORK]",
        role_title: "Blockchain & Web3 Full-Stack Developer",
        about_title: "About Me",
        about_text_1: "Full-Stack developer focused on Blockchain and Web3. I combine smart contracts, dApps, and on-chain automation with web and mobile interfaces in React and TypeScript, plus APIs, Firebase, and AI-assisted workflows. My work spans from a Solidity contract tested with Hardhat to the application that puts it to use.",
        about_text_2: "The portfolio ranges from developer libraries and tools — such as Controllex and Kit Skill, a set of skills for coding agents — to complete Web3 products like Cerberus, a DEX automation platform, all published at apps.mabesi.dev. Every project is open, documented, and shipped with tests and evidence that it works.",
        btn_view_projects: "VIEW PROJECTS",
        skills_title: "Technical Skills",
        skill_blockchain: "Blockchain & Smart Contracts",
        skill_web3: "Web3 Development",
        skill_fullstack: "Full-Stack JavaScript",
        skill_bc_1: "Smart contracts — Solidity, Ethers.js",
        skill_bc_2: "Testing and deployment — Hardhat, OpenZeppelin",
        skill_bc_3: "Gas optimization — metrics and CI regression",
        skill_bc_4: "Tokens and NFTs — ERC-20, ERC-721",
        skill_bc_5: "On-chain security — permissions and review",
        skill_web3_1: "dApps and wallets — authentication and connection",
        skill_web3_2: "Contract integration — events and transactions",
        skill_web3_3: "On-chain automation — real-time monitoring",
        skill_web3_4: "EVM networks — Ethereum, Polygon, BNB Chain",
        skill_web3_5: "Markets and liquidity — DEX, DeFi, NFTs",
        skill_fs_1: "Front-end — React, Next.js, React Native",
        skill_fs_2: "Back-end — Node.js, Firebase, REST APIs",
        skill_fs_3: "Language — TypeScript, JavaScript",
        skill_fs_4: "Applied AI — skills, context, and evals (Kit Skill)",
        skill_fs_5: "Delivery — tests, CI, and Git",
        exp_title: "Professional Experience",
        exp_1_role: "Blockchain / Web3 Full-Stack Developer",
        exp_1_company: "Self-Employed",
        exp_1_desc: "Independent development of personal and didactic blockchain projects. Focus on Solidity smart contracts, Hardhat testing, and full-stack dApp development using React and Next.js.",
        exp_2_role: "Data Communications Specialist",
        exp_2_company: "Brazilian Air Force - FAB",
        exp_2_desc: "Radio operator and airborne voice and data communication systems. Data transmission and telecommunications systems.",
        exp_3_role: "Network Administrator",
        exp_3_company: "Brazilian Air Force - FAB",
        exp_3_desc: "Network administration, virtualized Debian Linux servers, and workstation support. Maintenance of PHP/MySQL systems.",
        education_title: "Academic Background & Certifications",
        edu_1_course: "Specialization in Web Development",
        edu_1_desc: "Focus on modern web technologies, software architecture, and engineering best practices.",
        edu_2_course: "Technologist in IT Management",
        edu_2_desc: "Management of information systems, business processes, and IT infrastructure.",
        edu_3_course: "Bachelor in Information Systems",
        edu_3_desc: "Fundamentals of computer science, systems development, and administration.",
        cert_title: "Certifications / Extension Courses",
        projects_title: "Featured Projects",
        proj_cerberus_desc: "Educational SaaS platform for DEX operation automation. Web2 + Web3, secure authentication, and market monitoring.",
        proj_mysplit_desc: "Shared expense splitting app. Real-time logic using Firebase, authentication, and complete structure.",
        proj_rcomp_desc: "Biblioteca completa de componentes React de alta calidad, personalizables y accesibles, diseñada para acelerar el desarrollo de aplicaciones web modernas.",
        proj_geana_desc: "Electronic Signal Analysis System. Interfaces for filtering, analyzing, and reporting radar data.",
        proj_rdsim_desc: "Radio Control Panel & Data Link Simulator. Interactive components for operational training.",
        proj_view_all: "VIEW ALL PROJECTS",
        proj_view_all_desc: "Access the complete portfolio at apps.mabesi.dev",
        events_title: "Events Participation",
        event_1_desc: "Third edition of the largest blockchain and digital finance event in Latin America. Gathered thousands of participants, companies, and speakers to discuss Web3, tokenization, DeFi, NFTs, regulation, and innovation in digital assets.",
        event_2_desc: "Expanded edition of the largest Web3 meeting in Latin America, bringing together companies, investors, developers, and regulators. Covers tokenization, AI applied to blockchain, digital finance, security, Web3 infrastructure, and global trends.",
        event_3_desc: "Main Ethereum conference in Latin America. Includes hackathon, workshops, talks, and activities focused on developers and builders of the EVM ecosystem. Gathers professionals, companies, and the global Ethereum community.",
        contact_title: "Get in Touch",
        contact_subtitle: "Fill out the form below to start a conversation.",
        form_name: "Name",
        form_email: "Email",
        form_message: "Message",
        form_submit: "SEND MESSAGE",
        form_success: "[SUCCESS] Message sent successfully.",
        form_error: "Could not send right now. Try again or email mabesiapps@gmail.com.",
        projects_error: "Could not load the projects right now. See all of them at apps.mabesi.dev.",
        form_processing: "PROCESSING..."
    },
    es: {
        header_title: "PLÍNIO MABESI | DEV PORTFOLIO",
        doc_title: "Plínio Mabesi — Desarrollador Full-Stack Blockchain & Web3",
        nav_contact: "CONTACTO",
        menu_home: "INICIO",
        menu_skills: "SKILLS",
        menu_experience: "EXPERIENCIA",
        menu_education: "FORMACIÓN",
        menu_projects: "PROYECTOS",
        menu_events: "EVENTOS",
        menu_contact: "CONTACTO",
        status_active: "[STATUS: DISPONIBLE]",
        role_title: "Desarrollador Full-Stack Blockchain & Web3",
        about_title: "Sobre mí",
        about_text_1: "Desarrollador Full-Stack especializado en Blockchain y Web3. Combino smart contracts, dApps y automatizaciones on-chain con interfaces web y mobile en React y TypeScript, además de APIs, Firebase y flujos asistidos por IA. Mi trabajo va del contrato Solidity probado con Hardhat a la aplicación que lo pone en uso.",
        about_text_2: "El portafolio reúne desde bibliotecas y herramientas para desarrolladores —como Controllex y Kit Skill, un conjunto de skills para agentes de código— hasta productos Web3 completos, como Cerberus, de automatización en DEX, publicados en apps.mabesi.dev. Cada proyecto es abierto, documentado y entregado con pruebas y evidencia de funcionamiento.",
        btn_view_projects: "VER PROYECTOS",
        skills_title: "Competencias Técnicas",
        skill_blockchain: "Blockchain & Smart Contracts",
        skill_web3: "Desarrollo Web3",
        skill_fullstack: "Full-Stack JavaScript",
        skill_bc_1: "Contratos inteligentes — Solidity, Ethers.js",
        skill_bc_2: "Pruebas y despliegue — Hardhat, OpenZeppelin",
        skill_bc_3: "Optimización de gas — métricas y regresión en CI",
        skill_bc_4: "Tokens y NFTs — ERC-20, ERC-721",
        skill_bc_5: "Seguridad on-chain — permisos y revisión",
        skill_web3_1: "dApps y carteras — autenticación y conexión",
        skill_web3_2: "Integración con contratos — eventos y transacciones",
        skill_web3_3: "Automatización on-chain — monitoreo en tiempo real",
        skill_web3_4: "Redes EVM — Ethereum, Polygon, BNB Chain",
        skill_web3_5: "Mercados y liquidez — DEX, DeFi, NFTs",
        skill_fs_1: "Front-end — React, Next.js, React Native",
        skill_fs_2: "Back-end — Node.js, Firebase, APIs REST",
        skill_fs_3: "Lenguaje — TypeScript, JavaScript",
        skill_fs_4: "IA aplicada — skills, contexto y evals (Kit Skill)",
        skill_fs_5: "Entrega — pruebas, CI y Git",
        exp_title: "Experiencia Profesional",
        exp_1_role: "Blockchain / Web3 Full-Stack Developer",
        exp_1_company: "Self-Employed",
        exp_1_desc: "Desarrollo independiente de proyectos blockchain personales y didácticos. Enfoque en contratos inteligentes Solidity, pruebas con Hardhat y desarrollo full-stack de dApps usando React y Next.js.",
        exp_2_role: "Especialista en Comunicaciones de Datos",
        exp_2_company: "Fuerza Aérea Brasileña - FAB",
        exp_2_desc: "Operador de radio y sistemas de comunicación de voz y datos aerotransportados. Transmisión de datos y sistemas de telecomunicaciones.",
        exp_3_role: "Administrador de Red",
        exp_3_company: "Fuerza Aérea Brasileña - FAB",
        exp_3_desc: "Administración de red, servidores Linux Debian virtualizados y soporte a estaciones de trabajo. Mantenimiento de sistemas PHP/MySQL.",
        education_title: "Formación Académica y Certificaciones",
        edu_1_course: "Especialización en Desarrollo Web",
        edu_1_desc: "Enfoque en tecnologías web modernas, arquitectura de software y mejores prácticas de ingeniería.",
        edu_2_course: "Tecnólogo en Gestión de TI",
        edu_2_desc: "Gestión de sistemas de información, procesos de negocio e infraestructura de TI.",
        edu_3_course: "Licenciatura en Sistemas de Información",
        edu_3_desc: "Fundamentos de ciencias de la computación, desarrollo de sistemas y administración.",
        cert_title: "Certificaciones / Cursos de Extensión",
        projects_title: "Proyectos Destacados",
        proj_cerberus_desc: "Plataforma SaaS educativa para la automatización de operaciones en DEX. Web2 + Web3, autenticación segura y monitoreo de mercado.",
        proj_mysplit_desc: "App para dividir gastos compartidos. Lógica en tiempo real con Firebase, autenticación y estructura completa.",
        proj_rcomp_desc: "Biblioteca completa de componentes React de alta calidad, personalizables y accesibles, diseñada para acelerar el desarrollo de aplicaciones web modernas.",
        proj_geana_desc: "Sistema de Análisis de Señales Electrónicas. Interfaces para filtrado, análisis y reporte de datos de radar.",
        proj_rdsim_desc: "Simulador de Panel de Control de Radio y Data Link. Componentes interactivos para entrenamiento operativo.",
        proj_view_all: "VER TODOS LOS PROYECTOS",
        proj_view_all_desc: "Accede al portafolio completo en apps.mabesi.dev",
        events_title: "Participación en Eventos",
        event_1_desc: "Tercera edición del mayor evento de blockchain y finanzas digitales de América Latina. Reunió a miles de participantes, empresas y ponentes para discutir Web3, tokenización, DeFi, NFTs, regulación e innovación en activos digitales.",
        event_2_desc: "Edición ampliada del mayor encuentro Web3 de América Latina, reuniendo empresas, inversores, desarrolladores y reguladores. Aborda tokenización, IA aplicada a blockchain, finanzas digitales, seguridad, infraestructura Web3 y tendencias globales.",
        event_3_desc: "Principal conferencia de Ethereum de América Latina. Incluye hackathon, talleres, charlas y actividades enfocadas en desarrolladores y builders del ecosistema EVM. Reúne profesionales, empresas y comunidad global de Ethereum.",
        contact_title: "Ponte en Contacto",
        contact_subtitle: "Completa el formulario para iniciar una conversación.",
        form_name: "Nombre",
        form_email: "Email",
        form_message: "Mensaje",
        form_submit: "ENVIAR MENSAJE",
        form_success: "[SUCCESS] Mensaje enviado con éxito.",
        form_error: "No fue posible enviar ahora. Inténtalo de nuevo o escribe a mabesiapps@gmail.com.",
        projects_error: "No fue posible cargar los proyectos ahora. Míralos todos en apps.mabesi.dev.",
        form_processing: "PROCESANDO..."
    }
};

let currentLang = 'pt';
const LANG_STORAGE_KEY = 'mabesi-lang';
const HTML_LANG = { pt: 'pt-BR', en: 'en', es: 'es' };

function changeLanguage(lang) {
    if (!translations[lang]) lang = 'pt';
    currentLang = lang;
    document.documentElement.lang = HTML_LANG[lang] || lang;
    document.title = translations[lang].doc_title;

    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        if (translations[lang][key]) {
            element.textContent = translations[lang][key];
        }
    });

    // Persist preference (mesma chave usada em apps.mabesi.dev)
    try {
        localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch (error) {
        /* storage indisponível: o idioma vale só para esta visita */
    }

    updateLanguageButtons(lang);

    // Re-render project cards with new language
    renderFeaturedProjects();

    const projectsError = document.getElementById('projects-error');
    if (projectsError) projectsError.textContent = translations[lang].projects_error;
}

// Update language buttons visual state
function updateLanguageButtons(lang) {
    ['pt', 'en', 'es'].forEach(code => {
        const button = document.getElementById('lang-' + code);
        if (!button) return;

        const isActive = code === lang;
        button.classList.toggle('text-white', isActive);
        button.classList.toggle('text-text-muted', !isActive);
        button.setAttribute('aria-pressed', String(isActive));

        const flag = button.querySelector('.lang-flag');
        if (flag) flag.classList.toggle('grayscale', !isActive);
    });
}

// Load saved language or default to PT
document.addEventListener('DOMContentLoaded', () => {
    let savedLang = 'pt';
    try {
        savedLang = localStorage.getItem(LANG_STORAGE_KEY) || localStorage.getItem('preferredLang') || 'pt';
    } catch (error) {
        savedLang = 'pt';
    }
    changeLanguage(savedLang);
});

// --- FORM HANDLING ---
const contactForm = document.getElementById('contact-form');
const formMessage = document.getElementById('form-message');
const submitButton = document.getElementById('submit-button');
const sendIcon = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="w-6 h-6"><path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z"/><path d="m21.854 2.147-10.94 10.939"/></svg>';
const spinnerIcon = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="w-6 h-6 animate-spin"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>';

function setSubmitState(isLoading) {
    if (!submitButton) return;
    submitButton.disabled = isLoading;
    submitButton.innerHTML = isLoading
        ? `${spinnerIcon} <span>${translations[currentLang].form_processing}</span>`
        : `${sendIcon} <span data-i18n="form_submit">${translations[currentLang].form_submit}</span>`;
}

function showFormStatus(text, isError) {
    if (!formMessage) return;
    formMessage.textContent = text;
    formMessage.classList.toggle('form-status--error', Boolean(isError));
    formMessage.classList.remove('hidden');
    clearTimeout(showFormStatus.timer);
    showFormStatus.timer = setTimeout(() => formMessage.classList.add('hidden'), 8000);
}

if (contactForm) {
    contactForm.addEventListener('submit', async function (event) {
        event.preventDefault();
        setSubmitState(true);
        if (formMessage) formMessage.classList.add('hidden');

        try {
            const response = await fetch(contactForm.action, {
                method: 'POST',
                body: new FormData(contactForm),
                headers: { Accept: 'application/json' }
            });

            if (!response.ok) throw new Error('HTTP ' + response.status);

            const txID = 'MSG-' + Math.random().toString(36).substring(2, 6).toUpperCase();
            showFormStatus(`${translations[currentLang].form_success} ID: ${txID}.`, false);
            contactForm.reset();
        } catch (error) {
            console.error('Form error:', error);
            showFormStatus(translations[currentLang].form_error, true);
        } finally {
            setSubmitState(false);
        }
    });
}

// Fallback local para a foto de perfil
const portrait = document.querySelector('#intro-module img');
if (portrait) {
    portrait.addEventListener('error', function () {
        portrait.src = 'data:image/svg+xml;utf8,' + encodeURIComponent(
            '<svg xmlns="http://www.w3.org/2000/svg" width="350" height="343"><rect width="350" height="343" fill="#0F0F0F"/><text x="50%" y="56%" fill="#84CC16" font-family="Inter, sans-serif" font-size="96" font-weight="900" text-anchor="middle">PM</text></svg>'
        );
    }, { once: true });
}

// --- SCROLL & NAV ---
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
        const headerHeight = document.querySelector('header').offsetHeight;

        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - headerHeight - 30,
                behavior: 'smooth'
            });
        }
    });
});

const sections = document.querySelectorAll('.dashboard-section');
const navLinks = document.querySelectorAll('#floating-menu a');

function updateFloatingMenu() {
    let current = 'intro-module';
    const headerHeight = document.querySelector('header').offsetHeight;

    sections.forEach(section => {
        const sectionTop = section.offsetTop - headerHeight - 50;
        const sectionBottom = sectionTop + section.offsetHeight;
        if (window.scrollY >= sectionTop && window.scrollY < sectionBottom) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        // Remove text-accent-yellow from icon if not active
        const icon = link.querySelector('i');
        if (icon) icon.classList.remove('text-accent-yellow');

        if (link.getAttribute('data-section') === current) {
            link.classList.add('active');
            // Add text-accent-yellow to icon if active
            if (icon) icon.classList.add('text-accent-yellow');
        }
    });
}

window.addEventListener('scroll', updateFloatingMenu);
updateFloatingMenu();

// --- PROJECTS API INTEGRATION ---

// Category icons — mesmo conjunto usado em apps.mabesi.dev
const categoryIcons = {
    finance: '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="currentColor" opacity=".2"/><path d="M12 6.5v11M14.4 9.3c-.5-.8-1.4-1.3-2.4-1.3-1.4 0-2.5.8-2.5 2s1.1 1.8 2.5 2 2.5.8 2.5 2-1.1 2-2.5 2c-1 0-1.9-.5-2.4-1.3" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
    utilities: '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M9 3v5M15 3v5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M6.5 8h11v2.6a5.5 5.5 0 0 1-11 0V8z" fill="currentColor"/><path d="M12 16.2V21" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    productivity: '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M4 16.5 9.5 11l3.5 3.5L20 7.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M15 7.5h5v5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    ai: '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M12 3.2l1.7 4.6 4.6 1.7-4.6 1.7L12 15.8l-1.7-4.6L5.7 9.5l4.6-1.7L12 3.2z" fill="currentColor"/><path d="M18.6 14.6l.9 2.3 2.3.9-2.3.9-.9 2.3-.9-2.3-2.3-.9 2.3-.9.9-2.3z" fill="currentColor" opacity=".75"/></svg>',
    education: '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M4 5.4c1.8-1 4-1.1 8 .1v13c-4-1.2-6.2-1.1-8-.1V5.4z" fill="currentColor"/><path d="M20 5.4c-1.8-1-4-1.1-8 .1v13c4-1.2 6.2-1.1 8-.1V5.4z" fill="currentColor" opacity=".6"/></svg>',
    tools: '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M4 7h10M18.5 7H20M4 12h4M12 12h8M4 17h12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="16" cy="7" r="2.2" fill="currentColor"/><circle cx="10" cy="12" r="2.2" fill="currentColor"/><circle cx="18" cy="17" r="2.2" fill="currentColor"/></svg>',
    health: '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M12 20.6 4.9 13.8A4.8 4.8 0 0 1 11.7 7l.3.3.3-.3a4.8 4.8 0 0 1 6.8 6.8L12 20.6z" fill="currentColor"/><path d="M6.4 12.4h2.9l1.1-2.2 2.1 4.2 1.2-2h3.9" fill="none" stroke="#0F172A" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" opacity=".85"/></svg>',
    games: '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect x="2" y="8" width="20" height="9.5" rx="4.7" fill="currentColor" opacity=".9"/><path d="M7 10.6v3.2M5.4 12.2h3.2" stroke="#0F172A" stroke-width="1.6" stroke-linecap="round"/><circle cx="16.4" cy="11.2" r="1.15" fill="#0F172A"/><circle cx="18.4" cy="13.6" r="1.15" fill="#0F172A"/></svg>',
    blockchain: '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M12 3l7.5 4.3v8.4L12 20l-7.5-4.3V7.3L12 3z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M12 3v8.4l7.5 4.3M12 11.4 4.5 15.7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    library: '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect x="3.5" y="6" width="3.2" height="13" rx="1" fill="currentColor"/><rect x="8.4" y="4" width="3.2" height="15" rx="1" fill="currentColor" opacity=".8"/><rect x="13.3" y="7" width="3.2" height="12" rx="1" fill="currentColor" opacity=".6"/><path d="M18.4 8.6l2.2 10.2" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" opacity=".5"/></svg>',
    default: '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="2" fill="currentColor"/><rect x="14" y="3" width="7" height="7" rx="2" fill="currentColor" opacity=".7"/><rect x="3" y="14" width="7" height="7" rx="2" fill="currentColor" opacity=".7"/><rect x="14" y="14" width="7" height="7" rx="2" fill="currentColor" opacity=".45"/></svg>'
};

// Link icons — SVG no lugar dos PNGs
const linkIcons = {
    github: '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>',
    website: '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm1 16.057v-3.057h2.994c-.059 1.143-.212 2.24-.456 3.279-.823-.12-1.674-.188-2.538-.222zm1.957 2.162c-.499 1.33-1.159 2.497-1.957 3.456v-3.62c.666.028 1.319.081 1.957.164zm-1.957-7.219v-3.015c.868-.034 1.721-.103 2.548-.224.238 1.027.389 2.111.446 3.239h-2.994zm0-5.014v-3.661c.806.969 1.471 2.15 1.971 3.496-.642.084-1.3.137-1.971.165zm2.703-3.267c1.237.496 2.354 1.228 3.29 2.146-.642.234-1.311.442-2.019.607-.344-.992-.775-1.91-1.271-2.753zm-7.241 13.56c-.244-1.039-.398-2.136-.456-3.279h2.994v3.057c-.865.034-1.714.102-2.538.222zm2.538 1.776v3.62c-.798-.959-1.458-2.126-1.957-3.456.638-.083 1.291-.136 1.957-.164zm-2.994-7.055c.057-1.128.207-2.212.446-3.239.827.121 1.68.19 2.548.224v3.015h-2.994zm1.024-5.179c.5-1.346 1.165-2.527 1.97-3.496v3.661c-.671-.028-1.329-.081-1.97-.165zm-2.005-.35c-.708-.165-1.377-.373-2.018-.607.937-.918 2.053-1.65 3.29-2.146-.496.844-.927 1.762-1.272 2.753zm-.549 1.918c-.264 1.151-.434 2.36-.492 3.611h-3.933c.165-1.658.739-3.197 1.617-4.518.88.361 1.816.67 2.808.907zm.009 9.262c-.988.236-1.92.542-2.797.9-.89-1.328-1.471-2.879-1.637-4.551h3.934c.058 1.265.231 2.488.5 3.651zm.553 1.917c.342.976.768 1.881 1.257 2.712-1.223-.49-2.326-1.211-3.256-2.115.636-.229 1.299-.435 1.999-.597zm9.924 0c.7.163 1.362.367 1.999.597-.931.903-2.034 1.625-3.257 2.116.489-.832.915-1.737 1.258-2.713zm.553-1.917c.27-1.163.442-2.386.501-3.651h3.934c-.167 1.672-.748 3.223-1.638 4.551-.877-.358-1.81-.664-2.797-.9zm.501-5.651c-.058-1.251-.229-2.46-.492-3.611.992-.237 1.929-.546 2.809-.907.877 1.321 1.451 2.86 1.616 4.518h-3.933z"/></svg>',
    npm: '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path fill="#CB3837" d="M0 7.334v8h6.666v1.332H12v-1.332h12v-8H0zm6.666 6.664H5.334v-4H3.999v4H1.335V8.667h5.331v5.331zm4 0v1.336H8.001V8.667h5.334v5.332h-2.669v-.001zm12.001 0h-1.33v-4h-1.336v4h-1.335v-4h-1.33v4h-2.671V8.667h8.002v5.331zM10.665 10H12v2.667h-1.335V10z"/></svg>',
    playstore: '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path fill="#34A853" d="M3.609 1.814L13.792 12 3.609 22.186a1.966 1.966 0 01-.071-1.493V3.307c-.007-.522.154-1.032.428-1.493z"/><path fill="#FBBC04" d="M3.609 22.186L13.792 12l4.393 4.393-13.637 7.88a1.966 1.966 0 01-.939-.087z"/><path fill="#EA4335" d="M18.185 16.393l3.91-2.256c.538-.311.905-.885.905-1.537 0-.652-.367-1.226-.905-1.537l-3.91-2.256L13.792 12l4.393 4.393z"/><path fill="#4285F4" d="M3.609 1.814l13.637 7.88-4.454 2.306L3.609 1.814z"/></svg>',
    appstore: '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/></svg>'
};

const linkLabels = {
    pt: { github: 'GitHub', npm: 'npm', website: 'Site', playstore: 'Play Store', appstore: 'App Store' },
    en: { github: 'GitHub', npm: 'npm', website: 'Website', playstore: 'Play Store', appstore: 'App Store' },
    es: { github: 'GitHub', npm: 'npm', website: 'Sitio', playstore: 'Play Store', appstore: 'App Store' }
};

// Build complete URL from link value and pattern
function buildLink(linkValue, patternKey, linkPatterns) {
    if (!linkValue) return null;
    // If link starts with http, use it as-is (complete URL)
    if (linkValue.startsWith('http')) {
        return linkValue;
    }
    // Otherwise, concatenate with pattern
    return linkPatterns[patternKey] + linkValue;
}

function getLinkIcon(linkType) {
    return linkIcons[linkType] || '';
}

// Create project card HTML
function createProjectCard(project, linkPatterns, categories, currentLang) {
    const description = project.description[currentLang] || project.description.pt || project.description.en;

    const category = categories[project.categoryId];
    const categoryName = category ? (category.name[currentLang] || category.name.pt) : 'Projeto';
    const categoryIcon = categoryIcons[project.categoryId] || categoryIcons.default;

    // Build all available links
    const links = {};
    if (project.links) {
        Object.keys(project.links).forEach(linkType => {
            links[linkType] = buildLink(project.links[linkType], linkType, linkPatterns);
        });
    }

    // Same priority as apps.mabesi.dev: site, npm, Play Store, App Store, GitHub
    const linkOrder = ['website', 'npm', 'playstore', 'appstore', 'github'];
    const labels = linkLabels[currentLang] || linkLabels.pt;
    let linksHtml = '';
    linkOrder.forEach(linkType => {
        if (links[linkType]) {
            linksHtml += `
                <a href="${links[linkType]}" target="_blank" rel="noopener noreferrer"
                    class="project-card__link" aria-label="${labels[linkType]}">
                    ${getLinkIcon(linkType)}
                </a>
            `;
        }
    });

    const primary = links.website || links.npm || links.playstore || links.appstore || links.github;
    const title = primary
        ? `<a href="${primary}" target="_blank" rel="noopener noreferrer">${project.name}</a>`
        : project.name;

    return `
        <article class="project-card" data-category="${project.categoryId}">
            <div class="project-card__head">
                <span class="project-card__label">${project.image || project.name}</span>
                <span class="project-card__cat">${categoryIcon}<span>${categoryName}</span></span>
            </div>
            <div class="project-card__body">
                <h3 class="project-card__title">${title}</h3>
                <p class="project-card__desc">${description}</p>
                <div class="project-card__links">${linksHtml}</div>
            </div>
        </article>
    `;
}

// Global storage for API data
let projectsData = null;

// Load and render featured projects
async function loadFeaturedProjects() {
    try {
        const response = await fetch('https://apps.mabesi.dev/projects.json');
        const data = await response.json();

        // Store data globally for language switching
        projectsData = data;

        // Filter only featured projects and limit to first 5
        const featuredProjects = data.projects.filter(p => p.featured).slice(0, 5);

        if (featuredProjects.length === 0) {
            console.warn('No featured projects found');
            return;
        }

        // Render projects
        renderFeaturedProjects();

    } catch (error) {
        console.error('Error loading featured projects:', error);
        showProjectsError();
    }
}

// Aviso honesto quando o feed falha (o card "ver todos" continua na página)
function showProjectsError() {
    const grid = document.getElementById('featured-projects-grid');
    if (!grid || document.getElementById('projects-error')) return;

    const note = document.createElement('p');
    note.id = 'projects-error';
    note.className = 'text-text-muted text-sm md:col-span-2 lg:col-span-3';
    note.textContent = translations[currentLang].projects_error;
    grid.insertBefore(note, grid.firstChild);
}

// Render featured projects with current language
function renderFeaturedProjects() {
    if (!projectsData) return;

    const featuredProjects = projectsData.projects.filter(p => p.featured).slice(0, 5);

    // Get the grid container
    const grid = document.getElementById('featured-projects-grid');
    const viewAllCard = grid.querySelector('a[href="https://apps.mabesi.dev"]');

    // Remove only project cards (not the "View All" link)
    const existingCards = grid.querySelectorAll('.project-card');
    existingCards.forEach(card => card.remove());

    // Render each project card
    featuredProjects.forEach(project => {
        const cardHtml = createProjectCard(project, projectsData.linkPatterns, projectsData.categories, currentLang);
        const tempDiv = document.createElement('div');
        tempDiv.innerHTML = cardHtml.trim();
        const cardElement = tempDiv.firstChild;

        // Insert before the "View All" card
        grid.insertBefore(cardElement, viewAllCard);
    });

}

// Load projects when page loads
loadFeaturedProjects();
