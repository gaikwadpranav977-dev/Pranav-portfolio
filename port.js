// ==================================
// 1. PARTICLE BACKGROUND
// ==================================

const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

let stars = [];

function resize() {

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    stars = Array.from({ length: 130 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.5 + 0.3,
        speed: Math.random() * 0.5 + 0.1
    }));

}

function animateParticles() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    stars.forEach(star => {

        ctx.beginPath();

        ctx.arc(
            star.x,
            star.y,
            star.r,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = "#bde8ff";
        ctx.fill();

        star.y += star.speed;

        if (star.y > canvas.height) {

            star.y = 0;
            star.x = Math.random() * canvas.width;

        }

    });

    requestAnimationFrame(animateParticles);

}

resize();
animateParticles();

window.addEventListener("resize", resize);


// ==================================
// 2. SCROLL REVEAL
// ==================================

const observer = new IntersectionObserver(
    entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                // Animate skill bars
                entry.target
                    .querySelectorAll(".skill-fill")
                    .forEach(bar => {

                        bar.classList.add("animate");

                    });

                observer.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.15
    }
);

document.querySelectorAll(".reveal").forEach(element => {

    observer.observe(element);

});


/// heroprofile///

/* marvel-hero.js
   Put this right before </body>.
   Adds: title letters that assemble from chaos, a typing eyebrow,
   and a 3D tilt on the profile photo that follows the mouse. */

(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    const h1      = document.querySelector('.hero h1') || document.querySelector('h1');
    const eyebrow = document.querySelector('.eyebrow');
    const profile = document.querySelector('.hero-profile');

    const rand = n => (Math.random() * 2 - 1) * n;

    /* ---------- title: split into words, then letters ---------- */
    function splitTitle(el) {
        el.setAttribute('aria-label', el.textContent.trim().replace(/\s+/g, ' '));
        let c = 0;

        const scatter = node => {
            node.style.setProperty('--c', c++);
            node.style.setProperty('--dx', rand(180) + 'px');
            node.style.setProperty('--dy', rand(120) + 'px');
            node.style.setProperty('--rot', rand(140) + 'deg');
        };

        [...el.childNodes].forEach(node => {
            if (node.nodeType === 3) {                              // plain text
                const frag = document.createDocumentFragment();
                node.textContent.split(/(\s+)/).forEach(token => {
                    if (!token) return;
                    if (/^\s+$/.test(token)) {                      // keep real spaces so lines can wrap
                        frag.appendChild(document.createTextNode(' '));
                        return;
                    }
                    const word = document.createElement('span');
                    word.className = 'word';
                    word.setAttribute('aria-hidden', 'true');
                    [...token].forEach(ch => {
                        const s = document.createElement('span');
                        s.className = 'char';
                        s.textContent = ch;
                        scatter(s);
                        word.appendChild(s);
                    });
                    frag.appendChild(word);
                });
                el.replaceChild(frag, node);
            } else if (node.nodeType === 1 && node.tagName !== 'BR') { // e.g. the red .accent word
                node.classList.add('char', 'unit');
                node.setAttribute('aria-hidden', 'true');
                scatter(node);
            }
        });

        el.classList.add('is-split');
    }

    /* ---------- eyebrow: typewriter ---------- */
    function typeEyebrow(el) {
        const text = el.textContent.trim();
        el.setAttribute('aria-label', text);
        el.textContent = '';
        el.classList.add('is-typing');

        let i = 0;
        const tick = () => {
            el.textContent = text.slice(0, ++i);
            if (i < text.length) {
                setTimeout(tick, 40 + Math.random() * 40);
            } else {
                setTimeout(() => el.classList.remove('is-typing'), 900);
            }
        };
        setTimeout(tick, 500);
    }

    /* ---------- profile: smooth 3D tilt toward the mouse ---------- */
    function tiltProfile(el) {
        const stage = el.closest('.hero') || document.body;
        let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;
        const clamp = (v, m) => Math.max(-m, Math.min(m, v));

        const step = () => {
            cx += (tx - cx) * 0.08;
            cy += (ty - cy) * 0.08;
            el.style.setProperty('--tilt-x', cx.toFixed(2) + 'deg');
            el.style.setProperty('--tilt-y', cy.toFixed(2) + 'deg');
            raf = (Math.abs(tx - cx) > 0.05 || Math.abs(ty - cy) > 0.05)
                ? requestAnimationFrame(step) : 0;
        };

        stage.addEventListener('pointermove', e => {
            const r = el.getBoundingClientRect();
            const nx = (e.clientX - (r.left + r.width / 2))  / (innerWidth  / 2);
            const ny = (e.clientY - (r.top  + r.height / 2)) / (innerHeight / 2);
            ty = clamp(nx, 1) * 14;
            tx = clamp(-ny, 1) * 14;
            if (!raf) raf = requestAnimationFrame(step);
        });

        stage.addEventListener('pointerleave', () => {
            tx = ty = 0;
            if (!raf) raf = requestAnimationFrame(step);
        });
    }

    if (h1) splitTitle(h1);
    if (eyebrow) typeEyebrow(eyebrow);
    if (profile && matchMedia('(hover: hover)').matches) tiltProfile(profile);
})();

