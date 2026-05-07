# Session 1: Detailed Session Plan

## Timeline (3 Hours)

### 0:00 – 0:20 | Opening: Welcome & The Big Reveal 🎬
**Energy: 🔥 HIGH**

- Welcome students to CAT Station Frontend Track
- Quick round: "What do you hope to build by the end?"
- **THE HOOK**: Show the FlowSpace Figma design on the projector
  - Walk through every section: hero, features, pricing, testimonials, FAQ, contact
  - Say: *"By Session 7, YOUR version of this will be live on the internet."*
- Quick overview of the 7-session journey
- Show the project evolution: "Session 1 we build the skeleton, Session 2 we paint it..."

### 0:20 – 0:40 | How The Web Works 🌐
**Energy: 📖 MEDIUM**

**Concepts to cover:**
1. **Client-Server Model**
   - Analogy: "You (client/browser) order food (request) at a restaurant (server). The kitchen prepares it and sends it back (response)."
   - Browser sends a request → Server responds with files (HTML, CSS, JS)
   
2. **The Three Languages**
   - HTML = Structure (skeleton/bones)
   - CSS = Style (clothes/paint)
   - JavaScript = Behavior (brain/muscles)
   - Show a website → Disable CSS → Disable JS → "See? HTML is always the foundation."

3. **How a URL works**
   - Protocol (https) → Domain (google.com) → Path (/search)

**Interactive Question:**
> "When you type google.com and press Enter, what happens? Who can guess the steps?"

### 0:40 – 0:50 | Environment Setup 🛠️
**Energy: 💻 PRACTICAL**

Step-by-step:
1. Open VS Code (ensure all students have it installed)
2. Install extensions:
   - **Live Server** — instant preview in browser
   - **Prettier** — auto-format code
   - **Auto Rename Tag** — rename matching tags
3. Create project folder: `flowspace/`
4. Create first file: `index.html`
5. Type `!` + Tab → HTML5 boilerplate appears
6. Right-click → "Open with Live Server"
7. **WOW MOMENT**: Students see their empty page in the browser

**Common Issue:** Students might not see Live Server option → Make sure they opened the FOLDER, not just the file.

### 0:50 – 1:20 | HTML Foundations 📝
**Energy: 📖→💻 THEORY + LIVE CODING**

**Teach these concepts with live examples:**

**1. The Boilerplate (explain each line):**
```html
<!DOCTYPE html>        <!-- Tell browser: this is HTML5 -->
<html lang="en">       <!-- Root element, language -->
<head>
  <meta charset="UTF-8">           <!-- Character encoding -->
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>FlowSpace</title>          <!-- Browser tab title -->
</head>
<body>
  <!-- Visible content goes here -->
</body>
</html>
```

**2. Text Elements:**
- `<h1>` to `<h6>` — Headings (only ONE h1 per page for SEO)
- `<p>` — Paragraphs
- `<strong>` — Important text (bold with meaning)
- `<em>` — Emphasized text (italic with meaning)
- `<br>` — Line break (void element, no closing tag)

**3. Lists:**
- `<ul>` + `<li>` — Unordered list (bullets)
- `<ol>` + `<li>` — Ordered list (numbers)
- "Lists are the backbone of navigation menus!"

**4. Links:**
```html
<a href="https://google.com" target="_blank">Visit Google</a>
<a href="#features">Jump to Features</a>
```

**5. Images:**
```html
<img src="logo.png" alt="FlowSpace Logo">
```
- `alt` is NOT optional — accessibility + SEO
- Explain relative vs absolute paths

**Interactive Question:**
> "What's the difference between `<b>` and `<strong>`? They look the same, but one has MEANING."

### 1:20 – 1:30 | ☕ BREAK
- Students stretch, ask questions
- Mentors check on anyone struggling with setup

### 1:30 – 1:50 | Semantic HTML5 🏛️
**Energy: 📖 MEDIUM**

**Why Semantic HTML matters:**
- Show two code blocks: one with all `<div>`, one with semantic tags
- "Which one can you understand without comments?"
- SEO benefits: Google reads semantic tags
- Accessibility: Screen readers understand semantic structure

