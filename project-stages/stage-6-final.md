---
outline: deep
---

# Stage 6: The Connection (Final)

> **Session 6** | Dynamic content loaded from APIs with skeleton loaders, error handling, and async/await patterns. The complete FlowSpace.

## index.html

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>FlowSpace — Productivity Reimagined</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="style.css">
</head>
<body>

  <!-- HEADER -->
  <header>
    <nav>
      <a href="#" class="logo"> FlowSpace</a>
      <ul>
        <li><a href="#features">Features</a></li>
        <li><a href="#pricing">Pricing</a></li>
        <li><a href="#testimonials">Reviews</a></li>
        <li><a href="#faq">FAQ</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
      <button id="theme-toggle" aria-label="Toggle theme">??</button>
      <a href="#contact" class="cta-btn">Get Started</a>
    </nav>
  </header>

  <!-- HERO -->
  <section id="hero">
    <h1>Productivity, Reimagined.</h1>
    <p>The all-in-one workspace for modern teams. Plan, build, and ship — faster than ever.</p>
    <div class="hero-buttons">
      <a href="#pricing" class="btn-primary">Start Free Trial</a>
      <a href="#features" class="btn-secondary">Learn More</a>
    </div>
  </section>

  <!-- FEATURES -->
  <section id="features">
    <h2>Why FlowSpace?</h2>
    <p class="section-subtitle">Everything you need to supercharge your team's productivity.</p>
    <div class="features-grid">
      <article class="feature-card">
        <span class="feature-icon"></span>
        <h3>Lightning Fast</h3>
        <p>Built for speed. Every action feels instant with our optimized engine.</p>
      </article>
      <article class="feature-card">
        <span class="feature-icon"></span>
        <h3>Secure by Default</h3>
        <p>Enterprise-grade security with end-to-end encryption on all your data.</p>
      </article>
      <article class="feature-card">
        <span class="feature-icon"></span>
        <h3>Smart Analytics</h3>
        <p>Real-time insights and dashboards to track your team's performance.</p>
      </article>
    </div>
  </section>

  <!-- PRICING -->
  <section id="pricing">
    <h2>Simple, Transparent Pricing</h2>
    <p class="section-subtitle">No hidden fees. No surprises. Cancel anytime.</p>
    <div class="pricing-grid">
      <article class="pricing-card">
        <h3>Starter</h3>
        <p class="price">$0<span>/month</span></p>
        <ul>
          <li>Up to 3 projects</li>
          <li>Basic analytics</li>
          <li>Community support</li>
        </ul>
        <a href="#contact" class="btn-primary">Get Started</a>
      </article>
      <article class="pricing-card popular">
        <span class="badge">Most Popular</span>
        <h3>Pro</h3>
        <p class="price">$19<span>/month</span></p>
        <ul>
          <li>Unlimited projects</li>
          <li>Advanced analytics</li>
          <li>Priority support</li>
          <li>Custom integrations</li>
        </ul>
        <a href="#contact" class="btn-primary">Start Free Trial</a>
      </article>
      <article class="pricing-card">
        <h3>Enterprise</h3>
        <p class="price">$49<span>/month</span></p>
        <ul>
          <li>Everything in Pro</li>
          <li>Dedicated manager</li>
          <li>SLA guarantee</li>
          <li>Custom branding</li>
        </ul>
        <a href="#contact" class="btn-primary">Contact Sales</a>
      </article>
    </div>
  </section>

  <!-- TESTIMONIALS -->
  <section id="testimonials">
    <h2>Loved by Teams Worldwide</h2>
    <div class="testimonials-grid">
      <article class="testimonial-card">
        <p>"FlowSpace transformed how our team collaborates. We shipped 3x faster."</p>
        <div class="author">
          <strong>Sarah Chen</strong>
          <span>Product Designer at TechCo</span>
        </div>
      </article>
      <article class="testimonial-card">
        <p>"The best productivity tool I've ever used. Simple yet incredibly powerful."</p>
        <div class="author">
          <strong>Ahmed Hassan</strong>
          <span>Engineering Lead at StartupX</span>
        </div>
      </article>
      <article class="testimonial-card">
        <p>"We replaced 5 tools with FlowSpace. Our team saves 10 hours per week."</p>
        <div class="author">
          <strong>Maria Garcia</strong>
          <span>CEO at DesignStudio</span>
        </div>
      </article>
    </div>
  </section>

  <!-- FAQ -->
  <section id="faq">
    <h2>Frequently Asked Questions</h2>
    <div class="faq-container">
      <details>
        <summary>What is FlowSpace?</summary>
        <p>FlowSpace is an all-in-one productivity platform designed for modern teams to plan, build, and ship products faster.</p>
      </details>
      <details>
        <summary>Is there a free plan?</summary>
        <p>Yes! Our Starter plan is completely free and includes up to 3 projects with basic analytics.</p>
      </details>
      <details>
        <summary>Can I cancel anytime?</summary>
        <p>Absolutely. No contracts, no hidden fees. Cancel your subscription at any time with one click.</p>
      </details>
      <details>
        <summary>Do you offer team discounts?</summary>
        <p>Yes, teams of 10+ get 20% off. Contact our sales team for custom enterprise pricing.</p>
      </details>
    </div>
  </section>

  <!-- CONTACT -->
  <section id="contact">
    <h2>Get In Touch</h2>
    <p class="section-subtitle">Have questions? We'd love to hear from you.</p>
    <form id="contact-form">
      <div class="form-group">
        <label for="contact-name">Your Name</label>
        <input type="text" id="contact-name" name="name" placeholder="John Doe" required>
      </div>
      <div class="form-group">
        <label for="contact-email">Your Email</label>
        <input type="email" id="contact-email" name="email" placeholder="john@example.com" required>
      </div>
      <div class="form-group">
        <label for="contact-message">Your Message</label>
        <textarea id="contact-message" name="message" rows="5" placeholder="Tell us about your project..."></textarea>
      </div>
      <button type="submit" class="btn-primary">Send Message</button>
    </form>
  </section>

  <!-- FOOTER -->
  <footer>
    <div class="footer-content">
      <div class="footer-brand">
        <a href="#" class="logo"> FlowSpace</a>
        <p>Productivity, reimagined for modern teams.</p>
      </div>
      <div class="footer-links">
        <h4>Product</h4>
        <ul>
          <li><a href="#features">Features</a></li>
          <li><a href="#pricing">Pricing</a></li>
          <li><a href="#faq">FAQ</a></li>
        </ul>
      </div>
      <div class="footer-links">
        <h4>Connect</h4>
        <ul>
          <li><a href="#" target="_blank">Twitter</a></li>
          <li><a href="#" target="_blank">GitHub</a></li>
          <li><a href="#" target="_blank">LinkedIn</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <p>&copy; <span class="year">2025</span> FlowSpace. All rights reserved.</p>
    </div>
  </footer>

  <button id="back-to-top" aria-label="Back to top">⬆</button>

  <script src="script.js"></script>