/* marvel-results.js  (v2 - timeline, no subjects, no average)
   Put this right before </body>.
   Edit the RESULTS list below - the timeline is built from it. */

(() => {
    /* show the two small numbers above the timeline? (true / false) */
    const SHOW_SUMMARY = true;

    /* ===================================================
       EDIT YOUR RESULTS HERE  (these are placeholder numbers)

       level     : name of the exam / course
       school    : school, board or university
       year      : year passed (shown big on the timeline)
       score     : your overall score
       outOf     : 100 for percentage, 10 for CGPA, etc.
       unit      : "%" or "CGPA" (shown under the number)
       grade     : optional tag, e.g. "Distinction", "First Class"
       highlight : optional tag, e.g. "Maths 98/100", "School topper"
       link      : optional link to a marksheet / certificate
       =================================================== */
    const RESULTS = [
        {
            level: "Class 10",
            school: "De Paul English Medium High School/SSC",
            year: "2022",
            score: 89.20, outOf: 100, unit: "%",
            grade: "Distinction",
            highlight: "",
            link: ""
        },
        {
            level: "Class 12",
            school: "Saraswati International College",
            year: "2024",
            score: 76.17, outOf: 100, unit: "%",
            grade: "First Class",
            highlight: "",
            link: ""
        },
        {
            level: "Degree",
            school: "Ajeenkya Dy Patil School Of Engenering ",
            year: "2024-2028",
            score: 8.9, outOf: 10, unit: "CGPA",
            grade: "First Class",
            highlight: "",
            link: ""
        }
    ];

    const root = document.getElementById('results-root');
    if (!root || !RESULTS.length) return;

    /* ---------- helpers ---------- */
    const esc = s => String(s).replace(/[&<>"']/g, c =>
        ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

    const decimals = n => Math.min(2, (String(n).split('.')[1] || '').length);
    const pct = r => (r.score / (r.outOf || 100)) * 100;

    const count = (value, dec) =>
        `<span data-count="${value}" data-dec="${dec}">${(0).toFixed(dec)}</span>`;

    /* ---------- optional summary ---------- */
    const best = Math.max(...RESULTS.map(pct));

    const stats = [
        { label: 'Qualifications', value: RESULTS.length,   dec: 0, suffix: '' },
        { label: 'Best score',     value: +best.toFixed(1), dec: 1, suffix: '%' }
    ];

    const summaryHTML = !SHOW_SUMMARY ? '' : `
        <div class="results-summary">
            ${stats.map((s, i) => `
            <div class="res-stat" style="--i:${i}">
                <b>${count(s.value, s.dec)}${s.suffix}</b>
                <small>${esc(s.label)}</small>
            </div>`).join('')}
        </div>`;

    /* ---------- timeline items ---------- */
    const itemHTML = r => {
        const tags = [
            r.grade     ? `<span class="res-tag">${esc(r.grade)}</span>`     : '',
            r.highlight ? `<span class="res-tag">${esc(r.highlight)}</span>` : '',
            r.year      ? `<span class="res-tag year-tag">${esc(r.year)}</span>` : ''
        ].join('');

        const link = r.link
            ? `<a class="res-link" href="${esc(r.link)}" target="_blank" rel="noopener">View marksheet &#8599;</a>`
            : '';

        return `
        <div class="res-item" style="--score:${pct(r).toFixed(2)}">
            <article class="result-card">
                <div class="res-head">
                    <div class="gauge-wrap">
                        <div class="gauge"></div>
                        <div class="gauge-num">
                            <div>${count(r.score, decimals(r.score))}</div>
                            <small>${esc(r.unit || '%')}</small>
                        </div>
                    </div>
                    <div class="res-meta">
                        <h3>${esc(r.level)}</h3>
                        <p>${esc(r.school)}</p>
                    </div>
                </div>
                <div class="res-tags">${tags}</div>
                ${link}
            </article>
            <span class="res-node"></span>
            <div class="res-year">${esc(r.year || '')}</div>
        </div>`;
    };

    root.innerHTML = `
        ${summaryHTML}
        <div class="results-timeline">${RESULTS.map(itemHTML).join('')}</div>`;

    /* ---------- number count-up ---------- */
    const counters = el => [...el.querySelectorAll('[data-count]')];

    function runCounter(el, delay) {
        const target = parseFloat(el.dataset.count);
        const dec = parseInt(el.dataset.dec, 10) || 0;
        const duration = 1700;

        el._t = setTimeout(() => {
            const start = performance.now();
            const tick = now => {
                const k = Math.min(1, (now - start) / duration);
                el.textContent = (target * (1 - Math.pow(1 - k, 3))).toFixed(dec);
                if (k < 1) el._raf = requestAnimationFrame(tick);
            };
            el._raf = requestAnimationFrame(tick);
        }, delay);
    }

    function resetCounter(el) {
        clearTimeout(el._t);
        cancelAnimationFrame(el._raf);
        el.textContent = (0).toFixed(parseInt(el.dataset.dec, 10) || 0);
    }

    function showFinal(el) {
        counters(el).forEach(c =>
            c.textContent = parseFloat(c.dataset.count).toFixed(parseInt(c.dataset.dec, 10) || 0));
    }

    /* ---------- play on enter, reset on leave ---------- */
    const items    = [...root.querySelectorAll('.res-stat, .res-item')];
    const timeline = root.querySelector('.results-timeline');
    const reduce   = matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduce || !('IntersectionObserver' in window)) {
        items.forEach(el => { el.classList.add('in-view'); showFinal(el); });
        timeline.classList.add('in-view');
        return;
    }

    const io = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            const el = entry.target;

            if (entry.isIntersecting && entry.intersectionRatio >= 0.2) {
                if (el.classList.contains('in-view')) return;
                el.classList.add('in-view');
                const i = parseInt(el.style.getPropertyValue('--i'), 10) || 0;
                const delay = el.matches('.res-stat') ? i * 120 + 300 : 700;
                counters(el).forEach(c => runCounter(c, delay));
            } else if (!entry.isIntersecting) {
                el.classList.remove('in-view');
                counters(el).forEach(resetCounter);
            }
        });
    }, { threshold: [0, 0.2], rootMargin: '0px 0px -8% 0px' });

    items.forEach(el => io.observe(el));

    /* the glowing line is tall, so it just needs to be touched */
    new IntersectionObserver(entries => {
        entries.forEach(e => e.target.classList.toggle('in-view', e.isIntersecting));
    }, { threshold: 0 }).observe(timeline);
})();