**Semantic Elements:**
```html
<header>   <!-- Top of page: logo + nav -->
<nav>      <!-- Navigation links -->
<main>     <!-- Main content (only one per page) -->
<section>  <!-- Thematic group of content -->
<article>  <!-- Self-contained content (blog post, card) -->
<aside>    <!-- Sidebar, related content -->
<footer>   <!-- Bottom of page: copyright, links -->
```

**The div vs semantic debate:**
> "div is like a blank cardboard box. section is like a labeled filing cabinet. Both hold things, but one tells you what's inside."

### 1:50 – 2:30 | Live Coding: Build FlowSpace HTML 💻
**Energy: 🔥 HIGH — MOST IMPORTANT BLOCK**

Build the complete FlowSpace structure together. Students code along.

**Order of implementation:**
1. Header with logo text and nav links
2. Hero section with headline, subtitle, and CTA button
3. Features section with 3 feature items
4. Pricing section with 3 pricing cards
5. Testimonials section with 3 quotes
6. FAQ section with details/summary
7. Contact form
8. Footer

**Instructor approach:**
- Build ONE section completely, explain every tag
- Then let students follow for the next section
- Alternate between "watch me" and "now you try"

### 2:30 – 2:50 | Student Practice: Complete the Page 🧑‍💻
**Energy: 🧑‍💻 HIGH**

**Task:** Students complete any sections they haven't finished:
- Ensure all 8 sections exist
- Add real content (not lorem ipsum)
- Add at least 2 images
- Create a complete contact form

**Mentors circulate** to help with:
- Missing closing tags
- Path issues with images
- Form structure questions

### 2:50 – 3:00 | Wrap-Up & Home Tasks 📝
**Energy: 📝 MEDIUM**

**Review:**
- Quick scroll through the complete page structure
- "This looks terrible right now. That's perfect. Tomorrow we make it beautiful."

**Home Tasks Preview:**
- Point students to the `tasks/session-1-tasks.md` file
- Emphasize: "Practice is how you learn. Reading is how you forget."

**Teaser for Session 2:**
- Show a before/after: raw HTML → styled CSS
- "Tomorrow, this skeleton gets its skin."


---

# Session 1: Code Snippets

## 1. HTML5 Boilerplate
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>FlowSpace — Productivity Reimagined</title>
</head>
<body>
  <!-- Content goes here -->
</body>
</html>
```

## 2. Text Elements
```html
<h1>Main Title (only one per page)</h1>
<h2>Section Title</h2>
<h3>Sub-section Title</h3>
<p>This is a paragraph of text.</p>
<p>This word is <strong>important</strong> and this is <em>emphasized</em>.</p>
```

## 3. Lists
```html
<!-- Unordered List -->
<ul>
  <li>Feature One</li>
  <li>Feature Two</li>
  <li>Feature Three</li>
</ul>

<!-- Ordered List -->
<ol>
  <li>Step One</li>
  <li>Step Two</li>
  <li>Step Three</li>
</ol>
```

## 4. Links
```html
<!-- External link (opens in new tab) -->
<a href="https://github.com" target="_blank">GitHub</a>

<!-- Internal section link -->
<a href="#pricing">See Pricing</a>

<!-- Internal page link -->
<a href="about.html">About Us</a>
```

## 5. Images
```html
<!-- Local image -->
<img src="images/hero.png" alt="FlowSpace dashboard preview">

<!-- External image -->
<img src="https://picsum.photos/400/300" alt="Placeholder image">
```

## 6. Forms
```html
<form>
  <label for="name">Full Name:</label>
  <input type="text" id="name" name="name" placeholder="John Doe" required>

  <label for="email">Email:</label>
  <input type="email" id="email" name="email" placeholder="john@example.com" required>

  <label for="plan">Choose Plan:</label>
  <select id="plan" name="plan">
    <option value="free">Free</option>
    <option value="pro">Pro — $19/mo</option>
    <option value="enterprise">Enterprise — $49/mo</option>
  </select>

  <label for="message">Message:</label>
  <textarea id="message" name="message" rows="4" placeholder="Tell us about your needs..."></textarea>

  <button type="submit">Get Started</button>
</form>
```

## 7. Semantic Structure
```html
<header>
  <nav>
    <a href="#" class="logo">FlowSpace</a>
    <ul>
      <li><a href="#features">Features</a></li>
      <li><a href="#pricing">Pricing</a></li>
      <li><a href="#contact">Contact</a></li>
    </ul>
  </nav>
