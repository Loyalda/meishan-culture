<template>
  <div class="food-page">
    <!-- Hero -->
    <section class="page-hero" style="background: linear-gradient(135deg, #C0392B, #8C6239)">
      <div class="page-hero-content" data-aos="fade-up">
        <span class="page-hero-tag">美食</span>
        <h1>美食特产</h1>
        <p>从苏东坡的厨房，到你的舌尖</p>
      </div>
    </section>

    <!-- 美食卡片 -->
    <section class="section">
      <div class="container">
        <h2 class="section-title" data-aos="fade-up">🍜 招牌美食</h2>
        <p class="section-subtitle" data-aos="fade-up">眉山味道，千年传承</p>
        <div class="divider" data-aos="fade-up"></div>

        <div class="food-showcase">
          <div 
            v-for="(food, i) in foods" 
            :key="food.name" 
            class="food-card"
            data-aos="fade-up"
            :data-aos-delay="i * 100"
            @click="activeFood = activeFood === i ? -1 : i"
          >
            <div class="food-cover" :style="{ background: food.bg }">
              <span class="food-emoji">{{ food.icon }}</span>
              <div class="food-overlay">
                <span>点击了解更多</span>
              </div>
            </div>
            <div class="food-detail">
              <h3>{{ food.name }}</h3>
              <p class="food-brief">{{ food.brief }}</p>
              <transition name="expand">
                <div v-if="activeFood === i" class="food-full">
                  <p>{{ food.story }}</p>
                  <div v-if="food.quote" class="quote-block">{{ food.quote }}</div>
                </div>
              </transition>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 眉山泡菜专栏 -->
    <section class="section pickle-spotlight">
      <div class="container">
        <h2 class="section-title" data-aos="fade-up">🥬 眉山泡菜</h2>
        <p class="section-subtitle" data-aos="fade-up">世界泡菜看韩国，中国泡菜看四川，四川泡菜看眉山</p>
        <div class="divider" data-aos="fade-up"></div>

        <div class="pickle-grid" data-aos="fade-up">
          <div class="pickle-main">
            <p>眉山泡菜是四川泡菜的重要代表，特点可以用四个字概括：<strong>酸、脆、香、鲜</strong>。</p>
            <p>与北方腌菜不同，四川泡菜用"泡菜水"进行乳酸菌自然发酵，味道清爽。所以四川人常说：<strong>"泡菜是活的。"</strong></p>
            
            <h3>常见品种</h3>
            <div class="pickle-types">
              <span v-for="p in pickleTypes" :key="p" class="pickle-tag">{{ p }}</span>
            </div>

            <h3>怎么吃？</h3>
            <div class="eat-methods">
              <div v-for="m in eatMethods" :key="m.name" class="eat-item">
                <span>{{ m.icon }}</span>
                <div>
                  <h4>{{ m.name }}</h4>
                  <p>{{ m.desc }}</p>
                </div>
              </div>
            </div>
          </div>

          <div class="pickle-side">
            <div class="pickle-fact-card">
              <h4>🏺 泡菜坛子文化</h4>
              <p>很多老居民家里都有一个泡菜坛子。坛口有一圈水叫"坛沿水"，隔绝空气让泡菜发酵。有些家庭的泡菜水能传很多年。</p>
              <div class="quote-block">一家人的味道，都在一个坛子里。</div>
            </div>
            <div class="pickle-fact-card">
              <h4>🌍 走向世界</h4>
              <p>眉山泡菜出口到日本、韩国、欧洲、东南亚。每年举办中国泡菜食品国际博览会。</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 地图标注区（占位） -->
    <section class="section map-section">
      <div class="container">
        <h2 class="section-title" data-aos="fade-up">📍 美食地图</h2>
        <p class="section-subtitle" data-aos="fade-up">眉山美食探索指南</p>
        <div class="divider" data-aos="fade-up"></div>

        <div class="map-placeholder" data-aos="fade-up">
          <div class="map-frame">
            <div class="map-bg">
              <div class="map-pin" v-for="(pin, i) in mapPins" :key="pin.name"
                :style="{ left: pin.x + '%', top: pin.y + '%' }"
              >
                <span class="pin-icon">📍</span>
                <span class="pin-label">{{ pin.name }}</span>
              </div>
            </div>
            <p class="map-note">🗺 完整地图功能将接入高德地图 API</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const activeFood = ref(-1)

const foods = ref([
  {
    name: '东坡肘子',
    icon: '🍖',
    brief: '眉山最经典的名菜，因苏东坡而得名',
    story: '东坡肘子是眉山最具代表性的菜品。猪肘经过长时间炖煮，肉质软烂入味，肥而不腻。相传与苏东坡有密切关系，是眉山饮食文化的象征。',
    bg: 'linear-gradient(135deg, #C0392B, #a93226)',
    quote: ''
  },
  {
    name: '东坡肉',
    icon: '🥩',
    brief: '苏东坡贬居黄州时创造的传奇美食',
    story: '苏东坡被贬黄州期间，发明了这道用慢火炖煮五花肉的菜品。红烧入味、色泽红亮。他还专门写了《猪肉颂》来记录做法。',
    bg: 'linear-gradient(135deg, #8C6239, #6b4f2e)',
    quote: '慢着火，少着水，柴头罨烟焰不起。待它自熟莫催它，火候足时它自美。'
  },
  {
    name: '丹棱冻粑',
    icon: '🍡',
    brief: '丹棱特色传统糕点，糯香软糯',
    story: '丹棱冻粑是眉山丹棱县的传统糕点，用糯米制作，口感软糯香甜。经过特殊发酵工艺，有独特的酸甜风味，是当地人逢年过节必备的美食。',
    bg: 'linear-gradient(135deg, #d4a05a, #b8860b)',
    quote: ''
  },
  {
    name: '眉山泡菜',
    icon: '🥬',
    brief: '酸脆香鲜，中国泡菜之乡',
    story: '眉山泡菜用陶坛装水、加盐和香料、放入新鲜蔬菜，通过自然乳酸发酵而成。清爽微酸、带香气，是眉山人每天必吃的佐餐食品。',
    bg: 'linear-gradient(135deg, #4a6741, #2E4057)',
    quote: ''
  }
])

