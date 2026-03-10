<template>
  <div class="home">
    <!-- ====== Hero 全屏开场 ====== -->
    <section class="hero">
      <div class="hero-overlay"></div>
      <div class="hero-particles">
        <span v-for="n in 20" :key="n" class="particle" :style="particleStyle(n)"></span>
      </div>
      <div class="hero-content" data-aos="fade-up" data-aos-delay="200">
        <h1 class="hero-title">一座城，一脉文心</h1>
        <p class="hero-sub">走进眉山，遇见东坡</p>
        <div class="hero-divider"></div>
        <p class="hero-desc">
          眉山，位于四川盆地西南部，距成都仅80公里<br>
          一座历史文化深厚、自然风景优美的千年古城
        </p>
        <div class="hero-actions">
          <router-link to="/sansu" class="btn-primary">探索三苏文化</router-link>
          <a href="#modules" class="btn-ghost">开始浏览</a>
        </div>
      </div>
      <div class="hero-scroll" @click="scrollToModules">
        <span class="scroll-icon"></span>
      </div>
    </section>

    <!-- ====== 三大关键词 ====== -->
    <section class="keywords section">
      <div class="container">
        <div class="keywords-grid">
          <div class="keyword-card" data-aos="fade-up" data-aos-delay="0">
            <span class="keyword-icon">📜</span>
            <h3>文化</h3>
            <p>三苏文化</p>
            <span class="keyword-line"></span>
          </div>
          <div class="keyword-card" data-aos="fade-up" data-aos-delay="100">
            <span class="keyword-icon">🌄</span>
            <h3>自然</h3>
            <p>瓦屋山生态</p>
            <span class="keyword-line"></span>
          </div>
          <div class="keyword-card" data-aos="fade-up" data-aos-delay="200">
            <span class="keyword-icon">🍜</span>
            <h3>美食</h3>
            <p>东坡饮食文化</p>
            <span class="keyword-line"></span>
          </div>
        </div>
      </div>
    </section>

    <!-- ====== 卷轴式模块导航 ====== -->
    <section id="modules" class="modules section">
      <div class="container">
        <h2 class="section-title" data-aos="fade-up">探索眉山</h2>
        <p class="section-subtitle" data-aos="fade-up">五大板块，纵览千年文脉与山水风华</p>
        <div class="divider" data-aos="fade-up"></div>

        <div class="scroll-modules">
          <router-link 
            v-for="(mod, i) in modules" 
            :key="mod.path"
            :to="mod.path" 
            class="module-card"
            :data-aos="i % 2 === 0 ? 'fade-right' : 'fade-left'"
            :data-aos-delay="i * 100"
          >
            <div class="module-img" :style="{ background: mod.bg }">
              <span class="module-number">{{ String(i + 1).padStart(2, '0') }}</span>
            </div>
            <div class="module-info">
              <span class="module-tag">{{ mod.tag }}</span>
              <h3>{{ mod.title }}</h3>
              <p>{{ mod.desc }}</p>
              <span class="module-arrow">→</span>
            </div>
          </router-link>
        </div>
      </div>
    </section>

    <!-- ====== 名句展示 ====== -->
    <section class="poem-section">
      <div class="poem-bg"></div>
      <div class="container" data-aos="fade-up">
        <div class="poem-content">
          <span class="poem-icon">🌙</span>
          <blockquote class="poem-text">
            但愿人长久，千里共婵娟。
          </blockquote>
          <p class="poem-author">—— 苏轼《水调歌头》</p>
        </div>
      </div>
    </section>

    <!-- ====== 数据亮点 ====== -->
    <section class="stats section">
      <div class="container">
        <div class="stats-grid">
          <div class="stat-item" data-aos="zoom-in" data-aos-delay="0">
            <span class="stat-number">2000+</span>
            <span class="stat-label">年历史文脉</span>
          </div>
          <div class="stat-item" data-aos="zoom-in" data-aos-delay="100">
            <span class="stat-number">3</span>
            <span class="stat-label">位唐宋八大家</span>
          </div>
          <div class="stat-item" data-aos="zoom-in" data-aos-delay="200">
            <span class="stat-number">105</span>
            <span class="stat-label">km² 瓦屋山景区</span>
          </div>
          <div class="stat-item" data-aos="zoom-in" data-aos-delay="300">
            <span class="stat-number">80</span>
            <span class="stat-label">公里至成都</span>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const modules = ref([
  {
    title: '三苏祠',
    tag: '文化',
    path: '/sansu',
    desc: '一门父子三词客，千古文章四大家。走进三苏故里，感受千年文脉。',
    bg: 'linear-gradient(135deg, #2E4057 0%, #4a6741 100%)'
  },
  {
    title: '青神竹编',
    tag: '非遗',
    path: '/heritage',
    desc: '细如发丝的竹编艺术，两千年传承的国家级非物质文化遗产。',
    bg: 'linear-gradient(135deg, #8C6239 0%, #6b8a5e 100%)'
  },
  {
    title: '瓦屋山',
    tag: '自然',
    path: '/landscape',
    desc: '中国最大桌山，世界第二。云海、冰瀑、杜鹃花，四季皆有胜景。',
    bg: 'linear-gradient(135deg, #1a4a3a 0%, #2E4057 100%)'
  },
  {
    title: '柳江古镇',
    tag: '古镇',
    path: '/landscape',
    desc: '南宋古镇，茶马古道驿站。柳树成荫，河水弯弯，时光缓缓。',
    bg: 'linear-gradient(135deg, #4a5568 0%, #2d3748 100%)'
  },
  {
    title: '东坡美食',
    tag: '美食',
    path: '/food',
    desc: '东坡肘子、泡菜、冻粑……千年味道，从苏东坡的厨房到你的舌尖。',
    bg: 'linear-gradient(135deg, #C0392B 0%, #8C6239 100%)'
  }
])