// ==================================
// PROJECT CARDS: keypad, 3D tilt, cursor glow, per-card text effects
// (data-fx on each .project-card picks the text animation)
// ==================================

(function () {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // script-driven title effects
    const SCRAMBLE = {
        decode: { pool: '▀▄█▌▐░▒▓', random: true,  step: 40 },
        digits: { pool: '0123456789+-×÷=.#%', random: false, step: 35 }
    };

    function splitChars(el) {
        const text = el.textContent.trim();
        el.setAttribute('aria-label', text);
        el.textContent = '';
        const out = [];
        Array.from(text).forEach((c, i) => {
            const s = document.createElement('span');
            s.className = 'ch';
            s.setAttribute('aria-hidden', 'true');
            s.style.setProperty('--i', i);
            s.dataset.c = c;
            s.textContent = c;
            el.appendChild(s);
            out.push(s);
        });
        el.style.setProperty('--n', out.length);
        return out;
    }

    function splitWords(el) {
        const words = el.textContent.trim().split(/\s+/);
        el.textContent = '';
        words.forEach((w, i) => {
            const s = document.createElement('span');
            s.className = 'wd';
            s.style.setProperty('--i', i);
            s.textContent = w;
            el.appendChild(s);
            if (i < words.length - 1) el.appendChild(document.createTextNode(' '));
        });
    }

    function scrambleChars(chs, cfg, state) {
        clearInterval(state.t);
        const finals = chs.map(c => c.dataset.c);
        const order = chs.map((_, i) => i);
        if (cfg.random) order.sort(() => Math.random() - 0.5);
        const rank = [];
        order.forEach((idx, r) => { rank[idx] = r; });
        const total = chs.length * 1.5 + 6;
        let f = 0;
        state.t = setInterval(() => {
            chs.forEach((c, i) => {
                if (finals[i] === ' ') return;
                c.textContent = f > rank[i] * 1.5 + 4
                    ? finals[i]
                    : cfg.pool[Math.floor(Math.random() * cfg.pool.length)];
            });
            if (++f > total) {
                clearInterval(state.t);
                chs.forEach((c, i) => { c.textContent = finals[i]; });
            }
        }, cfg.step);
    }

    document.querySelectorAll('.project-card').forEach(card => {
        const tilt = card.querySelector('.pc-tilt');
        const keysWrap = card.querySelector('.pc-keys');
        const titleEl = card.querySelector('.pc-title');
        const descEl = card.querySelector('.pc-body p');
        const link = card.querySelector('.pc-link');
        if (!tilt || !keysWrap || !titleEl || !link) return;

        const fx = card.dataset.fx || '';
        const chs = splitChars(titleEl);
        if (descEl) splitWords(descEl);

        // keypad
        Array.from(card.dataset.keys || '789÷456×123−0.=+').slice(0, 16).forEach(ch => {
            const k = document.createElement('div');
            k.className = 'pc-key';
            k.textContent = ch;
            keysWrap.appendChild(k);
        });
        const keys = [...keysWrap.children];

        // restart the text effect
        const state = { t: 0 };
        function runFx() {
            if (reduce) return;
            card.classList.remove('fx-run');
            void card.offsetWidth;            // force reflow so animations restart
            card.classList.add('fx-run');
            if (SCRAMBLE[fx]) scrambleChars(chs, SCRAMBLE[fx], state);
        }
        function resetFx() {
            card.classList.remove('fx-run');
            clearInterval(state.t);
            chs.forEach(c => { c.textContent = c.dataset.c; });
        }

        // cursor tracking, throttled with requestAnimationFrame
        let raf = 0, last = null;
        function update() {
            raf = 0;
            const e = last;
            const r = tilt.getBoundingClientRect();
            const x = e.clientX - r.left;
            const y = e.clientY - r.top;

            tilt.style.setProperty('--ry', ((x / r.width - 0.5) * 16).toFixed(2) + 'deg');
            tilt.style.setProperty('--rx', (-(y / r.height - 0.5) * 16).toFixed(2) + 'deg');
            tilt.style.setProperty('--mx', x + 'px');
            tilt.style.setProperty('--my', y + 'px');

            keys.forEach(k => {
                const kr = k.getBoundingClientRect();
                const d = Math.hypot(e.clientX - (kr.left + kr.width / 2),
                                     e.clientY - (kr.top + kr.height / 2));
                const v = Math.max(0, 1 - d / 130);
                k.style.setProperty('--k', (v * v).toFixed(3));
            });

            const lr = link.getBoundingClientRect();
            const lx = e.clientX - (lr.left + lr.width / 2);
            const ly = e.clientY - (lr.top + lr.height / 2);
            const near = Math.hypot(lx, ly) < 110 && !link.classList.contains('is-soon');
            link.style.setProperty('--lx', near ? (lx * 0.3).toFixed(1) + 'px' : '0px');
            link.style.setProperty('--ly', near ? (ly * 0.3).toFixed(1) + 'px' : '0px');
        }

        card.addEventListener('pointermove', e => {
            if (e.pointerType !== 'mouse' || reduce) return;
            last = e;
            if (!raf) raf = requestAnimationFrame(update);
        });

        card.addEventListener('pointerenter', e => {
            if (e.pointerType !== 'mouse') return;
            card.classList.add('is-active');
            runFx();
        });

        card.addEventListener('pointerleave', () => {
            card.classList.remove('is-active');
            resetFx();
            ['--rx', '--ry', '--lx', '--ly'].forEach(p => tilt.style.removeProperty(p));
            keys.forEach(k => k.style.setProperty('--k', 0));
        });
    });
})();




