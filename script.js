console.log("Summit Landscaping is running!");

const quoteButton = document.getElementById("quote-button");

quoteButton.addEventListener("click", function() {
    document.getElementById("contact").scrollIntoView({
        behavior: "smooth"
    });
});

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    if (name === "" || email === "" || message === "") {
        formMessage.textContent = "Please fill out all fields.";
        formMessage.style.color = "red";
        return;
    }

    formMessage.textContent = "Thanks! We'll be in touch shortly.";
    formMessage.style.color = "#245c2a";
});

const menuButton = document.getElementById("menu-button");
const navLinks = document.getElementById("nav-links");

menuButton.addEventListener("click", function() {
    navLinks.classList.toggle("show");
});

