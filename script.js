// Personal information
let firstName = "Armand Boy";
let lastName = "Crispo";
let jobTitle = "Java Backend Developer";
let experienceLevel = "Entry-Level";
let education = "Bachelor's Degree in Mechanical Engineering";

// Display information
console.log("Name: " + firstName + " " + lastName);
console.log("Target Role: " + jobTitle);
console.log("Experience: " + experienceLevel);
console.log("Education: " + education);

function greet() {
    console.log("Hello, " + firstName + "!");
    console.log("Welcome to your portfolio!");
}

greet();

function greetVisitor(name) {
    console.log("Hello, " + name + "!");
}

greetVisitor("Visitor");


// Scroll Reveal Animations
document.addEventListener("DOMContentLoaded", () => {
    const revealElements = document.querySelectorAll(
        "#about, #skills, #contact"
    );

    const projectCards = document.querySelectorAll(
        "#projects .project"
    );

    const skillCategories = document.querySelectorAll(
    "#skills .skill-category"
    );

    const contactLinks = document.querySelectorAll(
    "#contact .contact-link"
    );

    const footer = document.querySelector("footer");

    const observer = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("active");
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.01
        }
    );

    // Observe the main sections
    revealElements.forEach((element) => {
        element.classList.add("reveal");
        observer.observe(element);
    });

    // Observe individual project cards
    projectCards.forEach((card, index) => {
        card.classList.add("project-reveal");
        card.style.transitionDelay = `${index * 0.2}s`;
        observer.observe(card);
    });

    // Observe individual skill categories
    skillCategories.forEach((category, index) => {
        category.classList.add("skill-reveal");
        category.style.transitionDelay = `${index * 0.2}s`;
        observer.observe(category);
    });

    // Observe contact links
    contactLinks.forEach((link, index) => {
        link.classList.add("contact-reveal");
        link.style.transitionDelay = `${index * 0.2}s`;
        observer.observe(link);
    });

    // Observe Footer
    if (footer) {
        footer.classList.add("footer-reveal");
     observer.observe(footer);
    }
    
});