const pickleTypes = ref(['🥕 泡萝卜', '🥬 泡青菜', '🌶 泡辣椒', '🥒 泡豇豆', '🧄 泡蒜'])

const eatMethods = ref([
  { name: '泡菜配稀饭', icon: '🍚', desc: '很多家庭的日常早餐' },
  { name: '泡菜做配菜', icon: '🍜', desc: '吃面、吃火锅都会配' },
  { name: '泡菜炒菜', icon: '🥘', desc: '泡椒炒肉、泡菜鱼等经典菜式' }
])

const mapPins = ref([
  { name: '三苏祠', x: 50, y: 30 },
  { name: '东坡肘子老店', x: 35, y: 45 },
  { name: '中国泡菜城', x: 65, y: 55 },
  { name: '柳江古镇', x: 25, y: 70 },
  { name: '瓦屋山', x: 20, y: 40 }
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

/* Food Showcase */
.food-showcase {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 30px;
}

.food-card {
  background: #fff;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 20px rgba(0,0,0,0.05);
  cursor: pointer;
  transition: all 0.3s;
}

.food-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 30px rgba(0,0,0,0.1);
}

.food-cover {
  height: 200px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}

.food-emoji {
  font-size: 4rem;
  transition: transform 0.3s;
}

.food-card:hover .food-emoji {
  transform: scale(1.15);
}

.food-overlay {
  position: absolute;
  inset: 0;
  background: rgba(0,0,0,0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s;
  color: rgba(255,255,255,0.8);
  font-size: 0.9rem;
  letter-spacing: 2px;
}

.food-card:hover .food-overlay {
  opacity: 1;
}

.food-detail {
  padding: 24px;
}

.food-detail h3 {
  font-family: var(--font-serif);
  font-size: 1.3rem;
  color: var(--color-primary);
  margin-bottom: 8px;
}

.food-brief {
  color: var(--color-text-light);
  font-size: 0.9rem;
}

.food-full {
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px solid rgba(0,0,0,0.06);
}

.food-full p {
  font-size: 0.9rem;
  color: var(--color-text-light);
  line-height: 1.8;
}

.expand-enter-active, .expand-leave-active {
  transition: all 0.3s ease;
  overflow: hidden;
}

.expand-enter-from, .expand-leave-to {
  opacity: 0;
  max-height: 0;
}

.expand-enter-to, .expand-leave-from {
  opacity: 1;
  max-height: 300px;
}

/* Pickle Spotlight */
.pickle-spotlight {
  background: #fff;
}

.pickle-grid {
  display: grid;
  grid-template-columns: 1.5fr 1fr;
  gap: 40px;
  align-items: start;
}

.pickle-main p {
  color: var(--color-text-light);
  font-size: 0.95rem;
  line-height: 1.8;
  margin-bottom: 16px;
}

.pickle-main h3 {
  font-family: var(--font-serif);
  color: var(--color-primary);
  font-size: 1.2rem;
  margin: 30px 0 16px;
}

.pickle-types {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.pickle-tag {
  padding: 8px 16px;
  background: var(--color-bg);
  border-radius: 20px;
  font-size: 0.9rem;
  color: var(--color-text);
}

.eat-methods {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.eat-item {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 16px;
  background: var(--color-bg);
  border-radius: 8px;
}

.eat-item span {
  font-size: 1.8rem;
  flex-shrink: 0;
}

.eat-item h4 {
  font-family: var(--font-serif);
  color: var(--color-primary);
  font-size: 1rem;
  margin-bottom: 2px;
}

.eat-item p {
  font-size: 0.85rem;
  color: var(--color-text-light);
  margin: 0;
}

.pickle-side {
  display: flex;
  flex-direction: column;
  gap: 20px;
  position: sticky;
  top: 100px;
}

.pickle-fact-card {
  padding: 24px;
  background: var(--color-bg);
  border-radius: 8px;
}

.pickle-fact-card h4 {
  font-family: var(--font-serif);
  color: var(--color-primary);
  margin-bottom: 12px;
}

.pickle-fact-card p {
  font-size: 0.9rem;
  color: var(--color-text-light);
  line-height: 1.8;
}

/* Map */
.map-section {
  background: var(--color-bg);
}

.map-frame {
  background: #fff;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 20px rgba(0,0,0,0.05);
}

.map-bg {
  position: relative;
  height: 400px;
  background: linear-gradient(135deg, #e8e3d9, #d4cfbf);
}

.map-pin {
  position: absolute;
  display: flex;
  align-items: center;
  gap: 4px;
  transform: translate(-50%, -100%);
  cursor: pointer;
  transition: transform 0.3s;
}

.map-pin:hover {
  transform: translate(-50%, -100%) scale(1.15);
}

.pin-icon {
  font-size: 1.5rem;
}

.pin-label {
  background: #fff;
  padding: 4px 10px;
  border-radius: 4px;
  font-size: 0.8rem;
  color: var(--color-primary);
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  white-space: nowrap;
}

.map-note {
  text-align: center;
  padding: 16px;
  color: var(--color-text-muted);
  font-size: 0.85rem;
}

@media (max-width: 768px) {
  .food-showcase { grid-template-columns: 1fr; }
  .pickle-grid { grid-template-columns: 1fr; }
  .page-hero-content h1 { font-size: 2rem; }
}
</style>