// ==================================
// 3. 3D CARD HOVER EFFECT
// ==================================

document.querySelectorAll(".card:not(.project-card)").forEach(card => {

    card.addEventListener("mousemove", event => {

        const rect = card.getBoundingClientRect();

        const x =
            (event.clientX - rect.left) / rect.width - 0.5;

        const y =
            (event.clientY - rect.top) / rect.height - 0.5;

        card.style.transform = `
            perspective(800px)
            rotateY(${x * 10}deg)
            rotateX(${-y * 10}deg)
            translateY(-5px)
        `;

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "";

    });

});


/* ===== MARVEL 3D CARD TILT ===== */

document.querySelectorAll("[data-tilt]").forEach(card => {

    card.addEventListener("mousemove", e => {
        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (centerY - y) / 15;
        const rotateY = (x - centerX) / 15;

        card.style.transform =
            `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.03,1.03,1.03)`;
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform =
            "perspective(1000px) rotateX(0) rotateY(0) scale3d(1,1,1)";
    });

});



// ==================================
// 4. MOBILE NAVIGATION
// ==================================

const menu = document.getElementById("menu");
const nav = document.getElementById("nav");

menu.addEventListener("click", () => {

    nav.classList.toggle("open");

});

document.querySelectorAll("#nav a").forEach(link => {

    link.addEventListener("click", () => {

        nav.classList.remove("open");

    });

});

/* ===== MARVEL 3D CARD TILT ===== */

document.querySelectorAll("[data-tilt]").forEach(card => {

    card.addEventListener("mousemove", e => {
        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = (centerY - y) / 15;
        const rotateY = (x - centerX) / 15;

        card.style.transform =
            `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.03,1.03,1.03)`;
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform =
            "perspective(1000px) rotateX(0) rotateY(0) scale3d(1,1,1)";
    });

});



//Email//


// =====================================
// STARK EMAIL SYSTEM
// =====================================


/* ==========================================
   STARK COMMUNICATION SYSTEM
   EMAIL MODAL + EMAILJS INTEGRATION
========================================== */

// ==========================================
// 1. SELECT HTML ELEMENTS
// ==========================================

const emailModal = document.getElementById("emailModal");
const openEmail = document.getElementById("openEmailForm");
const closeEmail = document.getElementById("closeEmail");

