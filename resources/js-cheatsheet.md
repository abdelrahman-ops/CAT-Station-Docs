---
outline: deep
---

# JavaScript Cheatsheet

## Variables
```javascript
let name = 'Ahmed';       // Can change later
const PI = 3.14;          // Cannot change (use by default)
// var is old — avoid it
```

## Data Types
```javascript
'Hello'          // String
42               // Number
true / false     // Boolean
null             // Intentionally empty
undefined        // Not yet assigned
[1, 2, 3]        // Array
{ name: 'Ahmed' } // Object
```

## Template Literals
```javascript
const name = 'Ahmed';
const greeting = `Hello, ${name}! You are ${20 + 5} years old.`;
```

## Operators

| Operator | Purpose | Example |
|----------|---------|---------|
| `===` | Strict equality | `5 === '5'` → `false` |
| `!==` | Strict inequality | `5 !== '5'` → `true` |
| `&&` | AND | `true && false` → `false` |
| `\|\|` | OR | `true \|\| false` → `true` |
| `? :` | Ternary | `age >= 18 ? 'Adult' : 'Minor'` |

## Conditionals
```javascript
if (score >= 90) {
  console.log('Excellent');
} else if (score >= 60) {
  console.log('Good');
} else {
  console.log('Needs work');
}

// Ternary
const grade = score >= 60 ? 'Pass' : 'Fail';
```

## Functions
```javascript
// Regular function
function greet(name) {
  return `Hello, ${name}!`;
}

// Arrow function
const greet = (name) => `Hello, ${name}!`;

// Arrow with body
const calculate = (a, b) => {
  const result = a + b;
  return result;
};
```

## Arrays
```javascript
const fruits = ['apple', 'banana', 'cherry'];

fruits.push('date');        // Add to end
fruits.pop();               // Remove from end
fruits.length;              // 3
fruits.includes('apple');   // true
```

## Array Methods
```javascript
const numbers = [1, 2, 3, 4, 5];

// forEach — loop through
numbers.forEach(num => console.log(num));

// map — transform each item
const doubled = numbers.map(num => num * 2);
// [2, 4, 6, 8, 10]

// filter — keep matching items
const evens = numbers.filter(num => num % 2 === 0);
// [2, 4]

// find — first match
const found = numbers.find(num => num > 3);
// 4
```

## Objects
```javascript
const user = {
  name: 'Ahmed',
  age: 21,
  isStudent: true,
  greet() {
    return `Hi, I'm ${this.name}`;
  }
};

user.name;        // 'Ahmed'
user.age = 22;    // Update
user.greet();     // "Hi, I'm Ahmed"
```

## Array of Objects
```javascript
const features = [
  { icon: '', title: 'Fast', desc: 'Built for speed' },
  { icon: '', title: 'Secure', desc: 'End-to-end encryption' },
  { icon: '', title: 'Analytics', desc: 'Real-time insights' }
];

features.forEach(f => console.log(f.title));
```

## Loops
```javascript
// For loop
for (let i = 0; i < 5; i++) {
  console.log(i);
}

// For...of (arrays)
for (const item of fruits) {
  console.log(item);
}

// forEach (arrays)
fruits.forEach((item, index) => {
  console.log(`${index}: ${item}`);
});
```

## Destructuring
```javascript
// Array
const [first, second] = ['a', 'b'];

// Object
const { name, age } = user;
```

## Spread Operator
```javascript
const arr1 = [1, 2, 3];
const arr2 = [...arr1, 4, 5]; // [1, 2, 3, 4, 5]

const obj2 = { ...user, role: 'dev' };
```

## DOM Selection
```javascript
document.querySelector('.card');         // First match
document.querySelectorAll('.card');      // All matches
document.getElementById('hero');         // By ID
```

## DOM Manipulation
```javascript
const el = document.querySelector('.title');

el.textContent = 'New Text';            // Change text
el.innerHTML = '<strong>Bold</strong>';  // Change HTML
el.classList.add('active');              // Add class
el.classList.remove('active');           // Remove class
el.classList.toggle('dark');             // Toggle class
el.style.color = 'red';                 // Inline style
el.setAttribute('id', 'main');          // Set attribute
```

## Events
```javascript
const btn = document.querySelector('.btn');

btn.addEventListener('click', (e) => {
  console.log('Clicked!', e.target);
});

// Form submit
form.addEventListener('submit', (e) => {
  e.preventDefault(); // Stop page reload
  // Handle form data
});
```

## localStorage
```javascript
localStorage.setItem('theme', 'dark');       // Save
const theme = localStorage.getItem('theme'); // Read
localStorage.removeItem('theme');            // Delete
```

## Fetch API
```javascript
// With async/await (recommended)
async function getData() {
  try {
    const response = await fetch('https://api.example.com/data');
    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.error('Error:', error);
  }
}

// With .then()
fetch('https://api.example.com/data')
  .then(res => res.json())
  .then(data => console.log(data))
  .catch(err => console.error(err));
```

## Console Methods
```javascript
console.log('Info');           // General output
console.error('Error!');      // Error (red)
console.warn('Warning');      // Warning (yellow)
console.table(arrayOfObjects); // Table format
```
