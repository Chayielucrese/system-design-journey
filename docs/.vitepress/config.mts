import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "System Design Journey",
  description: "My system design journey, learning in public.",
  base: '/system-design-journey/',
  themeConfig: {
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Introduction', link: '/introduction' }
    ],

    sidebar: [
      {
        text: 'Start here',
        items: [
          { text: 'Introduction', link: '/introduction' }
        ]
      },
      {
        text: 'Chapters',
        items: [
          { text: 'Chapter 1: The framework', link: '/framework' }
        ]
      }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/Chayielucrese/system-design-journey' }
    ]
  }
})