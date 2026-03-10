<template>
  <div class="landscape-page">
    <!-- Hero -->
    <section class="page-hero" style="background: linear-gradient(135deg, #1a4a3a, #2E4057)">
      <div class="page-hero-content" data-aos="fade-up">
        <span class="page-hero-tag">自然</span>
        <h1>山水风光</h1>
        <p>云海之上，古镇之间</p>
      </div>
    </section>

    <!-- ====== 瓦屋山 ====== -->
    <section class="section">
      <div class="container">
        <h2 class="section-title" data-aos="fade-up">⛰ 瓦屋山</h2>
        <p class="section-subtitle" data-aos="fade-up">中国最大桌山 · 世界第二大桌山 · 森林覆盖率超90%</p>
        <div class="divider" data-aos="fade-up"></div>

        <div class="wawu-intro" data-aos="fade-up">
          <p>瓦屋山位于洪雅县，距眉山约100公里。整座山顶像一张巨大的桌子一样平整，景区面积约 <strong>105平方公里</strong>。古代文人苏轼曾写诗赞美这里的山水。</p>
        </div>

        <!-- 四季风光 -->
        <div class="seasons-grid">
          <div 
            v-for="(s, i) in seasons" 
            :key="s.name" 
            class="season-card"
            data-aos="fade-up"
            :data-aos-delay="i * 100"
          >
            <div class="season-visual" :style="{ background: s.bg }">
              <span class="season-emoji">{{ s.icon }}</span>
            </div>
            <div class="season-info">
              <h3>{{ s.name }}</h3>
              <p>{{ s.desc }}</p>
            </div>
          </div>
        </div>

        <!-- 上山方式 -->
        <h3 class="sub-title" data-aos="fade-up">🚠 上山路线</h3>
        <div class="route-flow" data-aos="fade-up">
          <div v-for="(r, i) in routes" :key="r" class="route-step">
            <span class="route-dot"></span>
            <span class="route-text">{{ r }}</span>
            <span v-if="i < routes.length - 1" class="route-arrow">→</span>
          </div>
        </div>

        <!-- 必看景点 -->
        <div class="spots-grid">
          <div 
            v-for="(spot, i) in wawuSpots" 
            :key="spot.name" 
            class="spot-card card"
            data-aos="fade-up"
            :data-aos-delay="i * 100"
          >
            <div class="spot-visual" :style="{ background: spot.bg }">
              <span>{{ spot.icon }}</span>
            </div>
            <div class="spot-body">
              <h4>{{ spot.name }}</h4>
              <p>{{ spot.desc }}</p>
            </div>
          </div>
        </div>

        <!-- 小贴士 -->
        <div class="tips-box" data-aos="fade-up">
          <h4>⚠️ 登山小建议</h4>
          <ul>
            <li>✔ 带一件外套 — 山顶温度会低很多</li>
            <li>✔ 穿防滑运动鞋 — 很多地方是森林步道</li>
            <li>✔ 提前看天气 — 遇到云海或雪景会非常惊艳</li>
          </ul>
        </div>
      </div>
    </section>

    <!-- ====== 柳江古镇 ====== -->
    <section class="section liujiang-section">
      <div class="container">
        <h2 class="section-title" data-aos="fade-up">🏯 柳江古镇</h2>
        <p class="section-subtitle" data-aos="fade-up">南宋古镇 · 茶马古道驿站</p>
        <div class="divider" data-aos="fade-up"></div>

        <div class="liujiang-intro" data-aos="fade-up">
          <p>柳江古镇最早追溯到<strong>南宋时期</strong>，是茶马古道上的小码头。因镇旁河水弯弯、两岸柳树成荫，慢慢就叫"柳江"。</p>
        </div>

        <!-- 美食推荐 -->
        <h3 class="sub-title" data-aos="fade-up">🍜 必吃美食</h3>
        <div class="food-grid">
          <div 
            v-for="(food, i) in liujiangFoods" 
            :key="food.name" 
            class="food-item"
            data-aos="fade-up"
            :data-aos-delay="i * 80"
          >
            <span class="food-icon">{{ food.icon }}</span>
            <div>
              <h4>{{ food.name }}</h4>
              <p>{{ food.desc }}</p>
            </div>
          </div>
        </div>

        <!-- 推荐路线 -->
        <div class="recommend-box" data-aos="fade-up">
          <h4>📍 推荐行程</h4>
          <p>很多游客选择 <strong>柳江古镇住一晚 + 第二天去瓦屋山</strong>，古镇漫步与山水探险完美结合。</p>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const seasons = ref([
  { name: '春', icon: '🌸', desc: '满山杜鹃花，非常壮观', bg: 'linear-gradient(135deg, #e8b4b8, #d4a5a5)' },
  { name: '夏', icon: '🌿', desc: '森林避暑，气温比城市低很多', bg: 'linear-gradient(135deg, #4a6741, #6b8a5e)' },
  { name: '秋', icon: '🍁', desc: '红叶和彩林，层林尽染', bg: 'linear-gradient(135deg, #d4a05a, #c0392b)' },
  { name: '冬', icon: '❄', desc: '冰瀑和雾凇，像童话世界', bg: 'linear-gradient(135deg, #a8c0d6, #7f9bb5)' }
])

