document.addEventListener("DOMContentLoaded", () => {
    const navLinks = document.querySelectorAll(".nav-links a");
    const sections = document.querySelectorAll("main section, header");
    const navHighlight = document.getElementById("navHighlight");

    // Position highlight under active link
    function updateHighlight(element) {
    const navContainer = element.parentElement; // <div class="nav-links">
    const rect = element.getBoundingClientRect();
    const containerRect = navContainer.getBoundingClientRect();

    navHighlight.style.width = rect.width + "px";
    navHighlight.style.left = (rect.left - containerRect.left) + "px";
}


    // Set highlight on click
    navLinks.forEach(link => {
    link.addEventListener("click", e => {
        e.preventDefault();
        const id = link.getAttribute("href").slice(1);
        const target = document.getElementById(id);
        const navHeight = document.querySelector(".navbar").offsetHeight + 20;
        const top = target.getBoundingClientRect().top + window.scrollY - navHeight;

        window.scrollTo({ top, behavior: "smooth" });
    });
});


    // Set highlight on scroll
    window.addEventListener("scroll", () => {
    const y = window.scrollY + 80;
    const pageBottom = window.innerHeight + window.scrollY >= document.body.offsetHeight - 2;
    let current = "home";

    if (pageBottom) {
        // Force highlight to Contact if at bottom
        current = "contact";
    } else {
        sections.forEach(sec => {
            if (sec.offsetTop <= y) current = sec.id || "home";
        });
    }

    navLinks.forEach(a => {
        a.classList.toggle("active", a.getAttribute("href") === "#" + current);
        if (a.classList.contains("active")) updateHighlight(a);
    });
});


    // Typing animation
    setTimeout(() => document.getElementById("typing").classList.add("show"), 400);

    // Footer year
    document.getElementById("year").textContent = new Date().getFullYear();

    // Contact form fake send
    const form = document.getElementById("contactForm");
    const status = document.getElementById("formStatus");
    document.getElementById("clearBtn").addEventListener("click", () => {
        form.reset();
        status.textContent = "";
    });
    form.addEventListener("submit", e => {
        e.preventDefault();
        status.textContent = "Sending...";
        setTimeout(() => {
            status.textContent = "Message sent (demo only).";
            form.reset();
        }, 900);
    });

    // Init highlight on load
    const activeLink = document.querySelector(".nav-links a.active");
    if (activeLink) updateHighlight(activeLink);
});
