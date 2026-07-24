---
outline: deep
---

# CSS Cheatsheet

## Linking CSS
```html
<!-- External (recommended) -->
<link rel="stylesheet" href="style.css">
```

## Selectors

| Selector | Example | Selects |
|----------|---------|---------|
| Element | `h1 { }` | All `<h1>` elements |
| Class | `.card { }` | All elements with `class="card"` |
| ID | `#hero { }` | Element with `id="hero"` |
| Universal | `* { }` | Everything |
| Descendant | `nav a { }` | All `<a>` inside `<nav>` |
| Group | `h1, h2 { }` | Both `<h1>` and `<h2>` |

## Specificity (low → high)
`element` → `.class` → `#id` → `inline style` → `!important`

## Box Model
```css
* {
  margin: 0;           /* Outside spacing */
  padding: 0;          /* Inside spacing */
  box-sizing: border-box; /* Include padding in width */
}

.card {
  margin: 20px;        /* Outside space */
  padding: 24px;       /* Inside space */
  border: 1px solid #ccc;
  border-radius: 12px; /* Rounded corners */
}
```

## Colors
```css
color: white;                    /* Named */
color: #6C63FF;                  /* Hex */
color: rgb(108, 99, 255);       /* RGB */
color: rgba(108, 99, 255, 0.5); /* RGBA (with opacity) */
color: hsl(244, 100%, 69%);     /* HSL */
```

## Typography
```css
font-family: 'Inter', sans-serif;
font-size: 16px;        /* or rem, em */
font-weight: 600;       /* 100-900 */
line-height: 1.6;
text-align: center;     /* left | right | center | justify */
text-transform: uppercase;
letter-spacing: 1px;
text-decoration: none;  /* Remove underline from links */
```

## CSS Variables
```css
:root {
  --primary: #6C63FF;
  --bg-dark: #0D1117;
  --text: #F0F6FC;
}

.button {
  background: var(--primary);
  color: var(--text);
}
```

## Flexbox
```css
.container {
  display: flex;
  justify-content: center;   /* Main axis: flex-start | center | space-between | space-around | space-evenly */
  align-items: center;       /* Cross axis: flex-start | center | flex-end | stretch */
  gap: 20px;                 /* Space between items */
  flex-direction: row;       /* row | column | row-reverse | column-reverse */
  flex-wrap: wrap;           /* Allow wrapping */
}
```

## CSS Grid
```css
.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr); /* 3 equal columns */
  gap: 24px;
}

/* Responsive grid */
@media (max-width: 768px) {
  .grid {
    grid-template-columns: 1fr; /* Stack to 1 column */
  }
}
```

## Positioning
```css
position: static;    /* Default flow */
position: relative;  /* Offset from normal position */
position: absolute;  /* Positioned relative to nearest positioned ancestor */
position: fixed;     /* Fixed to viewport */
position: sticky;    /* Sticks on scroll */
```

## Common Layout Patterns
```css
/* Center a container */
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

/* Full-height section */
.hero {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
}
```

## Transitions & Hover
```css
.button {
  transition: all 0.3s ease;
}

.button:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}
```

## Media Queries (Mobile-First)
```css
/* Base styles = mobile */

@media (min-width: 480px) {
  /* Large phones */
}

@media (min-width: 768px) {
  /* Tablets */
}

@media (min-width: 1024px) {
  /* Desktops */
}
```

## Gradients
```css
background: linear-gradient(135deg, #6C63FF 0%, #58A6FF 100%);
background: radial-gradient(circle, #6C63FF, #0D1117);
```

## Shadows
```css
box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);   /* Card shadow */
text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);    /* Text shadow */
```

## Units

| Unit | Description |
|------|-------------|
| `px` | Pixels (fixed) |
| `%` | Percentage of parent |
| `rem` | Relative to root font-size |
| `em` | Relative to parent font-size |
| `vw` / `vh` | Viewport width / height |
| `fr` | Fraction (Grid only) |

## Reset
```css
*, *::before, *::after {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Inter', sans-serif;
  line-height: 1.6;
}

a { text-decoration: none; color: inherit; }
ul { list-style: none; }
img { max-width: 100%; display: block; }
```