</header>

<main>
  <section id="hero">...</section>
  <section id="features">...</section>
  <section id="pricing">...</section>
  <section id="testimonials">...</section>
  <section id="faq">...</section>
  <section id="contact">...</section>
</main>

<footer>
  <p>&copy; 2025 FlowSpace. All rights reserved.</p>
</footer>
```

## 8. FAQ with Details/Summary
```html
<details>
  <summary>What is FlowSpace?</summary>
  <p>FlowSpace is a modern productivity platform that helps teams collaborate efficiently.</p>
</details>

<details>
  <summary>Is there a free plan?</summary>
  <p>Yes! Our Starter plan is completely free with essential features included.</p>
</details>
```

## 9. Complete FlowSpace HTML Structure
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>FlowSpace — Productivity Reimagined</title>
</head>
<body>

  <!-- HEADER -->
  <header>
    <nav>
      <a href="#" class="logo">🚀 FlowSpace</a>
      <ul>
        <li><a href="#features">Features</a></li>
        <li><a href="#pricing">Pricing</a></li>
        <li><a href="#testimonials">Reviews</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
      <a href="#contact" class="cta-btn">Get Started</a>
    </nav>
  </header>

  <!-- HERO -->
  <section id="hero">
    <h1>Productivity, Reimagined.</h1>
    <p>The all-in-one workspace for modern teams. Plan, build, and ship — faster than ever.</p>
    <a href="#pricing" class="btn-primary">Start Free Trial</a>
    <a href="#features" class="btn-secondary">Learn More</a>
  </section>

  <!-- FEATURES -->
  <section id="features">
    <h2>Why FlowSpace?</h2>
    <div class="features-grid">
      <article class="feature-card">
        <span class="feature-icon">⚡</span>
        <h3>Lightning Fast</h3>
        <p>Built for speed. Every action feels instant with our optimized engine.</p>
      </article>
      <article class="feature-card">
        <span class="feature-icon">🔒</span>
        <h3>Secure by Default</h3>
        <p>Enterprise-grade security with end-to-end encryption on all your data.</p>
      </article>
      <article class="feature-card">
        <span class="feature-icon">📊</span>
        <h3>Smart Analytics</h3>
        <p>Real-time insights and dashboards to track your team's performance.</p>
      </article>
    </div>
  </section>

  <!-- PRICING -->
  <section id="pricing">
    <h2>Simple, Transparent Pricing</h2>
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
      <p>Absolutely. No contracts, no hidden fees. Cancel your subscription at any time.</p>
    </details>
    <details>
      <summary>Do you offer team discounts?</summary>
      <p>Yes, teams of 10+ get 20% off. Contact our sales team for custom enterprise pricing.</p>
    </details>
  </section>

  <!-- CONTACT -->
  <section id="contact">
    <h2>Get In Touch</h2>
    <p>Have questions? We'd love to hear from you.</p>
    <form>
      <label for="contact-name">Your Name</label>
      <input type="text" id="contact-name" name="name" placeholder="John Doe" required>

      <label for="contact-email">Your Email</label>
      <input type="email" id="contact-email" name="email" placeholder="john@example.com" required>

      <label for="contact-message">Your Message</label>
      <textarea id="contact-message" name="message" rows="5" placeholder="Tell us about your project..."></textarea>

      <button type="submit">Send Message</button>
    </form>
  </section>

  <!-- FOOTER -->
  <footer>
    <div class="footer-content">
      <p>&copy; 2025 FlowSpace. All rights reserved.</p>
      <ul>
        <li><a href="#">Twitter</a></li>
        <li><a href="#">GitHub</a></li>
        <li><a href="#">LinkedIn</a></li>
      </ul>
    </div>
  </footer>

</body>
</html>
```


---

# Session 1: Exercises & Activities

## In-Session Activity 1: My First HTML Page (15 min)
**Difficulty: 🟢 Easy**

Create a simple personal page with:
- An `<h1>` with your name
- A `<p>` about yourself (2-3 sentences)
- An unordered list of 3 hobbies
- A link to your favorite website

