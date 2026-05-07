# Session 6: Detailed Session Plan

## Timeline (3 Hours)

### 0:00 – 0:10 | Opening: Where Does Data Come From? 🤔
- "When you open Instagram, where do the photos come from? Not from the HTML file."
- "They come from a SERVER via an API."
- Show: https://jsonplaceholder.typicode.com/users in the browser — "This is raw API data"
- "Today we learn to fetch this data and turn it into beautiful UI."

### 0:10 – 0:25 | JSON — The Language of APIs 📄
```js
// JSON = JavaScript Object Notation — data format
{
  "name": "Ahmed",
  "age": 21,
  "skills": ["HTML", "CSS", "JS"]
}
```
- JSON looks like JS objects but keys MUST be in quotes
- `JSON.stringify(object)` → converts JS to JSON string
- `JSON.parse(jsonString)` → converts JSON string to JS object
- "localStorage stores strings. JSON lets us store objects as strings."

### 0:25 – 0:50 | Fetch API — Getting Data 📡
**Promise-based approach (.then):**
```js
fetch("https://jsonplaceholder.typicode.com/users")
  .then(response => response.json())
  .then(data => {
    console.log(data);
    data.forEach(user => console.log(user.name));
  })
  .catch(error => console.error("Failed:", error));
```

**Explain step by step:**
1. `fetch(url)` — sends a request, returns a Promise
2. `.then(response => response.json())` — converts response to JS
3. `.then(data => ...)` — now we have the actual data
4. `.catch(error => ...)` — handles failures

**Analogy:** "Ordering food delivery: place order (fetch) → wait for confirmation (promise) → food arrives (data) → or something goes wrong (catch)"

### 0:50 – 1:10 | Async/Await — Cleaner Syntax ✨
```js
async function getUsers() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const users = await response.json();
    console.log(users);
  } catch (error) {
    console.error("Error:", error);
  }
}
getUsers();
```

- `async` marks a function as asynchronous
- `await` pauses until the Promise resolves
- `try/catch` handles errors cleanly
- "Same result as .then(), but reads like normal code."

### 1:10 – 1:20 | ☕ BREAK

### 1:20 – 1:55 | Live Coding: Dynamic FlowSpace Content 💻

**1. Create a loading skeleton (5 min):**
```js
function showSkeleton(container, count = 3) {
  container.innerHTML = Array(count).fill(`
    <div class="skeleton-card">
      <div class="skeleton-line"></div>
      <div class="skeleton-line short"></div>
    </div>
  `).join("");
}
```

```css
.skeleton-card { background: var(--bg-card); border-radius: 12px; padding: 40px; }
.skeleton-line { height: 16px; background: #30363D; border-radius: 4px; margin-bottom: 12px; animation: pulse 1.5s infinite; }
.skeleton-line.short { width: 60%; }
@keyframes pulse { 0%, 100% { opacity: 0.4; } 50% { opacity: 1; } }
```

**2. Fetch and render testimonials (15 min):**
```js
async function loadTestimonials() {
  const container = document.querySelector(".testimonials-grid");
  showSkeleton(container, 3);

  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/comments?_limit=3");
    const comments = await response.json();

    container.innerHTML = comments.map(c => `
      <article class="testimonial-card">
        <p>"${c.body.slice(0, 100)}..."</p>
        <div class="author">
          <strong>${c.name.split(" ").slice(0, 2).join(" ")}</strong>
          <span>${c.email}</span>
        </div>
      </article>
    `).join("");
  } catch (error) {
    container.innerHTML = `<p class="error">Failed to load testimonials. Please try again.</p>`;
  }
}

loadTestimonials();
```

**3. Fetch and render posts as features (10 min):**
```js
async function loadFeatures() {
  const container = document.querySelector(".features-grid");
  const icons = ["⚡", "🔒", "📊"];

  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=3");
    const posts = await response.json();

    container.innerHTML = posts.map((post, i) => `
      <article class="feature-card">
        <span class="feature-icon">${icons[i]}</span>
        <h3>${post.title.slice(0, 30)}</h3>
        <p>${post.body.slice(0, 80)}...</p>
      </article>
    `).join("");
  } catch (error) {
    console.error(error);
  }
}
```

### 1:55 – 2:15 | Error Handling & Edge Cases 🛡️
- What if the API is down? → Show error message UI
- What if data is empty? → Show "No results" state
- What if the request takes too long? → Loading state stays visible
- "Always assume things will break. Plan for failure."

### 2:15 – 2:45 | Student Practice 🧑‍💻
Students implement:
1. Fetch and render at least one section dynamically
2. Add a loading skeleton while data loads
3. Add error handling with a user-friendly message
4. **Bonus:** Add a "Retry" button on error

