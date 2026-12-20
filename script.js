
// ==================================
// 1. MOBILE NAVIGATION
// ==================================

const menuButton = document.getElementById("menu-btn");
const navigation = document.getElementById("main-nav");

if (menuButton && navigation) {
    menuButton.addEventListener("click", function () {
        navigation.classList.toggle("nav-open");
    });
}

// ==================================
// 2. DARK AND LIGHT THEME
// ==================================

const themeButton = document.getElementById("theme-btn");

if (themeButton) {
    themeButton.addEventListener("click", function () {
        document.body.classList.toggle("light-mode");

        if (document.body.classList.contains("light-mode")) {
            themeButton.textContent = "Dark Mode";
        } else {
            themeButton.textContent = "Light Mode";
        }
    });
}

// ==================================
// 3. CONTACT FORM
// ==================================

const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

if (contactForm && formStatus) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        formStatus.textContent =
            "Thank you! Your message has been prepared.";

        contactForm.reset();
    });
}

// ==================================
// 4. CURRENT YEAR IN FOOTER
// ==================================

const yearElement = document.getElementById("current-year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}
