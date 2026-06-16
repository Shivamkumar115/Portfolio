// =============================
// LOADER ANIMATION
// =============================
window.addEventListener("load", () => {
    const loader = document.querySelector(".loader");

    if (loader) {
        setTimeout(() => {
            loader.classList.add("hide");
        }, 1200);
    }

    setTimeout(typeEffect, 1500);
});


// =============================
// TYPING ANIMATION
// =============================
const words = [
    "Data Scientist",
    "AI/ML Engineer",
    "Generative AI Enthusiast",
    "Python Developer",
    "Problem Solver"
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

const typingElement = document.getElementById("typing");

function typeEffect() {

    if (!typingElement) return;

    const currentWord = words[wordIndex];

    if (isDeleting) {
        typingElement.textContent =
            currentWord.substring(0, charIndex--);
    } 
    else {
        typingElement.textContent =
            currentWord.substring(0, charIndex++);
    }

    let speed = isDeleting ? 60 : 120;


    if (!isDeleting && charIndex === currentWord.length + 1) {
        speed = 1500;
        isDeleting = true;
    }


    if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex++;

        if (wordIndex === words.length) {
            wordIndex = 0;
        }
    }

    setTimeout(typeEffect, speed);
}


// =============================
// SCROLL EFFECTS
// =============================

const progressBar = document.querySelector(".progress-bar");
const header = document.querySelector("header");


window.addEventListener("scroll", () => {

    // Progress Bar
    if (progressBar) {

        const scrollTop =
            document.documentElement.scrollTop;

        const height =
            document.documentElement.scrollHeight -
            document.documentElement.clientHeight;

        const progress =
            (scrollTop / height) * 100;

        progressBar.style.width = progress + "%";
    }


    // Navbar Glass Effect
    if (header) {

        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } 
        else {
            header.classList.remove("scrolled");
        }
    }


    // Active Navigation
    let current = "";

    document.querySelectorAll("section")
    .forEach(section => {

        const top =
            section.offsetTop - 150;

        const height =
            section.offsetHeight;


        if (
            window.scrollY >= top &&
            window.scrollY < top + height
        ) {
            current = section.id;
        }

    });


    document.querySelectorAll(".nav-links a")
    .forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") === "#" + current
        ) {
            link.classList.add("active");
        }

    });

});


// =============================
// CUSTOM CURSOR
// =============================
const cursor = document.querySelector(".cursor");


if (cursor) {

    window.addEventListener("mousemove", (e) => {

        cursor.style.left =
            e.clientX + "px";

        cursor.style.top =
            e.clientY + "px";

    });


    document.querySelectorAll(
        "a, .btn, .about-card, .skill-card, .project-card"
    )
    .forEach(item => {

        item.addEventListener("mouseenter", () => {

            cursor.style.width = "45px";
            cursor.style.height = "45px";
            cursor.style.background =
                "rgba(56,189,248,.25)";
        });


        item.addEventListener("mouseleave", () => {

            cursor.style.width = "25px";
            cursor.style.height = "25px";
            cursor.style.background = "transparent";
        });

    });

}


// =============================
// SCROLL REVEAL ANIMATION
// =============================

const revealItems = document.querySelectorAll(
    "section, .about-card, .skill-card, .project-card, .timeline-item, .cert-grid div, .contact-box"
);


const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }

    });

}, {
    threshold: 0.15
});


revealItems.forEach(item => {

    item.classList.add("hidden");
    observer.observe(item);

});


// =============================
// 3D CARD TILT EFFECT
// =============================

document.querySelectorAll(
    ".about-card, .skill-card, .project-card, .timeline-item"
)
.forEach(card => {

    card.addEventListener("mousemove", e => {

        const rect =
            card.getBoundingClientRect();

        const x =
            e.clientX - rect.left;

        const y =
            e.clientY - rect.top;


        const rotateX =
            -(y - rect.height / 2) / 15;

        const rotateY =
            (x - rect.width / 2) / 15;


        card.style.transform = `
            perspective(1000px)
            rotateX(${rotateX}deg)
            rotateY(${rotateY}deg)
            translateY(-10px)
        `;
    });


    card.addEventListener("mouseleave", () => {

        card.style.transform =
            "perspective(1000px) rotateX(0) rotateY(0)";

    });

});


// =============================
// MOBILE OPTIMIZATION
// =============================

if (
    "ontouchstart" in window ||
    navigator.maxTouchPoints > 0
) {

    if (cursor) {
        cursor.style.display = "none";
    }

}