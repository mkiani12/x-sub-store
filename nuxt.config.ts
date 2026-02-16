// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-04-03',
  devtools: { enabled: true },
  modules: ['@nuxt/ui'],
  runtimeConfig: {
    appSecret: '', // overwritten by process.env.APP_SECRET
    mongoUri: '', // overwritten by process.env.MONGO_URI or MONGO_URL
    adminSessionSecret: '',
    fetchTimeoutMs: 10000,
    fetchMaxBytes: 5 * 1024 * 1024, // 5MB
    cacheTtlSeconds: 300, // 5 minutes
  },
  nitro: {
    // Ensuring we can use node/bun runtime features
    experimental: {
      tasks: true
    }
  }
})
