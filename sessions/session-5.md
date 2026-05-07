# Session 5: Detailed Session Plan

## Timeline (3 Hours)

### 0:00 – 0:10 | Opening: The Bridge 🌉
- "Until now, JS lived in the console. Today it escapes and controls the page."
- Demo: Click a button → page changes color. "That's DOM manipulation."
- Quick JS recap: "What's an array of objects? What does forEach do?"

### 0:10 – 0:25 | DOM Selection 🎯
**What is the DOM?**
> "The browser reads HTML and builds a tree of objects. JavaScript can grab any branch and modify it."

```js
// Select ONE element
const title = document.querySelector("#hero h1");
const btn = document.querySelector(".btn-primary");

// Select ALL elements
const cards = document.querySelectorAll(".feature-card");
cards.forEach(card => console.log(card.textContent));
```

**Interactive:** Students select 5 different elements and log them.

### 0:25 – 0:45 | DOM Manipulation 🔧
**Change content:**
```js
title.textContent = "New Title";
title.innerHTML = "<span>Styled</span> Title";
```

**Change styles with classList (preferred):**
```js
element.classList.add("active");
element.classList.remove("hidden");
element.classList.toggle("dark-theme");
element.classList.contains("active"); // true/false
```

**Change attributes:**
```js
img.setAttribute("src", "new-image.png");
link.setAttribute("href", "https://new-url.com");
```

### 0:45 – 1:05 | Events — Listening to Users 👂
```js
const btn = document.querySelector("#submit");
btn.addEventListener("click", function(event) {
  console.log("Button clicked!");
  console.log(event.target); // the element that was clicked
});
```

**Key events:** click, submit, scroll, input, keydown, mouseover

**The event object:**
- `event.target` — the element that triggered the event
- `event.preventDefault()` — stop default behavior (form refresh)

### 1:05 – 1:15 | ☕ BREAK

### 1:15 – 1:55 | Live Coding: Make FlowSpace Interactive 💻

**1. Mobile Navigation Toggle (10 min):**
```js
const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector("nav ul");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
  hamburger.textContent = navLinks.classList.contains("active") ? "✕" : "☰";
});
```

**2. Dark Mode Toggle (15 min):**

CSS setup:
```css
.dark-theme {
  --bg-dark: #F5F5F5;
  --bg-card: #FFFFFF;
  --text-primary: #1A1A2E;
  --text-secondary: #555;
  --border: #DDD;
}
```

JavaScript:
```js
const themeBtn = document.querySelector("#theme-toggle");
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "light") document.body.classList.add("dark-theme");

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-theme");
  const isLight = document.body.classList.contains("dark-theme");
  localStorage.setItem("theme", isLight ? "light" : "dark");
  themeBtn.textContent = isLight ? "🌙" : "☀️";
});
```

**3. Scroll Reveal Animation (10 min):**
```css
.reveal { opacity: 0; transform: translateY(30px); transition: all 0.6s ease; }
.reveal.visible { opacity: 1; transform: translateY(0); }
```

```js
const revealElements = document.querySelectorAll("section");
revealElements.forEach(el => el.classList.add("reveal"));

window.addEventListener("scroll", () => {
  revealElements.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < window.innerHeight - 100) {
      el.classList.add("visible");
    }
  });
});
```

**4. Smooth Scroll for Nav Links (5 min):**
```js
document.querySelectorAll('nav a[href^="#"]').forEach(link => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    document.querySelector(link.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});
```

### 1:55 – 2:15 | Forms & Validation 📝
```js
const form = document.querySelector("#contact form");
const nameInput = document.querySelector("#contact-name");
const emailInput = document.querySelector("#contact-email");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  if (!nameInput.value.trim()) {
    alert("Name is required!");
    return;
  }
  if (!emailInput.value.includes("@")) {
    alert("Please enter a valid email!");
    return;
  }

  // Success
  form.innerHTML = `<div class="success">
    <h3>✅ Thank you, ${nameInput.value}!</h3>
    <p>We'll be in touch soon.</p>
  </div>`;
});
```

### 2:15 – 2:45 | Student Practice 🧑‍💻
Students implement:
1. Mobile nav toggle on their FlowSpace
2. Dark/light mode with localStorage
3. Scroll reveal on all sections
4. Contact form validation
5. **Bonus:** Back-to-top button that appears on scroll

### 2:45 – 3:00 | Wrap-Up
- "Your page is now ALIVE. Interactive. Responsive. Beautiful."
- Demo the complete interactive FlowSpace
- Home tasks assigned
- Teaser: "Next session — we fetch REAL data from the internet."


---

# Session 5: Code Snippets

## 1. DOM Selection
```js
const hero = document.querySelector("#hero");
const allCards = document.querySelectorAll(".feature-card");
const form = document.querySelector("#contact form");
```

## 2. classList Operations
```js
element.classList.add("active");
element.classList.remove("hidden");
element.classList.toggle("dark-theme");
```

## 3. Event Listeners
```js
btn.addEventListener("click", () => { /* ... */ });
form.addEventListener("submit", (e) => { e.preventDefault(); /* ... */ });
window.addEventListener("scroll", () => { /* ... */ });
input.addEventListener("input", (e) => { console.log(e.target.value); });
```