</body>
</html>

```n
## script.js

```javascript
// ============================================
// FlowSpace — Stage 6: Final (APIs + All Features)
// CAT Station Frontend Track
// ============================================

// === DATA ===
const features = [
  { icon: "", title: "Lightning Fast", description: "Built for speed. Every action feels instant with our optimized engine." },
  { icon: "", title: "Secure by Default", description: "Enterprise-grade security with end-to-end encryption on all your data." },
  { icon: "", title: "Smart Analytics", description: "Real-time insights and dashboards to track your team's performance." }
];

// === MOBILE NAV TOGGLE ===
const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector("nav ul");

if (hamburger) {
  hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("active");
    hamburger.textContent = navLinks.classList.contains("active") ? "" : "";
  });
}

// === DARK MODE TOGGLE ===
const themeToggle = document.querySelector("#theme-toggle");

if (themeToggle) {
  if (localStorage.getItem("theme") === "light") {
    document.body.classList.add("dark-theme");
    themeToggle.textContent = "";
  }

  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-theme");
    const isLight = document.body.classList.contains("dark-theme");
    localStorage.setItem("theme", isLight ? "light" : "dark");
    themeToggle.textContent = isLight ? "" : "️";
  });
}

// === SMOOTH SCROLL ===
document.querySelectorAll('nav a[href^="#"]').forEach(link => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute("href"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
      if (navLinks) navLinks.classList.remove("active");
      if (hamburger) hamburger.textContent = "";
    }
  });
});

