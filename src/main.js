import { createApp } from 'vue'
import { createPinia } from 'pinia'
import router from './router'
import App from './App.vue'
import AOS from 'aos'
import 'aos/dist/aos.css'
import './assets/css/global.css'

const app = createApp(App)
app.use(createPinia())
app.use(router)
app.mount('#app')

// 初始化滚动动画
AOS.init({
  duration: 800,
  easing: 'ease-out-cubic',
  once: true,
  offset: 80
})
