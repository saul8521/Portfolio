// ===============================
// Portfolio Script
// ===============================

document.addEventListener("DOMContentLoaded", () => {

    console.log("Portfolio Loaded!");

    // ===============================
    // Smooth Scrolling
    // ===============================
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener("click", function (e) {
            e.preventDefault();

            const target = document.querySelector(this.getAttribute("href"));

            if (target) {
                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });


    // ===============================
    // Navbar Background on Scroll
    // ===============================
    const nav = document.querySelector("nav");

    window.addEventListener("scroll", () => {

        if (window.scrollY > 30) {

            nav.style.background = "rgba(10,25,47,0.95)";
            nav.style.backdropFilter = "blur(12px)";
            nav.style.boxShadow = "0 10px 30px rgba(2,12,27,.7)";

        } else {

            nav.style.background = "rgba(10,25,47,.8)";
            nav.style.boxShadow = "none";

        }

    });


    // ===============================
    // Reveal Sections
    // ===============================
    const sections = document.querySelectorAll("section");

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.15
    });


    sections.forEach(section => {

        section.style.opacity = "0";
        section.style.transform = "translateY(40px)";
        section.style.transition = "all .8s ease";

        observer.observe(section);

    });


    // ===============================
    // Skill Badge Animation
    // ===============================
    const badges = document.querySelectorAll(".skill-badge");

    badges.forEach((badge, index) => {

        badge.style.opacity = "0";
        badge.style.transform = "translateY(25px)";
        badge.style.transition =
            `all .5s ease ${index * 0.08}s`;

        observer.observe(badge);

    });


    // ===============================
    // Project Card Hover
    // ===============================
    document.querySelectorAll(".placeholder-card").forEach(card => {

        card.addEventListener("mouseenter", () => {

            card.style.transform = "translateY(-8px)";
            card.style.transition = ".3s ease";
            card.style.boxShadow =
                "0 15px 35px rgba(100,255,218,.15)";

        });

        card.addEventListener("mouseleave", () => {

            card.style.transform = "translateY(0)";
            card.style.boxShadow = "none";

        });

    });


    // ===============================
    // Contact Button Hover
    // ===============================
    document.querySelectorAll(".btn").forEach(button => {

        button.addEventListener("mouseenter", () => {

            button.style.transform = "translateY(-3px)";

        });

        button.addEventListener("mouseleave", () => {

            button.style.transform = "translateY(0)";

        });

    });


    // ===============================
    // Active Navigation Link
    // ===============================
    const navLinks = document.querySelectorAll(".nav-link");

    window.addEventListener("scroll", () => {

        let current = "";

        sections.forEach(section => {

            const top = section.offsetTop - 150;
            const height = section.offsetHeight;

            if (window.scrollY >= top &&
                window.scrollY < top + height) {

                current = section.id;

            }

        });

        navLinks.forEach(link => {

            link.style.color = "";

            if (link.getAttribute("href") === "#" + current) {

                link.style.color = "#64ffda";

            }

        });

    });


    // ===============================
    // Hero Fade In
    // ===============================
    const hero = document.querySelector("#hero");

    hero.style.opacity = "0";
    hero.style.transform = "translateY(30px)";

    setTimeout(() => {

        hero.style.transition = "all 1s ease";
        hero.style.opacity = "1";
        hero.style.transform = "translateY(0)";

    }, 300);

});