const routes = ref(['景区大门', '观光车', '古佛坪索道站', '坐索道上山', '山顶徒步'])

const wawuSpots = ref([
  { name: '兰溪瀑布', icon: '🌊', desc: '壮观的高山瀑布群，水声如雷', bg: 'linear-gradient(135deg, #2E4057, #4a6741)' },
  { name: '鸳鸯池', icon: '🏞', desc: '高山湖泊，环境极其安静清幽', bg: 'linear-gradient(135deg, #1a4a3a, #2E4057)' },
  { name: '象尔观景台', icon: '☁️', desc: '可观云海和远山，天气好时景色震撼', bg: 'linear-gradient(135deg, #4a5568, #2d3748)' }
])

const liujiangFoods = ref([
  { name: '洪雅雅鱼', icon: '🐟', desc: '洪雅最有名的鱼，肉质鲜嫩' },
  { name: '藤椒钵钵鸡', icon: '🌶', desc: '麻香味很特别' },
  { name: '炒野菜（竹叶菜）', icon: '🥬', desc: '竹林里生长的菜，清新可口' },
  { name: '佛手茄子', icon: '🍆', desc: '先油炸再淋特制料，酥软入味' },
  { name: '藿香鱼', icon: '🐟', desc: '藿香味浓，鱼肉非常嫩' },
  { name: '米酒', icon: '🍶', desc: '猕猴桃、玫瑰、杨梅等自酿酒，度数低很好喝' }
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

.sub-title {
  font-family: var(--font-serif);
  font-size: 1.5rem;
  color: var(--color-primary);
  margin: 50px 0 30px;
  text-align: center;
}

.wawu-intro, .liujiang-intro {
  max-width: 800px;
  margin: 0 auto 50px;
  text-align: center;
  font-size: 1.05rem;
  color: var(--color-text-light);
  line-height: 2;
}

/* Seasons */
.seasons-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin-bottom: 30px;
}

.season-card {
  border-radius: 8px;
  overflow: hidden;
  background: #fff;
  box-shadow: 0 2px 15px rgba(0,0,0,0.05);
  transition: transform 0.3s;
}

.season-card:hover {
  transform: translateY(-4px);
}

.season-visual {
  height: 140px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.season-emoji {
  font-size: 3rem;
}

.season-info {
  padding: 20px;
  text-align: center;
}

.season-info h3 {
  font-family: var(--font-serif);
  font-size: 1.3rem;
  color: var(--color-primary);
  margin-bottom: 6px;
  letter-spacing: 4px;
}

.season-info p {
  font-size: 0.9rem;
  color: var(--color-text-light);
}

/* Route Flow */
.route-flow {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 50px;
  padding: 30px;
  background: #fff;
  border-radius: 8px;
}

.route-step {
  display: flex;
  align-items: center;
  gap: 8px;
}

.route-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--color-accent);
}

.route-text {
  font-size: 0.95rem;
  color: var(--color-primary);
  font-weight: 500;
}

.route-arrow {
  color: var(--color-text-muted);
  margin: 0 4px;
}

/* Spots */
.spots-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  margin-bottom: 40px;
}

.spot-visual {
  height: 120px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2.5rem;
}

.spot-body {
  padding: 20px;
}

.spot-body h4 {
  font-family: var(--font-serif);
  color: var(--color-primary);
  margin-bottom: 6px;
}

.spot-body p {
  font-size: 0.9rem;
  color: var(--color-text-light);
}

/* Tips */
.tips-box {
  padding: 30px;
  background: rgba(192, 57, 43, 0.04);
  border-radius: 8px;
  border-left: 3px solid var(--color-accent);
}

.tips-box h4 {
  font-family: var(--font-serif);
  color: var(--color-primary);
  margin-bottom: 16px;
}

.tips-box ul {
  list-style: none;
}

.tips-box li {
  padding: 6px 0;
  font-size: 0.95rem;
  color: var(--color-text-light);
}

/* Liujiang */
.liujiang-section {
  background: #fff;
}

.food-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  margin-bottom: 40px;
}

.food-item {
  display: flex;
  align-items: flex-start;
  gap: 16px;
  padding: 20px;
  background: var(--color-bg);
  border-radius: 8px;
  transition: transform 0.3s;
}

.food-item:hover {
  transform: translateX(4px);
}

.food-icon {
  font-size: 2rem;
  flex-shrink: 0;
}

.food-item h4 {
  font-family: var(--font-serif);
  color: var(--color-primary);
  margin-bottom: 4px;
}

.food-item p {
  font-size: 0.9rem;
  color: var(--color-text-light);
}

.recommend-box {
  padding: 30px;
  background: rgba(46, 64, 87, 0.05);
  border-radius: 8px;
  text-align: center;
}

.recommend-box h4 {
  font-family: var(--font-serif);
  color: var(--color-primary);
  margin-bottom: 12px;
  font-size: 1.2rem;
}

.recommend-box p {
  color: var(--color-text-light);
}

@media (max-width: 768px) {
  .seasons-grid { grid-template-columns: repeat(2, 1fr); }
  .spots-grid { grid-template-columns: 1fr; }
  .food-grid { grid-template-columns: 1fr; }
  .route-flow { flex-direction: column; }
  .page-hero-content h1 { font-size: 2rem; }
}
</style>