```html
<!-- Expected output structure -->
<h1>Ahmed Hassan</h1>
<p>I'm a computer science student who loves building things.</p>
<ul>
  <li>Gaming</li>
  <li>Photography</li>
  <li>Coding</li>
</ul>
<a href="https://github.com" target="_blank">My GitHub</a>
```

---

## In-Session Activity 2: Build a Contact Form (15 min)
**Difficulty: 🟡 Medium**

Build a form with:
- Text input for name (with label and placeholder)
- Email input for email
- A textarea for the message
- A submit button

```html
<form>
  <label for="name">Your Name:</label>
  <input type="text" id="name" placeholder="Enter your name" required>

  <label for="email">Email:</label>
  <input type="email" id="email" placeholder="your@email.com" required>

  <label for="message">Message:</label>
  <textarea id="message" rows="4" placeholder="Write your message..."></textarea>

  <button type="submit">Send Message</button>
</form>
```

---

## In-Session Activity 3: Complete FlowSpace Sections (20 min)
**Difficulty: 🟡 Medium**

Complete the remaining FlowSpace sections that weren't built during live coding:
1. Add 3 FAQ items using `<details>` and `<summary>`
2. Complete the footer with copyright and social links
3. Add `id` attributes to every section for navigation links

---

## Mini Challenge: Semantic Detective 🔍 (5 min)
**Difficulty: 🟢 Easy**

Look at this code and identify what's WRONG:
```html
<div class="top">
  <div class="logo">FlowSpace</div>
  <div class="links">
    <div><a href="#">Home</a></div>
    <div><a href="#">About</a></div>
  </div>
</div>
```

**Answer:** Everything is `<div>`. It should use semantic tags:
```html
<header>
  <h1>FlowSpace</h1>
  <nav>
    <ul>
      <li><a href="#">Home</a></li>
      <li><a href="#">About</a></li>
    </ul>
  </nav>
</header>
```

---

## Mini Challenge: Fix The Bugs 🐛 (5 min)
**Difficulty: 🟢 Easy**

Find and fix 5 errors in this HTML:
```html
<!DOCTYPE html>
<html>
<head>
  <title>My Page
</head>
<body>
  <h1>Welcome</h1>
  <p>This is my page
  <img src="photo.jpg">
  <a href="https://google.com">Google<a>
  <ul>
    <li>Item 1
    <li>Item 2</li>
</body>
</html>
```

**Errors:**
1. Missing `</title>` closing tag
2. Missing `</p>` closing tag
3. Missing `alt` attribute on `<img>`
4. Wrong closing tag `<a>` should be `</a>`
5. Missing `</li>` on first list item and `</ul>` closing tag


---

# Session 1: Tasks (Home & Practice)

## 🟢 Easy Tasks

### Task 1: HTML Cheat Sheet
Create a new HTML file called `cheatsheet.html` that demonstrates every HTML element you learned today. Include at least:
- All heading levels (h1-h6)
- Paragraphs with `<strong>` and `<em>`
- Both ordered and unordered lists
- At least 3 links (one external with `target="_blank"`)
- An image with proper `alt` text

### Task 2: Personal Bio Page
Create `bio.html` — a page about yourself with:
- Your name as h1
- A profile image
- A short bio paragraph
- A list of your top 5 skills
- Links to your social media accounts

---

## 🟡 Medium Tasks

