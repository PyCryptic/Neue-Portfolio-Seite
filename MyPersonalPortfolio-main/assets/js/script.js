 lucide.createIcons();

        // ----------------------------------------------------
        // THEME SWITCHER LOGIC (Dark / Light Mode)
        // ----------------------------------------------------
        const themeBtn = document.getElementById('theme-btn');
        const themeIcon = document.getElementById('theme-icon');

        function updateThemeIcon() {
            if (document.documentElement.classList.contains('dark')) {
                themeIcon.setAttribute('data-lucide', 'sun');
            } else {
                themeIcon.setAttribute('data-lucide', 'moon');
            }
            lucide.createIcons();
        }

        function toggleTheme() {
            if (document.documentElement.classList.contains('dark')) {
                document.documentElement.classList.remove('dark');
                localStorage.setItem('theme', 'light');
            } else {
                document.documentElement.classList.add('dark');
                localStorage.setItem('theme', 'dark');
            }
            updateThemeIcon();
        }
        
        // Initialer Icon Update
        updateThemeIcon();


        // ----------------------------------------------------
        // LANGUAGE SWITCHER LOGIC (DE / EN)
        // ----------------------------------------------------
        const translations = {
            de: {
                nav_start: "Start",
                nav_skills: "Skills",
                nav_projects: "Projekte",
                status_available: "Available for Projects",
                hero_hi: "Hey, ich bin",
                hero_desc: "Erfolgreich abgeschlossener Fachinformatiker für Anwendungsentwicklung (SRH Neckargemünd). Im Webdesign bin ich seit 2020 aktiv und habe 2024 meine Begeisterung für Datenbanken und komplexe Softwarearchitekturen entdeckt.",
                btn_projects: "Meine Projekte",
                btn_contact: "Kontakt",
                term_res1: "Rasiel Moser | Web- & Softwareentwickler aus Bad Rappenau",
                term_res2_1: "[OK] Frontend Stack (HTML, CSS, JS, React, WP)",
                term_res2_2: "[OK] Backend & DB (PHP, MySQL, Java, Python)",
                term_res2_3: "[OK] Inklusion & Barrierefreiheit priorisiert",
                skills_title: "Technologien & Fähigkeiten",
                skills_desc: "Meine Programmiersprachen, Tools und konzeptionellen Schwerpunkte in der Softwareentwicklung.",
                cat_frontend: "Web & Frontend",
                cat_backend: "Backend & Datenbanken",
                cat_software: "Softwareentwicklung",
                cat_methods: "Praxis & Methoden",
                skill_architectures: "Softwarearchitekturen",
                skill_a11y: "Barrierefreiheit (A11y)",
                
                // --- PROJEKT 1 ---
                projects_title: "Projekte & Erfahrung",
                proj_subtitle: "Neckargemünd • Praktikum / Projektarbeit",
                proj_desc: "Mitarbeit in einem Unternehmen, das sich neben der Softwareentwicklung stark für <strong>Inklusion, Barrierefreiheit und die Förderung von Menschen mit Autismus</strong> einsetzt. Hier konnte ich mein Wissen erweitern und an Projekten arbeiten, die sowohl technisch als auch gesellschaftlich sinnvoll waren.",
                proj_li1: "<strong>Frontend & Layout:</strong> Konzeption der neuen Seitenstruktur und Umsetzung mit HTML, CSS, JavaScript und PHP.",
                proj_li2: "<strong>Sicheres Kontaktformular:</strong> Integration inklusive serverseitiger Validierung mit PHP und reCAPTCHA zum sicheren Datenhandling.",
                proj_li3: "<strong>Dynamische Galerie:</strong> Entwicklung eines Artikel-Bildersystems mit JavaScript und Modal-Funktionen.",
                proj_li4: "<strong>Content Management:</strong> Dynamische Inhalte durch Arrays, Event-Handling und DOM-Manipulation in JavaScript.",
                proj_btn: "Zur Innoversa Factory Website",
                proj_tech: "Verwendete Tech",

                // --- PROJEKT 3 (Geschäftsführer Portfolio) ---
                proj3_subtitle: "Teamprojekt • Webentwicklung & Design",
                proj3_desc: "Im Rahmen eines Gemeinschaftsprojekts mit meinem Kollegen haben wir eine Portfolio-Website für den Geschäftsführer der Innoversa Factory GmbH entwickelt. Der Fokus lag auf einer klaren Struktur, benutzerfreundlicher Navigation und einer ansprechenden Präsentation aller Inhalte – von der Startseite über Lebenslauf, Publikationen und Awards bis hin zu News.",
                proj3_li1: "<strong>Code-Optimierung & Design:</strong> Anpassung und Optimierung von JavaScript-Funktionen, gezielte CSS-Anpassungen sowie allgemeines Bugfixing auf der gesamten Website.",
                proj3_li2: "<strong>Interaktive Komponenten:</strong> Implementierung von modalen Bildergalerien, Smooth-Scrolling-Navigation und dynamischen Inhaltsaktualisierungen via JavaScript.",
                proj3_li3: "<strong>Inhaltsverwaltung & Rechtliches:</strong> Komplette Überarbeitung des „MINT“-Bereichs sowie Erstellung und kontinuierliche Pflege der rechtlichen Seiten (Impressum, Datenschutz).",
                proj3_btn: "Zum Portfolio",
                proj3_tech: "Verwendete Tech & Skills",

                interests_title: "Interessen & Ziele",
                interests_desc: "Mein Ziel ist es, praktische Erfahrungen zu sammeln und mich in allen Bereichen der Entwicklung weiterzuentwickeln.",
                tag_inclusion: "Inklusive Software",
                footer_privacy: "Datenschutzerklärung"
            },
            en: {
                nav_start: "Home",
                nav_skills: "Skills",
                nav_projects: "Projects",
                status_available: "Available for Projects",
                hero_hi: "Hey, I'm",
                hero_desc: "Successfully graduated IT specialist for application development (SRH Neckargemünd). I have been active in web design since 2020 and discovered my passion for databases and complex software architectures in 2024.",
                btn_projects: "My Projects",
                btn_contact: "Contact",
                term_res1: "Rasiel Moser | Web & Software Developer from Bad Rappenau",
                term_res2_1: "[OK] Frontend Stack (HTML, CSS, JS, React, WP)",
                term_res2_2: "[OK] Backend & DB (PHP, MySQL, Java, Python)",
                term_res2_3: "[OK] Inclusion & Accessibility prioritized",
                skills_title: "Technologies & Skills",
                skills_desc: "My programming languages, tools, and conceptual focuses in software development.",
                cat_frontend: "Web & Frontend",
                cat_backend: "Backend & Databases",
                cat_software: "Software Development",
                cat_methods: "Practices & Methods",
                skill_architectures: "Software Architectures",
                skill_a11y: "Accessibility (A11y)",
                
                // --- PROJEKT 1 ---
                projects_title: "Projects & Experience",
                proj_subtitle: "Neckargemünd • Internship / Project Work",
                proj_desc: "Worked in a company that, in addition to software development, is strongly committed to <strong>inclusion, accessibility, and supporting people with autism</strong>. Here I was able to expand my knowledge and work on projects that were both technically and socially meaningful.",
                proj_li1: "<strong>Frontend & Layout:</strong> Concept for the new page structure and implementation using HTML, CSS, JavaScript, and PHP.",
                proj_li2: "<strong>Secure Contact Form:</strong> Integration including server-side validation with PHP and reCAPTCHA for secure data handling.",
                proj_li3: "<strong>Dynamic Gallery:</strong> Development of an article image system with JavaScript and modal functions.",
                proj_li4: "<strong>Content Management:</strong> Dynamic content through arrays, event handling, and DOM manipulation in JavaScript.",
                proj_btn: "To Innoversa Factory Website",
                proj_tech: "Tech Stack Used",

                // --- PROJEKT 3 (Managing Director Portfolio) ---
                proj3_subtitle: "Team Project • Web Development & Design",
                proj3_desc: "As part of a collaborative project with my colleague, we developed a portfolio website for the Managing Director of Innoversa Factory GmbH. The focus was on a clear structure, user-friendly navigation, and an appealing presentation of all content – from the homepage, resume, publications, and awards to news.",
                proj3_li1: "<strong>Code Optimization & Design:</strong> Adapting and optimizing JavaScript functions, targeted CSS adjustments, and general bug fixing across the entire website.",
                proj3_li2: "<strong>Interactive Components:</strong> Implementation of modal image galleries, smooth scrolling navigation, and dynamic content updates via JavaScript.",
                proj3_li3: "<strong>Content Management & Legal:</strong> Complete revision of the “MINT” section, as well as creating and maintaining the legal pages (imprint, privacy policy).",
                proj3_btn: "To the Portfolio",
                proj3_tech: "Tech & Skills Used",

                interests_title: "Interests & Goals",
                interests_desc: "My goal is to gain practical experience and develop myself in all areas of development.",
                tag_inclusion: "Inclusive Software",
                footer_privacy: "Privacy Policy"
            }
        };
        let currentLang = localStorage.getItem('lang') || 'de';
        const langBtn = document.getElementById('lang-btn');

        function updateLangUI() {
            // Update Text Button
            langBtn.textContent = currentLang === 'de' ? 'EN' : 'DE';
            
            // Replace Texts
            document.querySelectorAll('[data-i18n]').forEach(el => {
                const key = el.getAttribute('data-i18n');
                if(translations[currentLang][key]) {
                    el.innerHTML = translations[currentLang][key];
                }
            });
        }

        function toggleLang() {
            currentLang = currentLang === 'de' ? 'en' : 'de';
            localStorage.setItem('lang', currentLang);
            updateLangUI();
        }

        // Initialize Language
        updateLangUI();


        // ----------------------------------------------------
        // TERMINAL ANIMATION
        // ----------------------------------------------------
        async function typeWriter(elementId, text, speed = 40) {
            const el = document.getElementById(elementId);
            el.innerHTML = ""; // Reset
            for (let i = 0; i < text.length; i++) {
                el.innerHTML += text.charAt(i);
                await new Promise(r => setTimeout(r, speed));
            }
        }

        async function runTerminalAnimation() {
            await new Promise(r => setTimeout(r, 1000));
            
            await typeWriter('typewriter-1', 'whoami');
            document.getElementById('cursor-1').classList.add('hidden');
            await new Promise(r => setTimeout(r, 300));
            document.getElementById('term-response-1').classList.remove('hidden');
            
            await new Promise(r => setTimeout(r, 800));
            document.getElementById('term-prompt-2').classList.remove('hidden');
            document.getElementById('cursor-2').classList.remove('hidden');
            
            await typeWriter('typewriter-2', './init_portfolio.sh');
            document.getElementById('cursor-2').classList.add('hidden');
            await new Promise(r => setTimeout(r, 400));
            document.getElementById('term-response-2').classList.remove('hidden');
            lucide.createIcons();
        }

        runTerminalAnimation();

        // ----------------------------------------------------
        // FADE IN ANIMATIONS (Scroll)
        // ----------------------------------------------------
        const observerOptions = { root: null, rootMargin: '0px', threshold: 0.15 };
        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    if(entry.target.classList.contains('fade-in-section')) {
                        entry.target.classList.add('is-visible');
                    }
                }
            });
        }, observerOptions);

        document.querySelectorAll('.fade-in-section').forEach((el) => {
            observer.observe(el);
        });