const emailForm = document.getElementById("emailForm");
const emailStatus = document.getElementById("emailStatus");


// ==========================================
// 2. EMAILJS CONFIGURATION
// ==========================================

// Replace these with your actual EmailJS credentials

const EMAILJS_SERVICE_ID = "service_ra8hu25";
const EMAILJS_TEMPLATE_ID = "template_ynhxplt";
const EMAILJS_PUBLIC_KEY = "odPYFigZoUm1XkVI0";


// ==========================================
// 3. INITIALIZE EMAILJS
// ==========================================

if (typeof emailjs !== "undefined") {

    emailjs.init({
        publicKey: EMAILJS_PUBLIC_KEY
    });

} else {

    console.error("EmailJS library not loaded!");

}


// ==========================================
// 4. OPEN EMAIL MODAL
// ==========================================

if (openEmail && emailModal) {

    openEmail.addEventListener("click", () => {

        emailModal.classList.add("active");

        document.body.style.overflow = "hidden";

    });

}


// ==========================================
// 5. CLOSE EMAIL MODAL
// ==========================================

function closeEmailModal() {

    emailModal.classList.remove("active");

    document.body.style.overflow = "auto";

}

if (closeEmail) {

    closeEmail.addEventListener("click", closeEmailModal);

}


// ==========================================
// 6. CLICK OUTSIDE TO CLOSE
// ==========================================

if (emailModal) {

    emailModal.addEventListener("click", (e) => {

        if (e.target === emailModal) {

            closeEmailModal();

        }

    });

}


// ==========================================
// 7. ESCAPE KEY TO CLOSE
// ==========================================

document.addEventListener("keydown", (e) => {

    if (e.key === "Escape" && emailModal) {

        closeEmailModal();

    }

});


// ==========================================
// 8. SEND EMAIL DIRECTLY TO GMAIL
// ==========================================


// ==========================================
// 8. EMAILJS TRANSMISSION - DEBUG VERSION
// ==========================================

if (emailForm) {
    emailForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const sendButton = emailForm.querySelector(".send-email-btn");
        const originalText = sendButton?.textContent || "SEND TRANSMISSION";

        if (typeof emailjs === "undefined") {
            emailStatus.textContent = "EMAILJS LIBRARY NOT LOADED ❌";
            return;
        }

        sendButton.disabled = true;
        sendButton.textContent = "TRANSMITTING...";
        emailStatus.textContent = "CONNECTING TO STARK NETWORK...";

        try {
            const response = await emailjs.sendForm(
                EMAILJS_SERVICE_ID,
                EMAILJS_TEMPLATE_ID,
                emailForm
            );

            console.log("EMAIL SUCCESS:", response);

            emailStatus.textContent = "TRANSMISSION SUCCESSFUL ⚡";
            emailForm.reset();

        } catch (error) {
            console.error("EMAIL ERROR:", error);

            emailStatus.textContent =
                "ERROR: " + (error.text || error.message || JSON.stringify(error));

        } finally {
            if (sendButton) {
                sendButton.disabled = false;
                sendButton.textContent = originalText;
            }
        }
    });
}



/* ==========================================
   P.A.N.Y.A. - PERSONAL AI ASSISTANT
   Hybrid Portfolio + General Knowledge
   Text + Voice Interaction
========================================== */

// ==========================================
// 1. ELEMENTS
// ==========================================

const launcher = document.getElementById("panya-launcher");
const windowBox = document.getElementById("panya-window");
const closeBtn = document.getElementById("panya-close");
const minimizeBtn = document.getElementById("panya-minimize");

const form = document.getElementById("panya-form");
const input = document.getElementById("panya-user-input");
const messages = document.getElementById("panya-messages");

const micBtn = document.getElementById("panya-mic");
const voiceStatus = document.getElementById("panya-voice-status");
const systemStatus = document.getElementById("panya-system-status");


// ==========================================
// 2. PORTFOLIO KNOWLEDGE BASE
// EDIT THESE DETAILS
// ==========================================

const PANYA_DATA = {

    name: "Pranav Gaikwad",

    role: "Computer Science Student and Developer",

    education: "Third-year Computer Science student",

    skills: [
        "Python",
        "HTML",
        "CSS",
        "JavaScript",
        "NumPy",
        "AI and Machine Learning",
        "Web Development"
    ],

    projects: [
        "StudyMate AI - Personal AI study assistant",
        "Personal Portfolio Website - Marvel cinematic design",
        "AI-based development projects"
    ],

    interests: [
        "Artificial Intelligence",
        "Machine Learning",
        "Web Development",
        "Software Engineering"
    ],

    email: "YOUR_EMAIL@gmail.com",

    resume: "resume.pdf",

    github: "YOUR_GITHUB_URL",

    linkedin: "YOUR_LINKEDIN_URL"
};


// ==========================================
// 3. OPEN / CLOSE WINDOW
// ==========================================

