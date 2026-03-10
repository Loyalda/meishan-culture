<template>
  <div class="heritage-page">
    <!-- Hero -->
    <section class="page-hero" style="background: linear-gradient(135deg, #8C6239, #4a6741)">
      <div class="page-hero-content" data-aos="fade-up">
        <span class="page-hero-tag">非遗</span>
        <h1>文化非遗</h1>
        <p>指尖上的千年传承</p>
      </div>
    </section>

    <!-- ====== 青神竹编 ====== -->
    <section class="section">
      <div class="container">
        <h2 class="section-title" data-aos="fade-up">🎋 青神竹编</h2>
        <p class="section-subtitle" data-aos="fade-up">中国竹编艺术之乡 · 国家级非物质文化遗产</p>
        <div class="divider" data-aos="fade-up"></div>

        <div class="bamboo-intro" data-aos="fade-up">
          <p>青神竹编的历史可以追溯到 <strong>2000多年前的汉代</strong>。从生活用品到艺术品，最出名的一点就是 <strong>"细如发丝"</strong> —— 竹丝仅 0.5 毫米，编织出的作品像布一样柔软。</p>
        </div>

        <!-- 制作流程 -->
        <h3 class="sub-title" data-aos="fade-up">制作流程</h3>
        <div class="process-timeline">
          <div 
            v-for="(step, i) in bambooSteps" 
            :key="step.title" 
            class="process-step"
            data-aos="fade-up"
            :data-aos-delay="i * 80"
          >
            <div class="step-num">{{ i + 1 }}</div>
            <div class="step-content">
              <h4>{{ step.title }}</h4>
              <p>{{ step.desc }}</p>
            </div>
          </div>
        </div>

        <!-- 竹编亮点 -->
        <div class="bamboo-features">
          <div class="feature-card" data-aos="fade-up" data-aos-delay="0">
            <span>🌱</span>
            <h4>竹子资源丰富</h4>
            <p>青神有大片竹林，气候温润适宜</p>
          </div>
          <div class="feature-card" data-aos="fade-up" data-aos-delay="100">
            <span>🧑‍🎨</span>
            <h4>工艺代代相传</h4>
            <p>很多家庭世代从事竹编工艺</p>
          </div>
          <div class="feature-card" data-aos="fade-up" data-aos-delay="200">
            <span>🎨</span>
            <h4>技艺不断创新</h4>
            <p>从生活用品发展成博物馆收藏级艺术品</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ====== 东坡泡菜 ====== -->
    <section class="section pickle-section">
      <div class="container">
        <h2 class="section-title" data-aos="fade-up">🥬 东坡泡菜</h2>
        <p class="section-subtitle" data-aos="fade-up">酸、脆、香、鲜 —— 世界泡菜看韩国，中国泡菜看眉山</p>
        <div class="divider" data-aos="fade-up"></div>

        <!-- 互动制作流程 -->
        <div class="pickle-interactive" data-aos="fade-up">
          <h3 class="sub-title">🏺 互动体验：制作你的泡菜</h3>
          
          <div class="pickle-steps">
            <div class="pickle-step" :class="{ active: pickleStep >= 1 }" @click="pickleStep = 1">
              <div class="pickle-step-icon">🥕</div>
              <h4>选择食材</h4>
              <div v-if="pickleStep >= 1" class="pickle-options">
                <button 
                  v-for="v in vegetables" :key="v"
                  :class="{ selected: selectedVeg === v }"
                  @click.stop="selectedVeg = v"
                >{{ v }}</button>
              </div>
            </div>

            <div class="pickle-step" :class="{ active: pickleStep >= 2 }" @click="pickleStep = 2">
              <div class="pickle-step-icon">🧂</div>
              <h4>加盐比例</h4>
              <div v-if="pickleStep >= 2" class="pickle-options">
                <button 
                  v-for="s in salts" :key="s"
                  :class="{ selected: selectedSalt === s }"
                  @click.stop="selectedSalt = s"
                >{{ s }}</button>
              </div>
            </div>

            <div class="pickle-step" :class="{ active: pickleStep >= 3 }" @click="pickleStep = 3">
              <div class="pickle-step-icon">⏳</div>
              <h4>发酵天数</h4>
              <div v-if="pickleStep >= 3" class="pickle-options">
                <button 
                  v-for="d in days" :key="d"
                  :class="{ selected: selectedDays === d }"
                  @click.stop="selectedDays = d"
                >{{ d }}天</button>
              </div>
            </div>

            <div class="pickle-step result" :class="{ active: pickleResult }">
              <div class="pickle-step-icon">🍜</div>
              <h4>结果</h4>
              <div v-if="pickleResult" class="pickle-result-text">
                <p>你的 <strong>{{ selectedVeg }}</strong> 泡菜：</p>
                <p>盐度 {{ selectedSalt }}，发酵 {{ selectedDays }} 天</p>
                <p class="result-taste">{{ resultTaste }}</p>
              </div>
            </div>
          </div>

          <button v-if="canMake" class="btn-primary" @click="makePickle" style="margin-top:30px">
            开始制作 🏺
          </button>
        </div>

        <!-- 泡菜知识 -->
        <div class="pickle-knowledge" data-aos="fade-up">
          <div class="knowledge-card">
            <h4>🏺 泡菜的文化</h4>
            <p>在眉山，很多老居民家里都有一个泡菜坛子。坛沿水隔绝空气，让泡菜慢慢发酵。有些家庭的泡菜水能传很多年，味道越来越好。</p>
            <div class="quote-block">一家人的味道，都在一个坛子里。</div>
          </div>
          <div class="knowledge-card">
            <h4>🌍 眉山泡菜有多出名？</h4>
            <p>每年举办中国泡菜食品国际博览会，产品出口日本、韩国、欧洲、东南亚。中国最大的泡菜产业基地之一 —— 中国泡菜城就在眉山。</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ====== 东坡庙会 ====== -->
    <section class="section gallery-section">
      <div class="container">
        <h2 class="section-title" data-aos="fade-up">🎪 东坡庙会</h2>
        <p class="section-subtitle" data-aos="fade-up">瀑布流影像，感受眉山民俗风情</p>
        <div class="divider" data-aos="fade-up"></div>

        <div class="masonry-grid" data-aos="fade-up">
          <div v-for="(img, i) in galleryItems" :key="i" class="masonry-item" :class="img.size">
            <div class="masonry-placeholder" :style="{ background: img.bg }">
              <span class="masonry-label">{{ img.label }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const bambooSteps = ref([
  { title: '选竹', desc: '选用两三年的慈竹，质地柔韧' },
  { title: '破竹', desc: '把竹子劈开，分成竹片' },
  { title: '刮青', desc: '去掉竹子的表层' },
  { title: '拉丝', desc: '把竹子拉成仅0.5mm的细丝' },
  { title: '编织', desc: '按设计图一点点手工编织，可能需要数月' }
])

// 泡菜互动
const pickleStep = ref(0)
const selectedVeg = ref('')
const selectedSalt = ref('')
const selectedDays = ref(0)
const pickleResult = ref(false)

const vegetables = ['萝卜', '青菜', '辣椒', '豇豆', '蒜']
const salts = ['微咸', '适中', '偏咸']
const days = [3, 5, 7, 10]

const canMake = computed(() => selectedVeg.value && selectedSalt.value && selectedDays.value)

const resultTaste = computed(() => {
  if (!pickleResult.value) return ''
  const saltMap = { '微咸': '清爽微酸', '适中': '酸脆爽口', '偏咸': '浓郁醇厚' }
  const dayDesc = selectedDays.value <= 3 ? '脆嫩' : selectedDays.value <= 7 ? '入味' : '醇香'
  return `口感：${saltMap[selectedSalt.value]}，${dayDesc}，非常下饭！🍚`
})

const makePickle = () => {
  pickleResult.value = true
}

const galleryItems = ref([
  { label: '庙会盛况', bg: 'linear-gradient(135deg, #C0392B, #e74c3c)', size: 'tall' },
  { label: '民俗表演', bg: 'linear-gradient(135deg, #2E4057, #3d5a80)', size: '' },
  { label: '传统美食', bg: 'linear-gradient(135deg, #8C6239, #b8860b)', size: '' },
  { label: '竹编展示', bg: 'linear-gradient(135deg, #4a6741, #2E4057)', size: 'tall' },
  { label: '灯会夜景', bg: 'linear-gradient(135deg, #1a1a2e, #16213e)', size: '' },
  { label: '东坡文化', bg: 'linear-gradient(135deg, #2E4057, #8C6239)', size: '' }
])
</script>

<style scoped>
.page-hero {
  position: relative;
  height: 50vh;
  min-height: 360px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.page-hero-content {
  text-align: center;
  color: #fff;
  z-index: 2;
}

.page-hero-tag {
  display: inline-block;
  padding: 4px 16px;
  border: 1px solid rgba(255,255,255,0.3);
  border-radius: 3px;
  font-size: 0.8rem;
  letter-spacing: 3px;
  margin-bottom: 20px;
  color: rgba(255,255,255,0.7);
}

.page-hero-content h1 {
  font-family: var(--font-serif);
  font-size: 3rem;
  letter-spacing: 8px;
  margin-bottom: 16px;
}

.page-hero-content p {
  font-size: 1.1rem;
  color: rgba(255,255,255,0.7);
  letter-spacing: 3px;
}

.sub-title {
  font-family: var(--font-serif);
  font-size: 1.5rem;
  color: var(--color-primary);
  margin: 50px 0 30px;
  text-align: center;
}

.bamboo-intro {
  max-width: 800px;
  margin: 0 auto;
  text-align: center;
  font-size: 1.05rem;
  color: var(--color-text-light);
  line-height: 2;
}

/* Process */
.process-timeline {
  display: flex;
  justify-content: center;
  gap: 20px;
  flex-wrap: wrap;
  margin-bottom: 50px;
}

.process-step {
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 160px;
  text-align: center;
}

.step-num {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: var(--color-secondary);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-serif);
  font-size: 1.2rem;
  font-weight: 700;
  margin-bottom: 12px;
}

.step-content h4 {
  font-family: var(--font-serif);
  color: var(--color-primary);
  margin-bottom: 6px;
}

.step-content p {
  font-size: 0.85rem;
  color: var(--color-text-light);
}

/* Features */
.bamboo-features {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.feature-card {
  text-align: center;
  padding: 30px 20px;
  background: rgba(140, 98, 57, 0.04);
  border-radius: 8px;
}

.feature-card span {
  font-size: 2rem;
  display: block;
  margin-bottom: 12px;
}

.feature-card h4 {
  font-family: var(--font-serif);
  color: var(--color-primary);
  margin-bottom: 8px;
}

.feature-card p {
  font-size: 0.9rem;
  color: var(--color-text-light);
}

/* Pickle */
.pickle-section {
  background: #fff;
}

.pickle-interactive {
  max-width: 700px;
  margin: 0 auto;
  text-align: center;
}

.pickle-steps {
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-top: 20px;
}

.pickle-step {
  padding: 20px 24px;
  background: var(--color-bg);
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s;
  opacity: 0.5;
}

.pickle-step.active {
  opacity: 1;
  background: rgba(46, 64, 87, 0.06);
}

.pickle-step-icon {
  font-size: 1.5rem;
  margin-bottom: 8px;
}

.pickle-step h4 {
  font-family: var(--font-serif);
  color: var(--color-primary);
  margin-bottom: 10px;
}

.pickle-options {
  display: flex;
  gap: 10px;
  justify-content: center;
  flex-wrap: wrap;
  margin-top: 10px;
}

.pickle-options button {
  padding: 8px 20px;
  border: 1px solid rgba(46, 64, 87, 0.2);
  background: #fff;
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.9rem;
  transition: all 0.3s;
}

.pickle-options button.selected {
  background: var(--color-primary);
  color: #fff;
  border-color: var(--color-primary);
}

.pickle-options button:hover:not(.selected) {
  border-color: var(--color-primary);
}

.pickle-result-text {
  margin-top: 10px;
}

.result-taste {
  color: var(--color-accent);
  font-weight: 600;
  font-size: 1.1rem;
  margin-top: 10px;
}

/* Knowledge */
.pickle-knowledge {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 30px;
  margin-top: 60px;
}

.knowledge-card {
  padding: 30px;
  background: var(--color-bg);
  border-radius: 8px;
}

.knowledge-card h4 {
  font-family: var(--font-serif);
  color: var(--color-primary);
  margin-bottom: 12px;
  font-size: 1.1rem;
}

.knowledge-card p {
  font-size: 0.9rem;
  color: var(--color-text-light);
  line-height: 1.8;
}

/* Gallery */
.gallery-section {
  background: var(--color-bg);
}

.masonry-grid {
  columns: 3;
  column-gap: 20px;
}

.masonry-item {
  break-inside: avoid;
  margin-bottom: 20px;
}

.masonry-placeholder {
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 200px;
  color: rgba(255,255,255,0.7);
  font-family: var(--font-serif);
  font-size: 1.1rem;
  letter-spacing: 2px;
  transition: transform 0.3s;
  cursor: pointer;
}

.masonry-placeholder:hover {
  transform: scale(1.02);
}

.masonry-item.tall .masonry-placeholder {
  min-height: 320px;
}

@media (max-width: 768px) {
  .process-timeline { flex-direction: column; align-items: center; }
  .bamboo-features { grid-template-columns: 1fr; }
  .pickle-knowledge { grid-template-columns: 1fr; }
  .masonry-grid { columns: 1; }
  .page-hero-content h1 { font-size: 2rem; }
}
</style>