// === SCROLL REVEAL ===
const sections = document.querySelectorAll("section");
sections.forEach(s => s.classList.add("reveal"));

function checkReveal() {
  sections.forEach(s => {
    if (s.getBoundingClientRect().top < window.innerHeight - 100) {
      s.classList.add("visible");
    }
  });
}

window.addEventListener("scroll", checkReveal);
checkReveal();

// === BACK TO TOP ===
const backToTop = document.querySelector("#back-to-top");
if (backToTop) {
  window.addEventListener("scroll", () => {
    backToTop.style.display = window.scrollY > 400 ? "block" : "none";
  });
  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// === SKELETON LOADER HELPER ===
function showSkeleton(container, count = 3) {
  container.innerHTML = Array(count).fill(`
    <div class="skeleton-card">
      <div class="skeleton-line"></div>
      <div class="skeleton-line"></div>
      <div class="skeleton-line short"></div>
    </div>
  `).join("");
}

function showError(container, message) {
  container.innerHTML = `
    <div class="error-state">
      <p> ${message}</p>
      <button onclick="location.reload()">Retry</button>
    </div>
  `;
}

// === FETCH & RENDER TESTIMONIALS (API) ===
async function loadTestimonials() {
  const container = document.querySelector(".testimonials-grid");
  if (!container) return;

  showSkeleton(container, 3);

  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/comments?_limit=3");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const comments = await response.json();

    container.innerHTML = comments.map(c => `
      <article class="testimonial-card">
        <p>"${c.body.charAt(0).toUpperCase() + c.body.slice(1, 120)}..."</p>
        <div class="author">
          <strong>${c.name.split(" ").slice(0, 3).join(" ")}</strong>
          <span>${c.email}</span>
        </div>
      </article>
    `).join("");
  } catch (error) {
    console.error("Failed to load testimonials:", error);
    showError(container, "Failed to load testimonials. Please try again.");
  }
}

// === RENDER FEATURES DYNAMICALLY ===
function renderFeatures() {
  const container = document.querySelector(".features-grid");
  if (!container) return;

  container.innerHTML = features.map(f => `
    <article class="feature-card">
      <span class="feature-icon">${f.icon}</span>
      <h3>${f.title}</h3>
      <p>${f.description}</p>
    </article>
  `).join("");
}

// === CONTACT FORM VALIDATION ===
const form = document.querySelector("#contact-form");
const nameInput = document.querySelector("#contact-name");
const emailInput = document.querySelector("#contact-email");

if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    document.querySelectorAll(".form-error").forEach(el => el.remove());
    document.querySelectorAll(".form-group input, .form-group textarea").forEach(el => {
      el.style.borderColor = "";
    });

    let isValid = true;

    if (!nameInput.value.trim()) {
      showFormError(nameInput, "Name is required");
      isValid = false;
    }

    if (!emailInput.value.trim()) {
      showFormError(emailInput, "Email is required");
      isValid = false;
    } else if (!emailInput.value.includes("@") || !emailInput.value.includes(".")) {
      showFormError(emailInput, "Please enter a valid email");
      isValid = false;
    }

    if (isValid) {
      form.innerHTML = `
        <div class="success">
          <h3> Thank you, ${nameInput.value.trim()}!</h3>
          <p>We'll be in touch soon.</p>
        </div>
      `;
    }
  });
}

function showFormError(input, message) {
  input.style.borderColor = "#FF6B6B";
  const error = document.createElement("p");
  error.className = "form-error";
  error.textContent = message;
  error.style.color = "#FF6B6B";
  error.style.fontSize = "0.85rem";
  error.style.marginTop = "4px";
  input.parentNode.appendChild(error);
}

// === DYNAMIC COPYRIGHT YEAR ===
const yearSpan = document.querySelector(".year");
if (yearSpan) yearSpan.textContent = new Date().getFullYear();

