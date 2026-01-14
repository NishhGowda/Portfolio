/*
  Typed Text (Keep it minimal)
 */
new Typed('#typed-text', {
  strings: [
    "Java Full Stack Developer",
    "Spring Boot & React Developer",
    "Building Clean & Scalable Applications"
  ],
  typeSpeed: 50,
  backSpeed: 30,
  loop: true
});




/*
  Mobile Navbar Toggle
 */
function toggleMenu() {
  const navLinks = document.querySelector('.nav-links');
  navLinks.classList.toggle('show');
}


/*
  Scroll Reveal (ONE clean config)
 */
ScrollReveal().reveal(
  '.about-section, .skills-section, .projects-grid, .contact-section',
  {
    delay: 150,
    distance: '30px',
    duration: 700,
    origin: 'bottom',
    reset: false
  }
);


/*
  Contact Form Handling
 */
const contactForm = document.querySelector('.contact-form');

if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const formData = new FormData(contactForm);

    fetch(contactForm.action, {
      method: contactForm.method,
      body: formData,
      headers: { 'Accept': 'application/json' }
    })
      .then(response => {
        if (response.ok) {
          showMessage("✅ Message sent successfully!");
          contactForm.reset();
        }
        else {
          showMessage("❌ Something went wrong. Try again.");
        }
      })
      .catch(() => {
        showMessage("❌ Network error. Try later.");
      });
  });
}


/*
  Helper Function
 */
function showMessage(text) {
  let messageDiv = document.querySelector('.contact-confirmation');

  if (!messageDiv) {
    messageDiv = document.createElement('div');
    messageDiv.className = 'contact-confirmation';
    messageDiv.style.marginTop = "15px";
    messageDiv.style.fontWeight = "500";
    messageDiv.style.color = "#7c3aed";
    contactForm.appendChild(messageDiv);
  }

  messageDiv.textContent = text;
}
