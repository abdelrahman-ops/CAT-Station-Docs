import { defineConfig } from 'vitepress'

export default defineConfig({
  title: "CAT Station",
  description: "Frontend Track — Build Real. Ship Real. Think Like a Developer.",
  lang: 'en-US',
  themeConfig: {
    logo: '/logo.svg',
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Sessions', link: '/sessions/session-1' },
      { text: 'Resources', link: '/resources/html-cheatsheet' },
      { text: 'Guide', link: '/guide' }
    ],
    sidebar: [
      {
        text: 'Getting Started',
        items: [
          { text: 'About the Bootcamp', link: '/about' },
          { text: 'How to Use This Repo', link: '/guide' }
        ]
      },
      {
        text: 'Sessions',
        items: [
          { text: '1. The Web Blueprint (HTML)', link: '/sessions/session-1' },
          { text: '2. The Art of Design (CSS)', link: '/sessions/session-2' },
          { text: '3. Every Screen Matters (Responsive)', link: '/sessions/session-3' },
          { text: '4. The Logic Engine (JavaScript)', link: '/sessions/session-4' },
          { text: '5. Bringing Pages to Life (DOM)', link: '/sessions/session-5' },
          { text: '6. Connecting to the World (APIs)', link: '/sessions/session-6' },
          { text: '7. The Developer\'s Toolkit', link: '/sessions/session-7' }
        ]
      },
      {
        text: 'Cheatsheets',
        items: [
          { text: 'HTML Cheatsheet', link: '/resources/html-cheatsheet' },
          { text: 'CSS Cheatsheet', link: '/resources/css-cheatsheet' },
          { text: 'JavaScript Cheatsheet', link: '/resources/js-cheatsheet' },
          { text: 'Git Cheatsheet', link: '/resources/git-cheatsheet' }
        ]
      },
      {
        text: 'Guides',
        items: [
          { text: 'AI Usage Guidelines', link: '/resources/ai-guidelines' },
          { text: 'Career Guidance', link: '/resources/career' },
          { text: 'Recommended Tools', link: '/resources/tools' },
          { text: 'Reading Figma Designs', link: '/resources/figma' }
        ]
      },
      {
        text: 'Evaluation',
        items: [
          { text: 'Grading System', link: '/evaluation/system' },
          { text: 'Mini Quizzes', link: '/evaluation/quizzes' }
        ]
      }
    ],
    socialLinks: [
      { icon: 'github', link: 'https://github.com/abdelrahman-ops/CAT-Station-Frontend' }
    ],
    outline: {
      label: 'On This Page'
    },
    docFooter: {
      prev: 'Previous',
      next: 'Next'
    },
    search: {
      provider: 'local'
    }
  },
  head: [
    ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
    ['link', { href: 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Space+Grotesk:wght@500;600;700&display=swap', rel: 'stylesheet' }]
  ]
})
