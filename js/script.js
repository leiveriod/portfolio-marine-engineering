/* ================================
   USER SCRIPT SETTINGS
   ================================ */

// Enable / disable scroll reveal animation
const enableScrollAnimation = true;

// Enable / disable active navbar menu
const enableActiveNavbar = true;

// Enable / disable smooth scroll
const enableSmoothScroll = true;


/* ================================
   USER CAN ADD NEW PROJECTS HERE
   ================================ */
const projectsData = [
  {
    title: "Ship Pump Maintenance Project",
    description: "Inspection and overhaul of centrifugal pump system onboard training vessel.",
    driveLink: "https://drive.google.com/"
  },
  {
    title: "Mechanical Fabrication Stand",
    description: "Design and fabrication of mechanical support frame using steel profile.",
    driveLink: "https://drive.google.com/"
  },
  {
    title: "Marine Engine Auxiliary System",
    description: "Study and maintenance report of cooling and lubrication system.",
    driveLink: "https://drive.google.com/"
  }
];


/* ================================
   PROJECT GENERATOR
   ================================ */
const projectsContainer = document.getElementById("projectsContainer");

projectsData.forEach(project => {
  const card = document.createElement("div");
  card.className = "project-card reveal";

  card.innerHTML = `
    <h3>${project.title}</h3>
    <p>${project.description}</p>
    <a href="${project.driveLink}" target="_blank" class="btn-primary">Open Project</a>
  `;

  projectsContainer.appendChild(card);
});


/* ================================
   SCROLL REVEAL
   ================================ */
function revealOnScroll() {
  if (!enableScrollAnimation) return;

  const reveals = document.querySelectorAll(".reveal");

  reveals.forEach(el => {
    const windowHeight = window.innerHeight;
    const elementTop = el.getBoundingClientRect().top;
    const visiblePoint = 120;

    if (elementTop < windowHeight - visiblePoint) {
      el.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();


/* ================================
   ACTIVE NAVBAR
   ================================ */
const navLinks = document.querySelectorAll("nav a");
const sections = document.querySelectorAll("section");

function activeMenu() {
  if (!enableActiveNavbar) return;

  let current = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 90;
    if (pageYOffset >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
}

window.addEventListener("scroll", activeMenu);


/* ================================
   SMOOTH SCROLL (JS fallback)
   ================================ */
if (enableSmoothScroll) {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      target.scrollIntoView({ behavior: "smooth" });
    });
  });
}