// === INITIALIZE ===
renderFeatures();
loadTestimonials();

console.log(" FlowSpace Final — All systems operational!");
```n
## style.css

```css
/* ============================================
   FlowSpace — Stage 2: CSS Styled
   CAT Station Frontend Track
   ============================================ */

/* === RESET & BASE === */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

:root {
  --primary: #6C63FF;
  --primary-light: #8B83FF;
  --bg-dark: #0D1117;
  --bg-card: #161B22;
  --text-primary: #F0F6FC;
  --text-secondary: #8B949E;
  --accent: #58A6FF;
  --gradient: linear-gradient(135deg, #6C63FF 0%, #58A6FF 100%);
  --border: #30363D;
  --radius: 12px;
  --transition: 0.3s ease;
}

body {
  font-family: 'Inter', sans-serif;
  background-color: var(--bg-dark);
  color: var(--text-primary);
  line-height: 1.6;
}

a { text-decoration: none; color: inherit; }
ul { list-style: none; }
img { max-width: 100%; display: block; }

/* === HEADER & NAV === */
header {
  background: rgba(13, 17, 23, 0.95);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--border);
  position: sticky;
  top: 0;
  z-index: 100;
}

nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 40px;
  max-width: 1200px;
  margin: 0 auto;
}

.logo {
  font-family: 'Space Grotesk', sans-serif;
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--primary);
}

nav ul {
  display: flex;
  gap: 32px;
}

nav ul a {
  color: var(--text-secondary);
  font-size: 0.95rem;
  transition: color var(--transition);
  position: relative;
}

nav ul a:hover { color: var(--text-primary); }

nav ul a::after {
  content: '';
  position: absolute;
  bottom: -4px;
  left: 0;
  width: 0;
  height: 2px;
  background: var(--primary);
  transition: width var(--transition);
}

nav ul a:hover::after { width: 100%; }

.cta-btn {
  background: var(--gradient);
  color: white;
  padding: 10px 24px;
  border-radius: 8px;
  font-weight: 600;
  font-size: 0.9rem;
  transition: transform var(--transition), box-shadow var(--transition);
}

.cta-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(108, 99, 255, 0.4);
}

/* === HERO === */
#hero {
  text-align: center;
  padding: 120px 20px 100px;
  max-width: 800px;
  margin: 0 auto;
}

#hero h1 {
  font-family: 'Space Grotesk', sans-serif;
  font-size: 4rem;
  font-weight: 700;
  line-height: 1.1;
  margin-bottom: 24px;
  background: linear-gradient(135deg, var(--text-primary) 0%, var(--accent) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

#hero > p {
  color: var(--text-secondary);
  font-size: 1.25rem;
  max-width: 600px;
  margin: 0 auto 40px;
}

.hero-buttons { display: flex; gap: 16px; justify-content: center; flex-wrap: wrap; }

/* === BUTTONS === */
.btn-primary {
  display: inline-block;
  background: var(--gradient);
  color: white;
  padding: 14px 32px;
  border-radius: 8px;
  font-weight: 600;
  font-size: 1rem;
  border: none;
  cursor: pointer;
  transition: transform var(--transition), box-shadow var(--transition);
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(108, 99, 255, 0.4);
}

.btn-secondary {
  display: inline-block;
  color: var(--text-secondary);
  padding: 14px 32px;
  border: 1px solid var(--border);
  border-radius: 8px;
  font-weight: 500;
  transition: all var(--transition);
}

.btn-secondary:hover {
  border-color: var(--primary);
  color: var(--text-primary);
}

/* === SECTIONS === */
section {
  padding: 100px 20px;
  max-width: 1200px;
  margin: 0 auto;
}

section h2 {
  text-align: center;
  font-family: 'Space Grotesk', sans-serif;
  font-size: 2.5rem;
  margin-bottom: 12px;
}

.section-subtitle {
  text-align: center;
  color: var(--text-secondary);
  font-size: 1.1rem;
  margin-bottom: 60px;
}

/* === FEATURES === */
.features-grid {
  display: flex;
  gap: 30px;
  justify-content: center;
}

