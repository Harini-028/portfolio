// Smooth Scroll for Navbar Links

const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(link => {
    link.addEventListener("click", function(e) {

        e.preventDefault();

        const targetId = this.getAttribute("href");
        const targetSection = document.querySelector(targetId);

        targetSection.scrollIntoView({
            behavior: "smooth"
        });
    });
});


// Contact Form Submit

const form = document.querySelector(".contact-form");

form.addEventListener("submit", function(e) {

    e.preventDefault();

    alert("Message Sent Successfully!");

    form.reset();
});


// Active Navbar Highlight

window.addEventListener("scroll", () => {

    let sections = document.querySelectorAll("section");
    let navLinks = document.querySelectorAll("nav ul li a");

    sections.forEach(section => {

        let top = window.scrollY;
        let offset = section.offsetTop - 150;
        let height = section.offsetHeight;
        let id = section.getAttribute("id");

        if (top >= offset && top < offset + height) {

            navLinks.forEach(link => {
                link.classList.remove("active");
            });

            const activeLink =
                document.querySelector(
                    `nav ul li a[href="#${id}"]`
                );

            if (activeLink) {
                activeLink.classList.add("active");
            }
        }
    });
});


// Fade-in Animation on Scroll

const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {

    sections.forEach(section => {

        const sectionTop =
            section.getBoundingClientRect().top;

        if (sectionTop < window.innerHeight - 100) {

            section.style.opacity = "1";
            section.style.transform = "translateY(0)";
        }
    });
});
window.onload = () => {

    document.querySelectorAll("section").forEach(section => {

        section.style.opacity = "1";
        section.style.transform = "translateY(0)";
    });

};