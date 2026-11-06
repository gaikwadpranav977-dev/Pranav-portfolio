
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


// ==================================
// 3. 3D CARD HOVER EFFECT
// ==================================

document.querySelectorAll(".card").forEach(card => {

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


// ==================================
// 5. CONSOLE MESSAGE
// ==================================

console.log(
    "Welcome to Pranav Gaikwad's Portfolio!"
);
