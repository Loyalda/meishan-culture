<template>
  <nav class="navbar" :class="{ scrolled: isScrolled }">
    <div class="nav-container">
      <router-link to="/" class="nav-logo">
        <span class="logo-icon">🏛</span>
        <span class="logo-text">眉山文化</span>
      </router-link>
      
      <button class="nav-toggle" @click="menuOpen = !menuOpen" :class="{ active: menuOpen }">
        <span></span><span></span><span></span>
      </button>

      <ul class="nav-links" :class="{ open: menuOpen }">
        <li><router-link to="/" @click="menuOpen = false">首页</router-link></li>
        <li><router-link to="/sansu" @click="menuOpen = false">三苏文化</router-link></li>
        <li><router-link to="/heritage" @click="menuOpen = false">文化非遗</router-link></li>
        <li><router-link to="/landscape" @click="menuOpen = false">山水风光</router-link></li>
        <li><router-link to="/food" @click="menuOpen = false">美食特产</router-link></li>
      </ul>
    </div>
  </nav>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const isScrolled = ref(false)
const menuOpen = ref(false)

const handleScroll = () => {
  isScrolled.value = window.scrollY > 60
}

onMounted(() => window.addEventListener('scroll', handleScroll))
onUnmounted(() => window.removeEventListener('scroll', handleScroll))
</script>

<style scoped>
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  padding: 20px 0;
  transition: all 0.3s ease;
  background: transparent;
}

.navbar.scrolled {
  background: rgba(244, 241, 234, 0.95);
  backdrop-filter: blur(10px);
  padding: 12px 0;
  box-shadow: 0 2px 20px rgba(0,0,0,0.06);
}

.nav-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.nav-logo {
  display: flex;
  align-items: center;
  gap: 8px;
  text-decoration: none;
  color: var(--color-primary);
}

.logo-icon {
  font-size: 1.5rem;
}

.logo-text {
  font-family: var(--font-serif);
  font-size: 1.3rem;
  font-weight: 600;
  letter-spacing: 3px;
}

.navbar:not(.scrolled) .nav-logo {
  color: #fff;
}

.nav-links {
  display: flex;
  list-style: none;
  gap: 8px;
}

.nav-links a {
  text-decoration: none;
  color: var(--color-primary);
  padding: 8px 20px;
  border-radius: 4px;
  font-size: 0.95rem;
  letter-spacing: 1px;
  transition: all 0.3s;
}

.navbar:not(.scrolled) .nav-links a {
  color: rgba(255,255,255,0.9);
}

.nav-links a:hover,
.nav-links a.router-link-active {
  background: rgba(46, 64, 87, 0.1);
  color: var(--color-primary);
}

.navbar:not(.scrolled) .nav-links a:hover,
.navbar:not(.scrolled) .nav-links a.router-link-active {
  background: rgba(255,255,255,0.15);
  color: #fff;
}

.nav-toggle {
  display: none;
  flex-direction: column;
  gap: 5px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
}

.nav-toggle span {
  display: block;
  width: 24px;
  height: 2px;
  background: var(--color-primary);
  transition: all 0.3s;
}

.navbar:not(.scrolled) .nav-toggle span {
  background: #fff;
}

@media (max-width: 768px) {
  .nav-toggle {
    display: flex;
  }
  .nav-links {
    position: fixed;
    top: 0;
    right: -100%;
    width: 260px;
    height: 100vh;
    background: var(--color-bg);
    flex-direction: column;
    padding: 80px 24px 24px;
    gap: 4px;
    transition: right 0.3s ease;
    box-shadow: -4px 0 20px rgba(0,0,0,0.1);
  }
  .nav-links.open {
    right: 0;
  }
  .nav-links a {
    color: var(--color-primary) !important;
    padding: 14px 20px;
    font-size: 1.05rem;
  }
}
</style>
