# Session 3: Detailed Session Plan

## Timeline (3 Hours)

### 0:00 – 0:10 | Opening: The Resize Test 📱
- Open FlowSpace in browser, resize the window to phone size
- "See how it breaks? Cards overflow, text is tiny, nav is unusable."
- "By the end of today, this will work perfectly on every screen."
- Quick CSS recap quiz

### 0:10 – 0:25 | CSS Variables (Custom Properties) 🎨
- Why: "Imagine changing your primary color in 50 places. Variables = change once."
```css
:root {
  --primary: #6C63FF;
  --bg-dark: #0D1117;
  --text-primary: #F0F6FC;
}
h1 { color: var(--primary); }
```
- Live refactor: replace all hardcoded colors with variables
- Show dark/light theme preview: "Change one variable, entire site changes"

### 0:25 – 0:55 | CSS Grid 🔲
**The key difference from Flexbox:**
- Flexbox = 1D (row OR column)
- Grid = 2D (rows AND columns simultaneously)

**Build step by step:**
```css
.pricing-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 30px;
}
```

**Teach:**
1. `display: grid` — activate grid
2. `grid-template-columns` — define columns
3. `fr` unit — fractional unit (shares available space)
4. `repeat(3, 1fr)` — shorthand for "3 equal columns"
5. `gap` — space between grid items
6. `grid-column: span 2` — item takes 2 columns

**Visual:** Draw a grid on whiteboard, label rows and columns, show how items fill cells.

### 0:55 – 1:20 | Media Queries & Mobile-First 📐
**Mobile-First philosophy:**
- Start with mobile styles (default)
- Add complexity for larger screens with `min-width`

```css
/* Mobile (default) */
.features-grid { grid-template-columns: 1fr; }

/* Tablet */
@media (min-width: 768px) {
  .features-grid { grid-template-columns: repeat(2, 1fr); }
}

/* Desktop */
@media (min-width: 1024px) {
  .features-grid { grid-template-columns: repeat(3, 1fr); }
}
```

**Common breakpoints:**
| Device | Breakpoint |
|--------|-----------|
| Mobile | < 480px (default) |
| Large phones | 480px |
| Tablets | 768px |
| Desktops | 1024px |
| Large screens | 1200px |

**Demo:** Resize browser → show grid changing from 1 → 2 → 3 columns

### 1:20 – 1:30 | ☕ BREAK

### 1:30 – 2:20 | Live Coding: Make FlowSpace Responsive 💻
**Build in this order:**

**1. Container utility:**
```css
.container { max-width: 1200px; margin: 0 auto; padding: 0 20px; }
```

**2. Responsive navigation:**
```css
/* Mobile: stack vertically, hide by default */
@media (max-width: 768px) {
  nav { flex-direction: column; gap: 16px; }
  nav ul { flex-direction: column; text-align: center; }
  .cta-btn { display: none; }
}
```

**3. Responsive hero:**
```css
@media (max-width: 768px) {
  #hero h1 { font-size: 2rem; }
  #hero p { font-size: 1rem; }
  #hero { padding: 60px 20px 40px; }
}
```

**4. Responsive grids (features, pricing, testimonials):**
```css
@media (max-width: 768px) {
  .features-grid, .pricing-grid, .testimonials-grid {
    grid-template-columns: 1fr;
  }
}
@media (min-width: 769px) and (max-width: 1024px) {
  .pricing-grid { grid-template-columns: repeat(2, 1fr); }
}
```

**5. Responsive form:**
```css
form { max-width: 600px; margin: 0 auto; }
input, textarea { width: 100%; padding: 12px; margin-bottom: 16px; }
```

### 2:20 – 2:45 | Student Practice 🧑‍💻
Students make remaining sections responsive:
- Footer layout adjusts on mobile
- FAQ section padding/font adjustments
- Test on Chrome DevTools device mode (Ctrl+Shift+M)
- Try different devices: iPhone SE, iPad, Desktop

### 2:45 – 3:00 | Wrap-Up
- DevTools responsive mode demo
- "Your website now works on 4 billion mobile devices."
- Home tasks assigned
- Teaser: "Next session, we give it a BRAIN. JavaScript time. ⚡"


---

# Session 3: Code Snippets

## 1. CSS Grid Basics
```css
.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 30px;
}
```

## 2. Grid Spanning
```css
.wide-card { grid-column: span 2; }
.tall-card { grid-row: span 2; }
```

## 3. Media Query Pattern
```css
/* Mobile first (default styles) */
.grid { grid-template-columns: 1fr; }

@media (min-width: 768px) {
  .grid { grid-template-columns: repeat(2, 1fr); }
}

@media (min-width: 1024px) {
  .grid { grid-template-columns: repeat(3, 1fr); }
}
```