## 4. Mobile Nav Toggle
```js
const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector("nav ul");
hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
  hamburger.textContent = navLinks.classList.contains("active") ? "✕" : "☰";
});
```

## 5. Dark Mode with localStorage
```js
const themeBtn = document.querySelector("#theme-toggle");
if (localStorage.getItem("theme") === "light") {
  document.body.classList.add("dark-theme");
}
themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-theme");
  const theme = document.body.classList.contains("dark-theme") ? "light" : "dark";
  localStorage.setItem("theme", theme);
  themeBtn.textContent = theme === "light" ? "🌙" : "☀️";
});
```

## 6. Scroll Reveal
```js
const sections = document.querySelectorAll("section");
sections.forEach(s => s.classList.add("reveal"));
window.addEventListener("scroll", () => {
  sections.forEach(s => {
    if (s.getBoundingClientRect().top < window.innerHeight - 100) {
      s.classList.add("visible");
    }
  });
});
```

## 7. Form Validation
```js
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.querySelector("#contact-name").value.trim();
  const email = document.querySelector("#contact-email").value.trim();
  if (!name) { showError("name", "Name is required"); return; }
  if (!email.includes("@")) { showError("email", "Invalid email"); return; }
  form.innerHTML = `<div class="success"><h3>✅ Thanks, ${name}!</h3></div>`;
});
```

## 8. Smooth Scroll
```js
document.querySelectorAll('nav a[href^="#"]').forEach(link => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    document.querySelector(link.getAttribute("href")).scrollIntoView({ behavior: "smooth" });
  });
});
```

## 9. Back to Top Button
```js
const topBtn = document.querySelector("#back-to-top");
window.addEventListener("scroll", () => {
  topBtn.style.display = window.scrollY > 300 ? "block" : "none";
});
topBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
```


---

# Session 5: Exercises

## Activity 1: DOM Selection Race (5 min) 🟢
Select and log these elements using querySelector:
1. The main heading (h1)
2. All navigation links
3. The contact form submit button
4. All feature cards
5. The footer paragraph

## Activity 2: Toggle Master (10 min) 🟡
Create a button that toggles a "highlight" class on every feature card simultaneously.

## Activity 3: Interactive Form (15 min) 🟡
Build form validation that:
- Shows error messages below each invalid field (not alert)
- Highlights invalid inputs with a red border
- Shows a success message replacing the form on valid submit
- Clears error styling when user starts typing

## Mini Challenge: Click Counter (5 min) 🟢
Create a button that displays how many times it's been clicked:
```js
let count = 0;
btn.addEventListener("click", () => {
  count++;
  btn.textContent = `Clicked ${count} times`;
});
```

## Mini Challenge: Dynamic Copyright Year (2 min) 🟢
```js
document.querySelector(".year").textContent = new Date().getFullYear();
```


---

# Session 5: Tasks

## 🟢 Easy
### Task 1: Add a "Back to Top" button that appears when scrolling down and smooth-scrolls to top.
### Task 2: Auto-update the copyright year in the footer using JS.

## 🟡 Medium
### Task 3: Implement dark mode that: toggles via button, saves preference to localStorage, loads saved theme on page refresh, changes the button icon (☀️/🌙).
### Task 4: Add input validation that shows error messages BELOW each field (not alert popups) with red border styling on invalid fields.

## 🔴 Challenge
### Task 5: Create a dynamic FAQ accordion using JavaScript — click a question to show/hide the answer with smooth height animation.
### Task 6: Build a typing effect for the hero heading that types out "Productivity, Reimagined." character by character using setInterval.


---

# Session 5: Common Mistakes

## 1. Selecting Elements Before They Exist
```html
<!-- ❌ Script in <head> — elements don't exist yet -->
<head><script src="script.js"></script></head>
<!-- ✅ Script at end of <body> -->
<body>...content...<script src="script.js"></script></body>
```

## 2. querySelector Without . or #
```js
// ❌ Missing dot — looks for <feature-card> element
document.querySelector("feature-card");
// ✅ Correct — looks for class
document.querySelector(".feature-card");
```

## 3. Forgetting preventDefault on Forms
```js
// ❌ Page refreshes, all JS work is lost
form.addEventListener("submit", () => { console.log("submitted"); });
// ✅ Prevents refresh
form.addEventListener("submit", (e) => { e.preventDefault(); });
```

## 4. Using innerHTML for User Input (XSS Risk)
```js
// ❌ Dangerous — user could inject scripts
div.innerHTML = userInput;
// ✅ Safe — treats as plain text
div.textContent = userInput;
```

## 5. Case Sensitivity in Class Names
```js
// ❌ CSS class is "dark-theme" but JS uses "Dark-Theme"
document.body.classList.toggle("Dark-Theme"); // won't work!
// ✅ Exact match
document.body.classList.toggle("dark-theme");
```

## 6. Forgetting to Save Theme Toggle State
Dark mode resets on refresh without localStorage:
```js
// Always check localStorage on page load
if (localStorage.getItem("theme") === "light") {
  document.body.classList.add("dark-theme");
}
```

## 7. addEventListener on Non-Existent Element
```js
// If element doesn't exist, this crashes
const btn = document.querySelector("#non-existent");
btn.addEventListener("click", () => {}); // TypeError!
// ✅ Check first
if (btn) btn.addEventListener("click", () => {});
```

