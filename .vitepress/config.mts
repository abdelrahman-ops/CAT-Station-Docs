import { defineConfig } from 'vitepress'

export default defineConfig({
  title: "CAT Station",
  description: "Frontend Track — Build Real. Ship Real. Think Like a Developer.",
  lang: 'en-US',
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/icon red-01.svg' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
    ['link', { href: 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Space+Grotesk:wght@500;600;700&display=swap', rel: 'stylesheet' }]
  ],
  themeConfig: {
    logo: '/icon red-01.svg',
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Sessions', link: '/sessions/session-1/' },
      { text: 'Roadmap', link: '/roadmap/master-roadmap' },
      { text: 'Resources', link: '/resources/html-cheatsheet' },
      { text: 'Mentor Notes', link: '/mentor-notes/general-guidelines' },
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
        text: 'Roadmap',
        collapsed: false,
        items: [
          { text: 'Master Roadmap', link: '/roadmap/master-roadmap' },
          { text: 'Project Evolution', link: '/roadmap/project-evolution' },
          { text: 'Learning Outcomes', link: '/roadmap/learning-outcomes' },
          { text: 'Delivery Strategy', link: '/roadmap/delivery-strategy' }
        ]
      },
      {
        text: 'Session 1: HTML',
        collapsed: true,
        items: [
          { text: 'Overview & Objectives', link: '/sessions/session-1/' },
          { text: 'Session Plan (3h)', link: '/sessions/session-1/session-plan' },
          { text: 'Code Snippets', link: '/sessions/session-1/code-snippets' },
          { text: 'Exercises', link: '/sessions/session-1/exercises' },
          { text: 'Home Tasks', link: '/sessions/session-1/tasks' },
          { text: 'Common Mistakes', link: '/sessions/session-1/common-mistakes' },
          { text: 'Mentor Guide', link: '/sessions/session-1/mentor-guide' },
          { text: 'Slides Outline', link: '/sessions/session-1/slides-outline' }
        ]
      },
      {
        text: 'Session 2: CSS',
        collapsed: true,
        items: [
          { text: 'Overview & Objectives', link: '/sessions/session-2/' },
          { text: 'Session Plan (3h)', link: '/sessions/session-2/session-plan' },
          { text: 'Code Snippets', link: '/sessions/session-2/code-snippets' },
          { text: 'Exercises', link: '/sessions/session-2/exercises' },
          { text: 'Home Tasks', link: '/sessions/session-2/tasks' },
          { text: 'Common Mistakes', link: '/sessions/session-2/common-mistakes' },
          { text: 'Mentor Guide', link: '/sessions/session-2/mentor-guide' },
          { text: 'Slides Outline', link: '/sessions/session-2/slides-outline' }
        ]
      },
      {
        text: 'Session 3: Responsive',
        collapsed: true,
        items: [
          { text: 'Overview & Objectives', link: '/sessions/session-3/' },
          { text: 'Session Plan (3h)', link: '/sessions/session-3/session-plan' },
          { text: 'Code Snippets', link: '/sessions/session-3/code-snippets' },
          { text: 'Exercises', link: '/sessions/session-3/exercises' },
          { text: 'Home Tasks', link: '/sessions/session-3/tasks' },
          { text: 'Common Mistakes', link: '/sessions/session-3/common-mistakes' },
          { text: 'Mentor Guide', link: '/sessions/session-3/mentor-guide' },
          { text: 'Slides Outline', link: '/sessions/session-3/slides-outline' }
        ]
      },
      {
        text: 'Session 4: JavaScript',
        collapsed: true,
        items: [
          { text: 'Overview & Objectives', link: '/sessions/session-4/' },
          { text: 'Session Plan (3h)', link: '/sessions/session-4/session-plan' },
          { text: 'Teaching Script', link: '/sessions/session-4/teaching-script' },
          { text: 'Code Snippets', link: '/sessions/session-4/code-snippets' },
          { text: 'Exercises', link: '/sessions/session-4/exercises' },
          { text: 'Home Tasks', link: '/sessions/session-4/tasks' },
          { text: 'Common Mistakes', link: '/sessions/session-4/common-mistakes' },
          { text: 'Mentor Guide', link: '/sessions/session-4/mentor-guide' },
          { text: 'Slides Outline', link: '/sessions/session-4/slides-outline' }
        ]
      },
      {
        text: 'Session 5: DOM',
        collapsed: true,
        items: [
          { text: 'Overview & Objectives', link: '/sessions/session-5/' },
          { text: 'Session Plan (3h)', link: '/sessions/session-5/session-plan' },
          { text: 'Teaching Script', link: '/sessions/session-5/teaching-script' },
          { text: 'Code Snippets', link: '/sessions/session-5/code-snippets' },
          { text: 'Exercises', link: '/sessions/session-5/exercises' },
          { text: 'Home Tasks', link: '/sessions/session-5/tasks' },
          { text: 'Common Mistakes', link: '/sessions/session-5/common-mistakes' },
          { text: 'Mentor Guide', link: '/sessions/session-5/mentor-guide' },
          { text: 'Slides Outline', link: '/sessions/session-5/slides-outline' }
        ]
      },
      {
        text: 'Session 6: APIs',
        collapsed: true,
        items: [
          { text: 'Overview & Objectives', link: '/sessions/session-6/' },
          { text: 'Session Plan (3h)', link: '/sessions/session-6/session-plan' },
          { text: 'Code Snippets', link: '/sessions/session-6/code-snippets' },
          { text: 'Exercises', link: '/sessions/session-6/exercises' },
          { text: 'Home Tasks', link: '/sessions/session-6/tasks' },
          { text: 'Common Mistakes', link: '/sessions/session-6/common-mistakes' },
          { text: 'Mentor Guide', link: '/sessions/session-6/mentor-guide' },
          { text: 'Slides Outline', link: '/sessions/session-6/slides-outline' }
        ]
      },
      {
        text: 'Session 7: Toolkit',
        collapsed: true,
        items: [
          { text: 'Overview & Objectives', link: '/sessions/session-7/' },
          { text: 'Session Plan (3h)', link: '/sessions/session-7/session-plan' },
          { text: 'Code Snippets', link: '/sessions/session-7/code-snippets' },
          { text: 'Exercises', link: '/sessions/session-7/exercises' },
          { text: 'Home Tasks', link: '/sessions/session-7/tasks' },
          { text: 'Common Mistakes', link: '/sessions/session-7/common-mistakes' },
          { text: 'Mentor Guide', link: '/sessions/session-7/mentor-guide' },
          { text: 'Slides Outline', link: '/sessions/session-7/slides-outline' }
        ]
      },
      {
        text: 'Project Stages',
        collapsed: true,
        items: [
          { text: 'Evolution Overview', link: '/project-stages/' },
          { text: 'Stage 1: HTML Skeleton', link: '/project-stages/stage-1-html' },
          { text: 'Stage 2: CSS Design', link: '/project-stages/stage-2-css' },
          { text: 'Stage 3: Responsive', link: '/project-stages/stage-3-responsive' },
          { text: 'Stage 4: JavaScript', link: '/project-stages/stage-4-js' },
          { text: 'Stage 5: Interactive', link: '/project-stages/stage-5-interactive' },
          { text: 'Stage 6: Final', link: '/project-stages/stage-6-final' }
        ]
      },
      {
        text: 'Mentor Notes',
        collapsed: true,
        items: [
          { text: 'General Guidelines', link: '/mentor-notes/general-guidelines' },
          { text: 'Common Student Issues', link: '/mentor-notes/common-student-issues' },
          { text: 'Evaluation Rubric', link: '/mentor-notes/evaluation-rubric' }
        ]
      },
      {
        text: 'Cheatsheets',
        collapsed: true,
        items: [
          { text: 'HTML Cheatsheet', link: '/resources/html-cheatsheet' },
          { text: 'CSS Cheatsheet', link: '/resources/css-cheatsheet' },
          { text: 'JavaScript Cheatsheet', link: '/resources/js-cheatsheet' },
          { text: 'Git Cheatsheet', link: '/resources/git-cheatsheet' }
        ]
      },
      {
        text: 'Guides',
        collapsed: true,
        items: [
          { text: 'AI Usage Guidelines', link: '/resources/ai-guidelines' },
          { text: 'Career Guidance', link: '/resources/career' },
          { text: 'Recommended Tools', link: '/resources/tools' },
          { text: 'Reading Figma Designs', link: '/resources/figma' }
        ]
      },
      {
        text: 'Evaluation',
        collapsed: true,
        items: [
          { text: 'Grading System', link: '/evaluation/system' },
          { text: 'Mini Quizzes', link: '/evaluation/quizzes' },
          { text: 'Grading Rubric', link: '/evaluation/grading-rubric' }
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
  }
})