## 4. Responsive Typography
```css
:root {
  --heading-xl: 2rem;
  --heading-lg: 1.5rem;
}

@media (min-width: 768px) {
  :root {
    --heading-xl: 3rem;
    --heading-lg: 2rem;
  }
}

@media (min-width: 1024px) {
  :root {
    --heading-xl: 4rem;
    --heading-lg: 2.5rem;
  }
}
```

## 5. Responsive Container
```css
.container {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}
```

## 6. Mobile Nav Prep
```css
.hamburger {
  display: none;
  font-size: 1.5rem;
  background: none;
  border: none;
  color: var(--text-primary);
  cursor: pointer;
}

@media (max-width: 768px) {
  .hamburger { display: block; }
  nav ul {
    display: none;
    flex-direction: column;
    width: 100%;
    text-align: center;
    padding: 20px 0;
  }
  nav ul.active { display: flex; }
}
```

## 7. Responsive Images
```css
img {
  max-width: 100%;
  height: auto;
  display: block;
}
```


---

# Session 3: Exercises

## Activity 1: Grid Layout Builder (10 min)
**Difficulty: 🟢 Easy**
Create a 3×2 grid with 6 colored boxes:
```css
.grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
.box { height: 100px; border-radius: 8px; }
```
Experiment with: `1fr 2fr 1fr`, `repeat(2, 1fr)`, `span 2`

## Activity 2: Responsive Card Grid (15 min)
**Difficulty: 🟡 Medium**
Make a card grid that shows: 1 column on mobile, 2 on tablet, 3 on desktop.
Must use media queries with `min-width` breakpoints.

## Activity 3: CSS Variables Theme Switch (10 min)
**Difficulty: 🟡 Medium**
Create two sets of CSS variables (light and dark) and manually switch between them:
```css
:root { --bg: #0D1117; --text: #F0F6FC; }
/* .light-theme { --bg: #FFFFFF; --text: #1A1A2E; } */
```

## Mini Challenge: Flexbox vs Grid (5 min)
Given two layouts, identify which should use Flexbox and which should use Grid:
1. Navigation bar with logo left, links right → **Flexbox**
2. Photo gallery with 3 columns → **Grid**
3. Centering a single element on screen → **Flexbox**
4. Dashboard with sidebar + main content + header → **Grid**


---

# Session 3: Tasks

## 🟢 Easy
### Task 1: Make FlowSpace FAQ responsive — single column on mobile, proper padding.
### Task 2: Add CSS variables for all font sizes and change them in media queries.

## 🟡 Medium
### Task 3: Create a responsive footer with 3 columns on desktop, stacked on mobile. Include logo, links, and social icons.
### Task 4: Make the "Popular" pricing card span full width on mobile but stay in the 3-column grid on desktop.

## 🔴 Challenge
### Task 5: Create a CSS-only hamburger menu that shows/hides nav links on mobile using the checkbox hack:
```css
.menu-toggle { display: none; }
@media (max-width: 768px) {
  .menu-toggle { display: block; }
  nav ul { display: none; }
  #menu-checkbox:checked ~ nav ul { display: flex; flex-direction: column; }
}
```
### Task 6: Build a responsive image gallery with CSS Grid where some images span 2 columns/rows.


---

# Session 3: Common Mistakes

## 1. Writing max-width When Using Mobile-First
```css
/* ❌ Desktop-first (not recommended) */
@media (max-width: 768px) { ... }

/* ✅ Mobile-first (recommended) */
@media (min-width: 768px) { ... }
```

## 2. Forgetting the Meta Viewport Tag
Without this, media queries won't work on real mobile devices:
```html
<meta name="viewport" content="width=device-width, initial-scale=1.0">
```

## 3. Using px Instead of fr for Grid Columns
```css
/* ❌ Fixed — breaks on small screens */
grid-template-columns: 400px 400px 400px;

/* ✅ Flexible */
grid-template-columns: repeat(3, 1fr);
```

## 4. Not Testing on Actual Mobile Sizes
- Always use DevTools device mode
- Test on real phones if possible
- Common widths: 375px (iPhone), 768px (iPad), 1024px (laptop)

## 5. Overlapping Media Queries
```css
/* ❌ Overlapping — both apply at 768px */
@media (max-width: 768px) { ... }
@media (min-width: 768px) { ... }

/* ✅ Clean boundaries */
@media (max-width: 767px) { ... }
@media (min-width: 768px) { ... }
```

## 6. Content Overflow on Mobile
Images and elements wider than viewport cause horizontal scroll.
```css
img { max-width: 100%; height: auto; }
* { box-sizing: border-box; }
```

## 7. Hardcoded Heights on Responsive Layouts
```css
/* ❌ Fixed height breaks when content grows */
.card { height: 300px; }

/* ✅ Let content determine height */
.card { min-height: 300px; }
```

