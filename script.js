// 1. DARK / LIGHT MODE TOGGLE
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-mode");

  // Update the button label based on the current mode
  if (document.body.classList.contains("light-mode")) {
    themeToggle.textContent = "Dark Mode";
  } else {
    themeToggle.textContent = "Light Mode";
  }
});

// 2. MOBILE NAVIGATION MENU TOGGLE
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

// Close mobile menu when a link is clicked
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
  });
});

// 3. SIMPLE TYPING EFFECT IN HERO SECTION
const roles = [
  "Tech Student at Thapar",
  "Web Developer in Progress",
  "Problem Solver & Builder"
];
const typingText = document.getElementById("typingText");
let roleIndex = 0;

setInterval(() => {
  roleIndex = (roleIndex + 1) % roles.length;
  typingText.textContent = roles[roleIndex];
}, 2500);

// 4. INTERACTIVE SKILL FILTERS
const filterButtons = document.querySelectorAll(".filter-btn");
const skillCards = document.querySelectorAll(".skill-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    // Highlight the clicked button
    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    const selectedCategory = button.getAttribute("data-filter");

    // Show matching skill cards and hide the rest
    skillCards.forEach((card) => {
      const cardCategory = card.getAttribute("data-category");
      if (selectedCategory === "all" || cardCategory === selectedCategory) {
        card.classList.remove("hidden");
      } else {
        card.classList.add("hidden");
      }
    });
  });
});

// 5. CONTACT FORM HANDLING
const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault(); // Stop the page from refreshing

  const name = document.getElementById("nameInput").value.trim();

  formFeedback.textContent = `Thanks, ${name}! Your message has been received.`;
  formFeedback.classList.remove("hidden");

  contactForm.reset(); // Clear the form inputs
});