function openPanya() {

    windowBox.classList.remove("panya-hidden");

    input.focus();
}

function closePanya() {

    windowBox.classList.add("panya-hidden");

    stopListening();
}

launcher.addEventListener("click", () => {

    if (windowBox.classList.contains("panya-hidden")) {
        openPanya();
    } else {
        closePanya();
    }

});

closeBtn.addEventListener("click", closePanya);

minimizeBtn.addEventListener("click", closePanya);


// ==========================================
// 4. DISPLAY MESSAGES
// ==========================================

function addMessage(message, sender = "bot") {

    const wrapper = document.createElement("div");

    wrapper.className =
        sender === "user"
            ? "panya-message panya-user"
            : "panya-message panya-bot";

    const avatar = document.createElement("div");
    avatar.className = "panya-avatar";
    avatar.textContent = sender === "user" ? "U" : "P";

    const bubble = document.createElement("div");
    bubble.className = "panya-bubble";

    const name = document.createElement("strong");
    name.textContent = sender === "user" ? "YOU" : "PANYA";

    const paragraph = document.createElement("p");
    paragraph.textContent = message;

    bubble.append(name, paragraph);
    wrapper.append(avatar, bubble);

    messages.appendChild(wrapper);

    messages.scrollTop = messages.scrollHeight;
}


// ==========================================
// 5. PANYA INTELLIGENCE
// ==========================================

function getPanyaResponse(question) {

    const q = question.toLowerCase().trim();

    // GREETINGS

    if (/^(hi|hello|hey|hii|good morning|good evening)\b/.test(q)) {
        return "Hello! I am PANYA, Pranav's personal AI assistant. How can I help you today?";
    }

    // IDENTITY

    if (
        q.includes("who are you") ||
        q.includes("your name") ||
        q.includes("what is panya")
    ) {
        return "I am PANYA, Personal AI Navigation and You Assistant. I help visitors discover Pranav's portfolio and answer general questions.";
    }

    // ABOUT

    if (
        q.includes("about pranav") ||
        q.includes("who is pranav") ||
        q.includes("introduce pranav") ||
        q.includes("about you") ||
        q.includes("tell me about")
    ) {
        return `${PANYA_DATA.name} is a ${PANYA_DATA.role}. He is currently pursuing ${PANYA_DATA.education}. His interests include AI, technology and building innovative software projects.`;
    }

    // EDUCATION

    if (
        q.includes("education") ||
        q.includes("college") ||
        q.includes("study") ||
        q.includes("degree")
    ) {
        return `Pranav is a ${PANYA_DATA.education}. He is exploring computer science, software development and artificial intelligence.`;
    }

    // SKILLS

    if (
        q.includes("skill") ||
        q.includes("technology") ||
        q.includes("programming language") ||
        q.includes("tech stack")
    ) {
        return `Pranav's technical skills include: ${PANYA_DATA.skills.join(", ")}.`;
    }

    // PROJECTS

    if (
        q.includes("project") ||
        q.includes("work") ||
        q.includes("built") ||
        q.includes("developed")
    ) {
        return `Here are some of Pranav's projects: ${PANYA_DATA.projects.join("; ")}.`;
    }

    // STUDYMATE

    if (
        q.includes("studymate") ||
        q.includes("study mate")
    ) {
        return "StudyMate AI is Pranav's personal AI study assistant project. It is designed to help students with their learning and study workflow.";
    }

    // INTERESTS

    if (
        q.includes("interest") ||
        q.includes("passion") ||
        q.includes("career goal")
    ) {
        return `Pranav is interested in ${PANYA_DATA.interests.join(", ")}.`;
    }

    // RESUME

    if (
        q.includes("resume") ||
        q.includes("cv")
    ) {
        return `You can access Pranav's resume here: ${PANYA_DATA.resume}`;
    }

    // CONTACT

    if (
        q.includes("contact") ||
        q.includes("email") ||
        q.includes("hire") ||
        q.includes("reach")
    ) {
        return `You can contact Pranav through ${PANYA_DATA.email}. LinkedIn: ${PANYA_DATA.linkedin}`;
    }

    // GITHUB

    if (q.includes("github") || q.includes("source code")) {
        return `Explore Pranav's GitHub profile: ${PANYA_DATA.github}`;
    }

    // LINKEDIN

    if (q.includes("linkedin")) {
        return `Connect with Pranav on LinkedIn: ${PANYA_DATA.linkedin}`;
    }

    // GENERAL KNOWLEDGE - BUILT-IN RESPONSES

    if (q.includes("what is artificial intelligence") || q === "what is ai") {
        return "Artificial Intelligence is a field of computer science that develops systems capable of performing tasks such as learning, reasoning and understanding language.";
    }

    if (q.includes("what is machine learning")) {
        return "Machine Learning is a branch of AI that enables computers to learn patterns from data and make predictions without being explicitly programmed for every task.";
    }

    if (q.includes("what is python")) {
        return "Python is a high-level programming language widely used in automation, web development, data science and artificial intelligence.";
    }

    if (q.includes("what is html")) {
        return "HTML stands for HyperText Markup Language. It defines the structure and content of web pages.";
    }

    if (q.includes("what is javascript")) {
        return "JavaScript is a programming language used to make websites interactive and build applications.";
    }

    if (q.includes("what is css")) {
        return "CSS stands for Cascading Style Sheets. It controls the visual appearance, layout and animations of websites.";
    }

    if (q.includes("what is computer science")) {
        return "Computer Science is the study of computation, programming, algorithms, software and computer systems.";
    }

    if (q.includes("thank")) {
        return "You're welcome! It was my pleasure assisting you.";
    }

    if (
        q.includes("bye") ||
        q.includes("goodbye")
    ) {
        return "Goodbye! Thank you for exploring Pranav's portfolio. Have a great day!";
    }

    // HYBRID FALLBACK

    return "That's an interesting question! I can answer questions about Pranav's portfolio and some general technology topics. For broader questions, connect me to an AI API to enable full conversational intelligence.";
}


