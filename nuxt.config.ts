// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxtjs/tailwindcss'
  ],
  css: ["~/assets/css/tailwind.css"],
  compatibilityDate: '2025-11-26',
  app: {
    head: {
      title: "Itologist – Automate your business",
      meta: [
        {
          name: "description",
          content:
            "Itologist automates repetitive tasks, connects your systems, and hosts everything reliably for wineries and small businesses."
        }
      ]
    }
  },
  typescript: {
    strict: true,
    typeCheck: false
  }
});