const particleStyle = (n) => ({
  left: `${Math.random() * 100}%`,
  top: `${Math.random() * 100}%`,
  animationDelay: `${Math.random() * 5}s`,
  animationDuration: `${3 + Math.random() * 4}s`,
  width: `${2 + Math.random() * 3}px`,
  height: `${2 + Math.random() * 3}px`
})

const scrollToModules = () => {
  document.getElementById('modules')?.scrollIntoView({ behavior: 'smooth' })
}
</script>

<style scoped>
/* ====== Hero ====== */
.hero {
  position: relative;
  height: 100vh;
  min-height: 600px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  background: 
    linear-gradient(135deg, 
      rgba(26, 74, 58, 0.92) 0%, 
      rgba(46, 64, 87, 0.88) 50%, 
      rgba(26, 35, 50, 0.95) 100%
    ),
    url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 900"><rect fill="%232E4057" width="1440" height="900"/></svg>');
  background-size: cover;
}

.hero-overlay {
  position: absolute;
  inset: 0;
  background: 
    radial-gradient(ellipse at 30% 50%, rgba(140, 98, 57, 0.15) 0%, transparent 60%),
    radial-gradient(ellipse at 70% 30%, rgba(46, 64, 87, 0.2) 0%, transparent 50%);
}

.hero-particles {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.particle {
  position: absolute;
  background: rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  animation: float linear infinite;
}

@keyframes float {
  0%, 100% { transform: translateY(0) scale(1); opacity: 0; }
  10% { opacity: 1; }
  90% { opacity: 1; }
  50% { transform: translateY(-80px) scale(1.2); }
}

.hero-content {
  position: relative;
  z-index: 2;
  text-align: center;
  color: #fff;
  padding: 0 24px;
}

.hero-title {
  font-family: var(--font-serif);
  font-size: 3.5rem;
  font-weight: 700;
  letter-spacing: 12px;
  margin-bottom: 20px;
  text-shadow: 0 2px 20px rgba(0,0,0,0.3);
}

.hero-sub {
  font-family: var(--font-serif);
  font-size: 1.4rem;
  color: rgba(255,255,255,0.8);
  letter-spacing: 6px;
  margin-bottom: 30px;
}

.hero-divider {
  width: 60px;
  height: 2px;
  background: var(--color-accent);
  margin: 0 auto 30px;
}

.hero-desc {
  font-size: 1rem;
  color: rgba(255,255,255,0.65);
  line-height: 2;
  margin-bottom: 40px;
}

.hero-actions {
  display: flex;
  gap: 20px;
  justify-content: center;
  flex-wrap: wrap;
}

.btn-ghost {
  display: inline-block;
  padding: 14px 40px;
  color: rgba(255,255,255,0.8);
  border: 1px solid rgba(255,255,255,0.3);
  border-radius: 4px;
  text-decoration: none;
  font-size: 1rem;
  letter-spacing: 2px;
  transition: all 0.3s;
}

.btn-ghost:hover {
  background: rgba(255,255,255,0.1);
  color: #fff;
  border-color: rgba(255,255,255,0.5);
}

.hero-scroll {
  position: absolute;
  bottom: 40px;
  left: 50%;
  transform: translateX(-50%);
  cursor: pointer;
  z-index: 2;
}

.scroll-icon {
  display: block;
  width: 24px;
  height: 38px;
  border: 2px solid rgba(255,255,255,0.4);
  border-radius: 12px;
  position: relative;
}

.scroll-icon::after {
  content: '';
  position: absolute;
  top: 6px;
  left: 50%;
  transform: translateX(-50%);
  width: 3px;
  height: 8px;
  background: rgba(255,255,255,0.6);
  border-radius: 2px;
  animation: scrollDown 1.5s infinite;
}

@keyframes scrollDown {
  0% { transform: translateX(-50%) translateY(0); opacity: 1; }
  100% { transform: translateX(-50%) translateY(12px); opacity: 0; }
}

/* ====== Keywords ====== */
.keywords {
  padding: 80px 0;
  background: #fff;
}

.keywords-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 40px;
  text-align: center;
}