// ==========================================
// 6. VOICE OUTPUT
// ==========================================

let voiceEnabled = true;

function speakPanya(text) {

    if (!voiceEnabled || !("speechSynthesis" in window)) {
        return;
    }

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(text);

    speech.lang = "en-IN";
    speech.rate = 0.92;
    speech.pitch = 0.85;
    speech.volume = 1;

    const voices = speechSynthesis.getVoices();

    const voice = voices.find(v =>
        v.lang.toLowerCase() === "en-in"
    );

    if (voice) {
        speech.voice = voice;
    }

    speechSynthesis.speak(speech);
}


// ==========================================
// 7. PROCESS USER QUESTION
// ==========================================

function processPanyaQuestion(question) {

    if (!question.trim()) return;

    addMessage(question, "user");

    const answer = getPanyaResponse(question);

    setTimeout(() => {

        addMessage(answer, "bot");

        speakPanya(answer);

    }, 350);
}


//==================================================
// GIT-HUB///////////////////////


// Refresh GitHub contribution graph every hour

const githubGraph = document.getElementById("github-calendar");

if (githubGraph) {
    setInterval(() => {
        const graphURL = new URL(githubGraph.src);
        graphURL.searchParams.set("refresh", Date.now());
        githubGraph.src = graphURL.toString();
    }, 60 * 60 * 1000);
}

// ==========================================
// 8. TEXT CHAT
// ==========================================

form.addEventListener("submit", (e) => {

    e.preventDefault();

    const question = input.value.trim();

    if (!question) return;

    input.value = "";

    processPanyaQuestion(question);

});


// ==========================================
// 9. QUICK QUESTIONS
// ==========================================

document.querySelectorAll("[data-panya-question]")
    .forEach(button => {

        button.addEventListener("click", () => {

            const question = button.dataset.panyaQuestion;

            processPanyaQuestion(question);

        });

    });


// ==========================================
// 10. VOICE RECOGNITION
// ==========================================

const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

let recognition = null;
let isListening = false;

if (SpeechRecognition) {

    recognition = new SpeechRecognition();

    recognition.lang = "en-IN";
    recognition.continuous = true;
    recognition.interimResults = false;

    recognition.onstart = () => {

        isListening = true;

        micBtn.classList.add("listening");

        voiceStatus.textContent =
            'LISTENING... SAY "HEY PANYA"';

        systemStatus.textContent = "● VOICE ACTIVE";
    };

    recognition.onresult = (event) => {

        const result =
            event.results[event.results.length - 1];

        if (!result.isFinal) return;

        let spokenText = result[0].transcript
            .trim()
            .toLowerCase();

        // WAKE WORD

        const wakePattern = /^(hey\s+)?panya[\s,.!?-]*/i;

        const hasWakeWord = wakePattern.test(spokenText);

        if (hasWakeWord) {

            spokenText = spokenText.replace(
                wakePattern,
                ""
            ).trim();

            if (!spokenText) {

                const greeting =
                    "Yes, I'm listening. How may I assist you?";

                addMessage(greeting, "bot");

                speakPanya(greeting);

                voiceStatus.textContent = "PANYA ACTIVATED";

                return;
            }
        }

        // Ignore unrelated speech unless voice mode is
        // actively enabled and a wake word was spoken.

        if (!hasWakeWord) return;

        // Stop listening before speaking the answer.

        stopListening();

        if (spokenText) {

            input.value = spokenText;

            processPanyaQuestion(spokenText);
        }
    };

    recognition.onerror = (event) => {

        voiceStatus.textContent =
            event.error === "not-allowed"
                ? "MICROPHONE PERMISSION DENIED"
                : "VOICE ERROR: " + event.error;

    };

    recognition.onend = () => {

        isListening = false;

        micBtn.classList.remove("listening");

        systemStatus.textContent = "● SYSTEM ONLINE";

        if (voiceStatus.textContent.includes("LISTENING")) {
            voiceStatus.textContent = "VOICE SYSTEM STANDBY";
        }
    };

} else {

    micBtn.disabled = true;

    voiceStatus.textContent =
        "VOICE RECOGNITION NOT SUPPORTED";
}