.feature-card {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 40px 30px;
  text-align: center;
  flex: 1;
  max-width: 350px;
  transition: transform var(--transition), border-color var(--transition);
}

.feature-card:hover {
  transform: translateY(-8px);
  border-color: var(--primary);
}

.feature-icon { font-size: 2.5rem; display: block; margin-bottom: 20px; }
.feature-card h3 { font-family: 'Space Grotesk', sans-serif; margin-bottom: 12px; font-size: 1.3rem; }
.feature-card p { color: var(--text-secondary); font-size: 0.95rem; line-height: 1.7; }

/* === PRICING === */
.pricing-grid {
  display: flex;
  gap: 30px;
  justify-content: center;
  align-items: stretch;
}

.pricing-card {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 40px 30px;
  text-align: center;
  flex: 1;
  max-width: 350px;
  display: flex;
  flex-direction: column;
  transition: transform var(--transition), border-color var(--transition);
}

.pricing-card:hover { transform: translateY(-5px); }
.pricing-card.popular { border-color: var(--primary); position: relative; }

.badge {
  position: absolute;
  top: -12px;
  left: 50%;
  transform: translateX(-50%);
  background: var(--gradient);
  color: white;
  padding: 4px 16px;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
}

.pricing-card h3 { font-family: 'Space Grotesk', sans-serif; font-size: 1.5rem; margin-bottom: 16px; }

.price {
  font-size: 3rem;
  font-weight: 700;
  font-family: 'Space Grotesk', sans-serif;
  margin-bottom: 24px;
}

.price span { font-size: 1rem; color: var(--text-secondary); font-weight: 400; }

.pricing-card ul { text-align: left; margin-bottom: 32px; flex-grow: 1; }

.pricing-card li {
  padding: 10px 0;
  border-bottom: 1px solid var(--border);
  color: var(--text-secondary);
  font-size: 0.95rem;
}

.pricing-card li::before { content: " "; color: var(--primary); font-weight: 700; }

/* === TESTIMONIALS === */
.testimonials-grid { display: flex; gap: 30px; }

.testimonial-card {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 32px;
  flex: 1;
  transition: transform var(--transition);
}

.testimonial-card:hover { transform: translateY(-5px); }
.testimonial-card p { font-style: italic; color: var(--text-secondary); margin-bottom: 20px; line-height: 1.7; }
.author strong { display: block; color: var(--text-primary); }
.author span { font-size: 0.85rem; color: var(--text-secondary); }

/* === FAQ === */
.faq-container { max-width: 700px; margin: 0 auto; }

details {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  margin-bottom: 12px;
  overflow: hidden;
}

summary {
  padding: 20px 24px;
  cursor: pointer;
  font-weight: 600;
  font-size: 1.05rem;
  transition: background var(--transition);
  list-style: none;
}

summary:hover { background: rgba(108, 99, 255, 0.05); }
summary::marker { display: none; }
summary::-webkit-details-marker { display: none; }
details p { padding: 0 24px 20px; color: var(--text-secondary); line-height: 1.7; }

/* === CONTACT === */
#contact { text-align: center; }

#contact-form {
  max-width: 600px;
  margin: 0 auto;
  text-align: left;
}

.form-group { margin-bottom: 20px; }

.form-group label {
  display: block;
  margin-bottom: 8px;
  font-weight: 500;
  font-size: 0.95rem;
}

.form-group input,
.form-group textarea {
  width: 100%;
  padding: 14px 16px;
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: 8px;
  color: var(--text-primary);
  font-family: 'Inter', sans-serif;
  font-size: 1rem;
  transition: border-color var(--transition);
}

.form-group input:focus,
.form-group textarea:focus {
  outline: none;
  border-color: var(--primary);
}

#contact-form .btn-primary { width: 100%; text-align: center; }

/* === FOOTER === */
footer {
  border-top: 1px solid var(--border);
  padding: 60px 20px 30px;
  max-width: 1200px;
  margin: 0 auto;
}

.footer-content {
  display: flex;
  justify-content: space-between;
  gap: 40px;
  margin-bottom: 40px;
}

