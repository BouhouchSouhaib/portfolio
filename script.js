
document.addEventListener("DOMContentLoaded", () => {

    // Scroll animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll(
        ".project-card, .skill-card, .info-card"
    ).forEach(element => {
        element.classList.add("hidden");
        observer.observe(element);
    });

    // Back to top
    const backToTop = document.getElementById("backToTop");

    if (backToTop) {
        window.addEventListener("scroll", () => {
            backToTop.style.display =
                window.scrollY > 300 ? "block" : "none";
        });

        backToTop.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }

    // Active navigation link
    const sections = document.querySelectorAll("main section");
    const navLinks = document.querySelectorAll("nav ul li a");

    window.addEventListener("scroll", () => {
        let current = "";

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 150;

            if (window.scrollY >= sectionTop) {
                current = section.id;
            }
        });

        navLinks.forEach(link => {
            link.classList.toggle(
                "active",
                link.getAttribute("href") === "#" + current
            );
        });
    });

    // Project filters
    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card");

    filterButtons.forEach(button => {
        button.addEventListener("click", () => {
            const filter = button.dataset.filter;

            filterButtons.forEach(btn =>
                btn.classList.remove("active")
            );

            button.classList.add("active");

            projectCards.forEach(card => {
                const categories = card.dataset.category || "";

                card.hidden = !(
                    filter === "all" ||
                    categories.split(" ").includes(filter)
                );
            });
        });
    });

    // Contact form
        // Contact form
    const contactForm = document.getElementById("contactForm");

    if (contactForm) {
        contactForm.addEventListener("submit", async event => {
            event.preventDefault();

            const status = document.getElementById("formStatus");
            const button = contactForm.querySelector("button[type='submit']");

            const data = {
                name: document.getElementById("name").value.trim(),
                email: document.getElementById("email").value.trim(),
                subject: document.getElementById("subject").value.trim(),
                message: document.getElementById("message").value.trim()
            };

            button.disabled = true;
            button.textContent = "Sending...";

            try {
                const response = await fetch("https://formspree.io/f/mgayaprg", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Accept": "application/json"
                    },
                    body: JSON.stringify(data)
                });

                if (response.ok) {
                    status.textContent = "Message sent successfully!";
                    status.style.color = "#9caa8a";
                    contactForm.reset();
                } else {
                    throw new Error("Send failed");
                }
            } catch (error) {
                status.textContent = "Something went wrong. Please try again.";
                status.style.color = "#ef4444";
            }

            button.disabled = false;
            button.textContent = "Send Message";
        });
    }
    // Theme toggle
    const themeToggle = document.getElementById("themeToggle");

    if (themeToggle) {
        const savedTheme = localStorage.getItem("theme");

        if (savedTheme === "light") {
            document.body.classList.add("light-mode");
            themeToggle.textContent = "🌙 Dark Mode";
        }

        themeToggle.addEventListener("click", () => {
            document.body.classList.toggle("light-mode");

            const isLight = document.body.classList.contains("light-mode");

            themeToggle.textContent = isLight
                ? "🌙 Dark Mode"
                : "☀️ Light Mode";

            localStorage.setItem("theme", isLight ? "light" : "dark");
        });
    }

});
// LIVE PARTICLE BACKGROUND

(() => {
    const canvas = document.getElementById("ambientCanvas");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    let particles = [];
    let width, height;

    const mouse = {
        x: null,
        y: null
    };

    const particleCount = 75;

    function resizeCanvas() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);

        width = window.innerWidth;
        height = window.innerHeight;

        canvas.width = width * dpr;
        canvas.height = height * dpr;

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.size = Math.random() * 2 + 0.5;
            this.speedX = (Math.random() - 0.5) * 0.5;
            this.speedY = (Math.random() - 0.5) * 0.5;
            this.opacity = Math.random() * 0.5 + 0.2;
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;

            if (this.x < 0 || this.x > width) {
                this.speedX *= -1;
            }

            if (this.y < 0 || this.y > height) {
                this.speedY *= -1;
            }

            if (mouse.x !== null) {
                const dx = this.x - mouse.x;
                const dy = this.y - mouse.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 130 && distance > 0) {
                    this.x += (dx / distance) * 0.8;
                    this.y += (dy / distance) * 0.8;
                }
            }
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(100, 160, 255, ${this.opacity})`;
            ctx.fill();
        }
    }

    function init() {
        resizeCanvas();

        particles = [];

        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);

        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });

        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 115) {
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);

                    ctx.strokeStyle =
                        `rgba(80, 140, 255, ${0.15 * (1 - distance / 115)})`;

                    ctx.lineWidth = 0.7;
                    ctx.stroke();
                }
            }
        }

        requestAnimationFrame(animate);
    }

    window.addEventListener("resize", init);

    window.addEventListener("mousemove", event => {
        mouse.x = event.clientX;
        mouse.y = event.clientY;
    });

    window.addEventListener("mouseout", event => {
        if (!event.relatedTarget) {
            mouse.x = null;
            mouse.y = null;
        }
    });

    init();
    animate();
})();

    // DYNAMIC COUNTERS

    const counters = document.querySelectorAll(".stat-number");
    const statsSection = document.querySelector(".stats-section");

    if (statsSection && counters.length > 0) {
        const counterObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {

                    counters.forEach(counter => {
                        const target = Number(counter.dataset.target);
                        const duration = 1800;
                        const startTime = performance.now();

                        function updateCounter(currentTime) {
                            const progress = Math.min(
                                (currentTime - startTime) / duration,
                                1
                            );

                            const easedProgress = 1 - Math.pow(1 - progress, 4);

                            counter.textContent = Math.floor(
                                easedProgress * target
                            );

                            if (progress < 1) {
                                requestAnimationFrame(updateCounter);
                            }
                        }

                        requestAnimationFrame(updateCounter);
                    });

                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });

        counterObserver.observe(statsSection);
    }

    // ANIMATED SKILL BARS

    const skillFills = document.querySelectorAll(".skill-fill");

    if (skillFills.length > 0) {
        const skillObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const fill = entry.target;
                    const level = Math.min(
                        100,
                        Math.max(0, Number(fill.dataset.level) || 0)
                    );

                    fill.style.setProperty("--skill-level", level + "%");
                    fill.classList.add("animate");

                    observer.unobserve(fill);
                }
            });
        }, { threshold: 0.5 });

        skillFills.forEach(fill => skillObserver.observe(fill));
    }