// ==========================================
// 11. MICROPHONE ACTIVATION
// ==========================================

micBtn.addEventListener("click", () => {

    if (!recognition) return;

    if (isListening) {

        stopListening();

    } else {

        window.speechSynthesis.cancel();

        try {

            recognition.start();

        } catch (error) {

            voiceStatus.textContent =
                "PLEASE TRY AGAIN";

        }
    }
});





function stopListening() {

    if (recognition && isListening) {

        recognition.stop();
    }

    micBtn.classList.remove("listening");
}




/* marvel-reveal.js  (v2.1 - animations replay every time you scroll back)
   Put this right before </body> (after the cards exist in the HTML). */

(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cards  = [...document.querySelectorAll('.card')];
    const heads  = [...document.querySelectorAll('.section-heading')];

    /* ---------- cursor spotlight on cards ---------- */
    cards.forEach(card => {
        card.addEventListener('pointermove', e => {
            const r = card.getBoundingClientRect();
            card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
            card.style.setProperty('--my', (e.clientY - r.top) + 'px');
        });
        card.addEventListener('pointerleave', () => {
            card.style.removeProperty('--mx');
            card.style.removeProperty('--my');
        });
    });

    /* no animation for people who asked for less motion */
    if (reduce || !('IntersectionObserver' in window)) return;

    /* ---------- split text into letters ---------- */
    function split(el) {
        el.setAttribute('aria-label', el.textContent.trim());
        let c = 0;

        [...el.childNodes].forEach(node => {
            if (node.nodeType === 3) {                       // plain text
                const frag = document.createDocumentFragment();
                [...node.textContent].forEach(ch => {
                    const s = document.createElement('span');
                    s.className = 'char';
                    s.setAttribute('aria-hidden', 'true');
                    s.textContent = ch === ' ' ? '\u00a0' : ch;
                    s.style.setProperty('--c', c++);
                    frag.appendChild(s);
                });
                el.replaceChild(frag, node);
            } else if (node.nodeType === 1) {                // e.g. the <span> word
                node.classList.add('char', 'unit');
                node.style.setProperty('--c', c++);
            }
        });
        return c;
    }

    /* ---------- "decoding" effect for the small label ---------- */
    function decode(el) {
        if (!el) return;
        const finalText = el.dataset.text;
        const pool = '01<>/\\#%&$';
        const frames = 24;
        let f = 0;

        clearInterval(el._timer);
        el._timer = setInterval(() => {
            f++;
            el.textContent = [...finalText].map((ch, i) =>
                ch === ' ' || i < (f / frames) * finalText.length
                    ? ch
                    : pool[(Math.random() * pool.length) | 0]
            ).join('');
            if (f >= frames) { clearInterval(el._timer); el.textContent = finalText; }
        }, 45);
    }

    function resetLabel(el) {
        if (!el) return;
        clearInterval(el._timer);
        el.textContent = el.dataset.text;
    }

    /* ---------- prepare ---------- */
    heads.forEach(head => {
        const h2 = head.querySelector('h2');
        if (h2) head.style.setProperty('--n', split(h2));

        const label = head.querySelector('.arc-label');
        if (label) label.dataset.text = label.textContent;   // remember the real text
    });

    cards.forEach(card => {
        const h3 = card.querySelector('h3');
        if (h3 && !card.classList.contains('project-card')) split(h3);
        const index = [...card.parentElement.children].indexOf(card);
        card.style.setProperty('--i', index % 3);            // stagger per row
    });

    document.documentElement.classList.add('reveal-ready');

    /* ---------- play when it enters, reset when it fully leaves ---------- */
    const io = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            const el = entry.target;
            const isHead = el.matches('.section-heading');

            if (entry.isIntersecting && entry.intersectionRatio >= 0.2) {
                if (el.classList.contains('in-view')) return;
                el.classList.add('in-view');
                if (isHead) decode(el.querySelector('.arc-label'));
            } else if (!entry.isIntersecting) {
                el.classList.remove('in-view');              // ready to replay
                if (isHead) resetLabel(el.querySelector('.arc-label'));
            }
        });
    }, { threshold: [0, 0.2], rootMargin: '0px 0px -8% 0px' });

    [...heads, ...cards].forEach(el => io.observe(el));
})();

// ==========================================
// 12. CLEAN START
// ==========================================

console.log(
    "%c PANYA AI SYSTEM INITIALIZED ",
    "background:#007dcc;color:white;font-size:16px;padding:10px;"
);

// ==================================
// 5. CONSOLE MESSAGE
// ==================================

console.log(
    "Welcome to Pranav Gaikwad's Portfolio!"
);