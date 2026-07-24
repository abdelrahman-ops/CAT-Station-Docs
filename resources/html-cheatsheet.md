---
outline: deep
---

# HTML Cheatsheet

## Document Structure
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Page Title</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <!-- Content goes here -->
  <script src="script.js"></script>
</body>
</html>
```

## Text Elements

| Tag | Purpose | Example |
|-----|---------|---------|
| `<h1>` – `<h6>` | Headings (h1 = main title, only ONE per page) | `<h1>Main Title</h1>` |
| `<p>` | Paragraph | `<p>Some text here.</p>` |
| `<strong>` | Important text (bold with meaning) | `<strong>critical</strong>` |
| `<em>` | Emphasized text (italic with meaning) | `<em>note this</em>` |
| `<br>` | Line break (void element) | `Line 1<br>Line 2` |
| `<hr>` | Horizontal rule / divider | `<hr>` |
| `<mark>` | Highlighted text | `<mark>highlighted</mark>` |
| `<small>` | Fine print | `<small>Terms apply</small>` |

## Lists
```html
<!-- Unordered (bullets) -->
<ul>
  <li>Item one</li>
  <li>Item two</li>
</ul>

<!-- Ordered (numbers) -->
<ol>
  <li>First step</li>
  <li>Second step</li>
</ol>
```

## Links
```html
<!-- External (new tab) -->
<a href="https://google.com" target="_blank">Google</a>

<!-- Internal section jump -->
<a href="#pricing">See Pricing</a>

<!-- Internal page -->
<a href="about.html">About Us</a>
```

## Images
```html
<img src="images/hero.png" alt="Description of image">
```
- `alt` is **required** for accessibility
- Use relative paths for local images

## Forms
```html
<form>
  <label for="name">Name:</label>
  <input type="text" id="name" placeholder="John" required>

  <label for="email">Email:</label>
  <input type="email" id="email" placeholder="john@example.com">

  <textarea id="msg" rows="4" placeholder="Message..."></textarea>

  <select id="plan">
    <option value="free">Free</option>
    <option value="pro">Pro</option>
  </select>

  <button type="submit">Submit</button>
</form>
```

## Input Types
| Type | Purpose |
|------|---------|
| `text` | Single-line text |
| `email` | Email (validates format) |
| `password` | Hidden characters |
| `number` | Numeric input |
| `checkbox` | Multiple choices |
| `radio` | Single choice from group |
| `file` | File upload |
| `submit` | Submit button |

## Semantic Elements

| Tag | Purpose |
|-----|---------|
| `<header>` | Page or section header (logo + nav) |
| `<nav>` | Navigation links |
| `<main>` | Main content (only ONE per page) |
| `<section>` | Thematic group of content |
| `<article>` | Self-contained content (card, post) |
| `<aside>` | Sidebar or related content |
| `<footer>` | Page or section footer |
| `<details>` + `<summary>` | Expandable/collapsible content |

## Block vs Inline
- **Block** elements start on new line and take full width: `div`, `p`, `h1-h6`, `section`, `ul`, `form`
- **Inline** elements flow within text: `span`, `a`, `strong`, `em`, `img`, `input`

## Common Attributes

| Attribute | Purpose | Example |
|-----------|---------|---------|
| `id` | Unique identifier | `id="hero"` |
| `class` | Reusable group name | `class="card"` |
| `src` | Source (images, scripts) | `src="image.png"` |
| `href` | Link destination | `href="page.html"` |
| `alt` | Image description | `alt="A photo"` |
| `placeholder` | Input hint text | `placeholder="Enter name"` |
| `required` | Makes field mandatory | `required` |
| `target` | Link behavior | `target="_blank"` |

## Special Characters

| Character | Code |
|-----------|------|
| © | `&copy;` |
| & | `&amp;` |
| < | `&lt;` |
| > | `&gt;` |
| non-breaking space | `&nbsp;` |