.keyword-card {
  padding: 40px 20px;
}

.keyword-icon {
  font-size: 2.5rem;
  display: block;
  margin-bottom: 16px;
}

.keyword-card h3 {
  font-family: var(--font-serif);
  font-size: 1.5rem;
  color: var(--color-primary);
  margin-bottom: 8px;
  letter-spacing: 4px;
}

.keyword-card p {
  color: var(--color-text-light);
  font-size: 0.95rem;
}

.keyword-line {
  display: block;
  width: 30px;
  height: 2px;
  background: var(--color-accent);
  margin: 20px auto 0;
}

/* ====== Modules 卷轴导航 ====== */
.modules {
  background: var(--color-bg);
}

.scroll-modules {
  display: flex;
  flex-direction: column;
  gap: 30px;
}

.module-card {
  display: grid;
  grid-template-columns: 280px 1fr;
  background: #fff;
  border-radius: 8px;
  overflow: hidden;
  text-decoration: none;
  color: inherit;
  box-shadow: 0 2px 20px rgba(0,0,0,0.04);
  transition: all 0.4s ease;
}

.module-card:hover {
  transform: translateX(8px);
  box-shadow: 0 8px 40px rgba(0,0,0,0.08);
}

.module-img {
  position: relative;
  min-height: 180px;
  display: flex;
  align-items: flex-end;
  padding: 20px;
}

.module-number {
  font-family: var(--font-serif);
  font-size: 3rem;
  color: rgba(255,255,255,0.3);
  font-weight: 700;
}

.module-info {
  padding: 30px 40px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.module-tag {
  display: inline-block;
  padding: 3px 12px;
  background: rgba(46, 64, 87, 0.08);
  color: var(--color-primary);
  font-size: 0.8rem;
  border-radius: 3px;
  margin-bottom: 12px;
  width: fit-content;
  letter-spacing: 2px;
}

.module-info h3 {
  font-family: var(--font-serif);
  font-size: 1.5rem;
  color: var(--color-primary);
  margin-bottom: 10px;
}

.module-info p {
  color: var(--color-text-light);
  font-size: 0.95rem;
  line-height: 1.8;
}

.module-arrow {
  color: var(--color-accent);
  font-size: 1.5rem;
  margin-top: 12px;
  transition: transform 0.3s;
}

.module-card:hover .module-arrow {
  transform: translateX(8px);
}

/* ====== Poem ====== */
.poem-section {
  position: relative;
  padding: 120px 0;
  overflow: hidden;
}

.poem-bg {
  position: absolute;
  inset: 0;
  background: var(--gradient-landscape);
  opacity: 0.97;
}

.poem-content {
  position: relative;
  z-index: 1;
  text-align: center;
  color: #fff;
}

.poem-icon {
  font-size: 3rem;
  display: block;
  margin-bottom: 30px;
}

.poem-text {
  font-family: var(--font-serif);
  font-size: 2.2rem;
  font-weight: 500;
  letter-spacing: 6px;
  line-height: 1.6;
  margin-bottom: 20px;
  border: none;
  padding: 0;
}

.poem-author {
  font-size: 1rem;
  color: rgba(255,255,255,0.6);
  letter-spacing: 3px;
}

/* ====== Stats ====== */
.stats {
  background: #fff;
  padding: 80px 0;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 30px;
  text-align: center;
}

.stat-item {
  padding: 30px;
}

.stat-number {
  display: block;
  font-family: var(--font-serif);
  font-size: 3rem;
  color: var(--color-primary);
  font-weight: 700;
  margin-bottom: 8px;
}

.stat-label {
  font-size: 0.9rem;
  color: var(--color-text-light);
  letter-spacing: 2px;
}

/* ====== Responsive ====== */
@media (max-width: 768px) {
  .hero-title {
    font-size: 2.2rem;
    letter-spacing: 6px;
  }
  .hero-sub {
    font-size: 1.1rem;
    letter-spacing: 3px;
  }
  .keywords-grid {
    grid-template-columns: 1fr;
    gap: 20px;
  }
  .module-card {
    grid-template-columns: 1fr;
  }
  .module-img {
    min-height: 120px;
  }
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .poem-text {
    font-size: 1.5rem;
    letter-spacing: 3px;
  }
}
</style>