### 2:45 – 3:00 | Wrap-Up
- "You just built a page that talks to the internet."
- "Every real app does exactly this: fetch data → render UI."
- Final session teaser: "Tomorrow we ship it. Git, GitHub, deployment, AI, career. 🚀"


---

# Session 6: Code Snippets

## 1. Fetch with .then()
```js
fetch("https://jsonplaceholder.typicode.com/posts?_limit=5")
  .then(res => res.json())
  .then(posts => posts.forEach(p => console.log(p.title)))
  .catch(err => console.error("Error:", err));
```

## 2. Fetch with async/await
```js
async function getPosts() {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=5");
    const posts = await res.json();
    return posts;
  } catch (error) {
    console.error("Failed to fetch:", error);
    return [];
  }
}
```

## 3. Render Dynamic HTML
```js
async function renderCards(url, container) {
  const res = await fetch(url);
  const data = await res.json();
  container.innerHTML = data.map(item => `
    <div class="card">
      <h3>${item.title}</h3>
      <p>${item.body}</p>
    </div>
  `).join("");
}
```

## 4. Skeleton Loader CSS
```css
.skeleton-card {
  background: var(--bg-card);
  border-radius: 12px;
  padding: 40px 30px;
}
.skeleton-line {
  height: 16px;
  background: #30363D;
  border-radius: 4px;
  margin-bottom: 12px;
  animation: pulse 1.5s ease-in-out infinite;
}
@keyframes pulse {
  0%, 100% { opacity: 0.4; }
  50% { opacity: 1; }
}
```

## 5. Error Handling UI
```js
function showError(container, message) {
  container.innerHTML = `
    <div class="error-state">
      <p>❌ ${message}</p>
      <button onclick="location.reload()">Retry</button>
    </div>
  `;
}
```

## 6. JSON Parse/Stringify
```js
const obj = { name: "Ahmed", age: 21 };
const jsonStr = JSON.stringify(obj);   // '{"name":"Ahmed","age":21}'
const parsed = JSON.parse(jsonStr);     // { name: "Ahmed", age: 21 }
```


---

# Session 6: Exercises
## Activity 1: Fetch Users (10 min) 🟢
Fetch from `https://jsonplaceholder.typicode.com/users` and log each user's name and email.

## Activity 2: Dynamic Card Renderer (15 min) 🟡
Fetch posts and render them as styled cards in a grid container using innerHTML and template literals.

## Activity 3: Loading + Error States (10 min) 🟡
Add a CSS skeleton animation while loading and a "Failed to load" message with a retry button on error.

## Mini Challenge: What's the output? (5 min) 🟢
```js
console.log("1");
setTimeout(() => console.log("2"), 0);
console.log("3");
// Answer: 1, 3, 2 — async code runs AFTER sync code
```


---

# Session 6: Tasks
## 🟢 Easy
### Task 1: Fetch and display 5 user profiles from JSONPlaceholder.
### Task 2: Add a loading message ("Loading...") that disappears when data arrives.

## 🟡 Medium
### Task 3: Fetch photos from `https://jsonplaceholder.typicode.com/photos?_limit=6` and render them as an image gallery with title captions.
### Task 4: Add error handling — if the API fails, show a styled error card with a "Retry" button.

## 🔴 Challenge
### Task 5: Create a search function that fetches all posts, then filters them by title based on user input in real-time.
### Task 6: Fetch data from TWO different endpoints (users + posts), combine them, and display "User X wrote Y posts."


---

# Session 6: Common Mistakes

## 1. Forgetting await
```js
// ❌ Returns a Promise, not data
const data = fetch(url);
// ✅ Returns actual data
const response = await fetch(url);
const data = await response.json();
```

## 2. Forgetting response.json()
```js
// ❌ response is a Response object, not the data
const response = await fetch(url);
console.log(response); // Response { status: 200, ... }
// ✅ Parse the response body
const data = await response.json();
```

## 3. Using await Outside async Function
```js
// ❌ SyntaxError
const data = await fetch(url);
// ✅ Must be inside async function
async function getData() { const data = await fetch(url); }
```

## 4. Not Handling Errors
```js
// ❌ If API fails, app crashes silently
const res = await fetch(url);
// ✅ Always wrap in try/catch
try { const res = await fetch(url); } catch (e) { showError(e); }
```

## 5. CORS Errors
- Some APIs block browser requests
- "This is a server-side restriction, not your fault"
- Use APIs that support CORS (JSONPlaceholder does)

## 6. Not Checking response.ok
```js
const res = await fetch(url);
if (!res.ok) throw new Error(`HTTP ${res.status}`);
const data = await res.json();
```