### Task 3: FlowSpace Enhancement
Go back to your FlowSpace project and:
1. Add a `<details>` and `<summary>` FAQ section with 5 questions
2. Create a proper footer with:
   - Copyright text with `&copy;` entity
   - Links to social media (use # as placeholder hrefs)
   - A "Back to Top" link using `<a href="#top">`
3. Make sure EVERY section has an `id` attribute
4. Add `target="_blank"` to all external links

### Task 4: Multi-Page Website
Create a second page called `about.html`:
1. Link it from the main `index.html` navigation
2. Include a header with navigation back to index.html
3. Add an "About FlowSpace" section with paragraphs
4. Include a table showing "FlowSpace vs Competitors" with at least 3 rows

---

## 🔴 Challenge Tasks

### Task 5: Recipe Page from Scratch
Without looking at any notes, build a complete recipe page (`recipe.html`) that includes:
- A semantic structure (header, main, footer)
- An image of the dish
- Ingredients as an unordered list
- Steps as an ordered list
- A form for "Rate this recipe" with radio buttons (1-5 stars)
- A textarea for comments
- Proper use of `<strong>`, `<em>`, and `<mark>`

### Task 6: Debug Challenge
Open the file below and fix ALL errors (there are 10):
```html
<!doctype>
<html>
<head>
<body>
  <h1>My Portfolio<h1>
  <img src=photo.jpg>
  <p>Welcome to my site.</p
  <a href="about.html" target="blank">About Me</a>
  <form>
    <input type="text" placeholder="Name">
    <input type="email" placeholder="Email"
    <button>Submit<button>
  </form>
  <ul>
    <li>HTML<li>
    <li>CSS</li>
    <li>JavaScript</li>
  <ul>
</body>
</html>
```

---

## 📝 Submission Guidelines
- Save all files in your `flowspace/` project folder
- Test everything in the browser using Live Server
- Make sure there are NO errors in the HTML
- Bring questions about anything confusing to Session 2


---

# Session 1: Common Mistakes

## 1. Forgetting Closing Tags
```html
<!-- ❌ Wrong -->
<h1>Welcome
<p>Hello world

<!-- ✅ Correct -->
<h1>Welcome</h1>
<p>Hello world</p>
```
**Why it happens:** Beginners forget that most HTML tags come in pairs.
**Fix:** Always type the opening AND closing tag first, then fill content inside.

## 2. Mismatched Tags
```html
<!-- ❌ Wrong -->
<h1>Title</h2>

<!-- ✅ Correct -->
<h1>Title</h1>
```
**Why it happens:** Typo or copy-paste error.
**Fix:** Use VS Code's "Auto Rename Tag" extension.

## 3. Missing `alt` on Images
```html
<!-- ❌ Wrong -->
<img src="photo.jpg">

<!-- ✅ Correct -->
<img src="photo.jpg" alt="Team photo at the office">
```
**Why it happens:** Students think alt is optional.
**Explain:** "Blind users can't see images. alt describes the image for them."

## 4. Wrong File Paths
```html
<!-- ❌ Wrong (file is in images/ subfolder) -->
<img src="hero.png" alt="Hero">

<!-- ✅ Correct -->
<img src="images/hero.png" alt="Hero">
```
**Why it happens:** Students don't understand folder structure.
**Fix:** Draw the folder tree on the whiteboard.

## 5. Using `<br>` for Spacing
```html
<!-- ❌ Wrong -->
<h1>Title</h1>
<br><br><br>
<p>Content</p>

<!-- ✅ Correct (use CSS later) -->
<h1>Title</h1>
<p>Content</p>
```
**Why it happens:** They want visual space and don't know CSS yet.
**Explain:** "CSS controls spacing. HTML controls structure. Don't mix them."

## 6. Multiple `<h1>` Tags
```html
<!-- ❌ Wrong -->
<h1>Welcome</h1>
<h1>Features</h1>
<h1>Pricing</h1>

<!-- ✅ Correct -->
<h1>Welcome</h1>
<h2>Features</h2>
<h2>Pricing</h2>
```
**Why it happens:** Students think h1 = "big text."
**Explain:** "h1 is the MAIN title. Use h2 for sections. Think of it like a book — one title, many chapters."

## 7. Not Opening the Folder in VS Code
**Symptom:** Live Server doesn't work, paths break.
**Fix:** File → Open Folder → select the project folder.

## 8. Forgetting Quotes on Attributes
```html
<!-- ❌ Wrong -->
<a href=https://google.com>Google</a>

<!-- ✅ Correct -->
<a href="https://google.com">Google</a>
```

## 9. Using `target="blank"` Instead of `target="_blank"`
```html
<!-- ❌ Wrong -->
<a href="https://google.com" target="blank">Google</a>

<!-- ✅ Correct (note the underscore) -->
<a href="https://google.com" target="_blank">Google</a>
```

## 10. Nesting Block Elements Inside Inline Elements
```html
<!-- ❌ Wrong -->
<a href="#"><h2>Click me</h2></a>  <!-- technically allowed in HTML5 but confusing -->
<span><div>Content</div></span>    <!-- actually invalid -->

<!-- ✅ Better -->
<a href="#"><span>Click me</span></a>
```

