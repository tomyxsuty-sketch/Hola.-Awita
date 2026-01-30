// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: false },

  app: {
    head: {
      title: 'Awita Cafayate - Donde la Tierra Susurra y el Agua Fluye',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Un santuario íntimo conectado con el alma del paisaje en Cafayate, Salta, Argentina.' },
        { property: 'og:title', content: 'Awita Cafayate' },
        { property: 'og:description', content: 'Respira el silencio de Cafayate. Un santuario íntimo conectado con el alma del paisaje.' },
        { property: 'og:image', content: '/og-image.jpg' },
        { name: 'theme-color', content: '#6b8a72' },
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'stylesheet', href: '/main.css' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500;1,600;1,700&family=Inter:wght@300;400;500;600&family=Caveat:wght@400;500;600;700&display=swap'
        }
      ]
    }
  },
})