.footer-brand p { color: var(--text-secondary); margin-top: 8px; font-size: 0.9rem; }
.footer-links h4 { margin-bottom: 16px; font-family: 'Space Grotesk', sans-serif; }
.footer-links a { display: block; color: var(--text-secondary); margin-bottom: 8px; font-size: 0.9rem; transition: color var(--transition); }
.footer-links a:hover { color: var(--text-primary); }

.footer-bottom {
  border-top: 1px solid var(--border);
  padding-top: 24px;
  text-align: center;
  color: var(--text-secondary);
  font-size: 0.85rem;
}

/* === BACK TO TOP === */
#back-to-top {
  display: none;
  position: fixed;
  bottom: 30px;
  right: 30px;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: var(--gradient);
  color: white;
  border: none;
  font-size: 1.2rem;
  cursor: pointer;
  transition: transform var(--transition);
  z-index: 99;
}

#back-to-top:hover { transform: translateY(-3px); }

/* === HAMBURGER MENU === */
.hamburger {
  display: none;
  font-size: 1.5rem;
  background: none;
  border: none;
  color: var(--text-primary);
  cursor: pointer;
}

/* === SCROLL REVEAL === */
.reveal {
  opacity: 0;
  transform: translateY(30px);
  transition: opacity 0.6s ease, transform 0.6s ease;
}

.reveal.visible {
  opacity: 1;
  transform: translateY(0);
}

/* === DARK THEME OVERRIDE (light mode) === */
.dark-theme {
  --bg-dark: #F5F5F7;
  --bg-card: #FFFFFF;
  --text-primary: #1A1A2E;
  --text-secondary: #555;
  --border: #E0E0E0;
}

/* === SKELETON LOADER === */
.skeleton-card {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 40px 30px;
}

.skeleton-line {
  height: 16px;
  background: var(--border);
  border-radius: 4px;
  margin-bottom: 12px;
  animation: pulse 1.5s ease-in-out infinite;
}

.skeleton-line.short { width: 60%; }

@keyframes pulse {
  0%, 100% { opacity: 0.4; }
  50% { opacity: 1; }
}

.error-state {
  text-align: center;
  padding: 40px;
  color: var(--text-secondary);
}

.error-state button {
  margin-top: 16px;
  padding: 10px 24px;
  background: var(--gradient);
  color: white;
  border: none;
  border-radius: 8px;
  cursor: pointer;
}

.success {
  text-align: center;
  padding: 40px;
  color: var(--primary);
}

/* === RESPONSIVE: TABLET (768px) === */
@media (max-width: 768px) {
  nav { padding: 16px 20px; }

  .hamburger { display: block; }

  nav ul {
    display: none;
    position: absolute;
    top: 60px;
    left: 0;
    right: 0;
    background: var(--bg-dark);
    border-bottom: 1px solid var(--border);
    flex-direction: column;
    text-align: center;
    padding: 20px 0;
    gap: 16px;
  }

  nav ul.active { display: flex; }

  .cta-btn { display: none; }

  #hero { padding: 80px 20px 60px; }
  #hero h1 { font-size: 2.5rem; }
  #hero > p { font-size: 1.05rem; }

  section { padding: 60px 20px; }
  section h2 { font-size: 2rem; }

  .features-grid,
  .pricing-grid,
  .testimonials-grid {
    flex-direction: column;
    align-items: center;
  }

  .feature-card,
  .pricing-card,
  .testimonial-card {
    max-width: 100%;
    width: 100%;
  }

  .footer-content {
    flex-direction: column;
    gap: 30px;
  }

  .price { font-size: 2.5rem; }
}

/* === RESPONSIVE: MOBILE (480px) === */
@media (max-width: 480px) {
  #hero h1 { font-size: 2rem; }
  #hero > p { font-size: 0.95rem; }

  .hero-buttons {
    flex-direction: column;
    align-items: center;
  }

  .btn-primary, .btn-secondary {
    width: 100%;
    text-align: center;
  }

  section { padding: 40px 16px; }
  section h2 { font-size: 1.6rem; }
  .section-subtitle { font-size: 0.95rem; margin-bottom: 40px; }

  .feature-card, .pricing-card, .testimonial-card {
    padding: 24px 20px;
  }
}
```n