<template>
  <div class="sansu-page">
    <!-- Hero -->
    <section class="page-hero">
      <div class="page-hero-overlay"></div>
      <div class="page-hero-content" data-aos="fade-up">
        <span class="page-hero-tag">文化</span>
        <h1>三苏祠</h1>
        <p>一门父子三词客，千古文章四大家</p>
      </div>
    </section>

    <!-- 介绍 -->
    <section class="section">
      <div class="container">
        <div class="intro-grid" data-aos="fade-up">
          <div class="intro-text">
            <h2>三苏故里</h2>
            <div class="divider" style="margin-left:0"></div>
            <p>三苏祠位于眉山城区，是北宋文学家一家三代生活过的地方。这里纪念的"三苏"是中国文学史上非常著名的三位人物：</p>
            <div class="sansu-family">
              <div class="family-member" v-for="m in family" :key="m.name">
                <span class="member-role">{{ m.role }}</span>
                <h3>{{ m.name }}</h3>
                <p>{{ m.desc }}</p>
              </div>
            </div>
            <div class="quote-block">
              如果说四川有一座城市是因为一个人而闻名，那就是眉山，因为苏东坡。
            </div>
          </div>
          <div class="intro-side">
            <div class="info-card">
              <h4>📍 基本信息</h4>
              <ul>
                <li><strong>位置：</strong>四川省眉山市</li>
                <li><strong>面积：</strong>100 余亩</li>
                <li><strong>级别：</strong>全国重点文物保护单位</li>
                <li><strong>特色：</strong>中国保存最完整的三苏纪念园林</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 主要看点 -->
    <section class="section highlights-section">
      <div class="container">
        <h2 class="section-title" data-aos="fade-up">主要看点</h2>
        <p class="section-subtitle" data-aos="fade-up">走进三苏祠，感受书香与历史</p>
        <div class="divider" data-aos="fade-up"></div>

        <div class="highlights-grid">
          <div 
            v-for="(spot, i) in highlights" 
            :key="spot.name" 
            class="highlight-card card" 
            :data-aos="'fade-up'" 
            :data-aos-delay="i * 100"
          >
            <div class="highlight-header" :style="{ background: spot.bg }">
              <span class="highlight-num">{{ spot.num }}</span>
              <span class="highlight-icon">{{ spot.icon }}</span>
            </div>
            <div class="highlight-body">
              <h3>{{ spot.name }}</h3>
              <p>{{ spot.desc }}</p>
              <blockquote v-if="spot.quote" class="mini-quote">{{ spot.quote }}</blockquote>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 苏东坡生平时间轴 -->
    <section class="section timeline-section">
      <div class="container">
        <h2 class="section-title" data-aos="fade-up">苏东坡生平</h2>
        <p class="section-subtitle" data-aos="fade-up">苏轼（1037—1101），字子瞻，号东坡居士</p>
        <div class="divider" data-aos="fade-up"></div>

        <div class="timeline">
          <div class="timeline-line"></div>
          <div 
            v-for="(event, i) in timeline" 
            :key="event.year" 
            class="timeline-item"
            :class="{ right: i % 2 !== 0 }"
            data-aos="fade-up"
            :data-aos-delay="i * 80"
          >
            <div class="timeline-dot"></div>
            <div class="timeline-card">
              <span class="timeline-year">{{ event.year }}</span>
              <h3>{{ event.title }}</h3>
              <p>{{ event.desc }}</p>
              <blockquote v-if="event.quote" class="timeline-quote">{{ event.quote }}</blockquote>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 三苏文化精神 -->
    <section class="section spirit-section">
      <div class="container">
        <h2 class="section-title" data-aos="fade-up">三苏精神</h2>
        <div class="divider" data-aos="fade-up"></div>
        <div class="spirit-grid">
          <div class="spirit-card" data-aos="fade-up" data-aos-delay="0">
            <span class="spirit-icon">📚</span>
            <h3>读书精神</h3>
            <p>三苏一家以文学名世，诗书传家的家风成为中国传统文化的重要象征。</p>
          </div>
          <div class="spirit-card" data-aos="fade-up" data-aos-delay="100">
            <span class="spirit-icon">🌍</span>
            <h3>家国情怀</h3>
            <p>他们的文章关注国家与百姓，为天下立心，为生民立命。</p>
          </div>
          <div class="spirit-card" data-aos="fade-up" data-aos-delay="200">
            <span class="spirit-icon">🌿</span>
            <h3>豁达人生</h3>
            <p>尤其是苏东坡，无论顺境逆境都能乐观面对，热爱生活与自然。</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const family = ref([
  { name: '苏洵', role: '父', desc: '27岁始发愤读书，终成大家' },
  { name: '苏轼', role: '长子', desc: '苏东坡，文学史上最具影响力的文学家之一' },
  { name: '苏辙', role: '次子', desc: '政论散文大家，与兄长并称"二苏"' }
])

const highlights = ref([
  { num: '01', name: '启贤堂', icon: '🏛', desc: '纪念父亲苏洵之处。苏洵27岁才开始认真读书，晚成大器的人生故事激励后人。', quote: '为天下立心，为生民立命。', bg: 'linear-gradient(135deg, #2E4057, #3d5a80)' },
  { num: '02', name: '来凤轩', icon: '🕊', desc: '相传古时有凤凰停落此处，环境优雅，古树水池环绕，极具宋代园林之美。', bg: 'linear-gradient(135deg, #4a6741, #2E4057)' },
  { num: '03', name: '披风榭', icon: '📖', desc: '苏东坡少年读书之地。做过官、被贬多次、写下无数诗词、还创造了东坡肉。', quote: '但愿人长久，千里共婵娟。', bg: 'linear-gradient(135deg, #8C6239, #6b4f2e)' },
  { num: '04', name: '洗砚池', icon: '🖌', desc: '传说三苏父子常在此洗笔砚。象征勤奋读书、笔墨传家的精神。', bg: 'linear-gradient(135deg, #1a4a3a, #2E4057)' }
])

const timeline = ref([
  { year: '1037', title: '出生眉山', desc: '苏轼出生于书香门第，从小受父亲苏洵教育，与弟弟苏辙一同读书成长，少年时被称为"神童"。' },
  { year: '1057', title: '一举成名', desc: '苏轼与弟弟苏辙参加科举考试，文章受到主考官欧阳修高度赞赏，名震文坛，正式走上仕途。' },
  { year: '1079', title: '乌台诗案', desc: '因诗文被指讽刺朝政而卷入"乌台诗案"，遭到贬谪。这一事件改变了他的命运，也让他的思想更加成熟。' },
  { year: '1080', title: '贬居黄州', desc: '被贬黄州期间，人生态度发生转变，创作了大量千古名作，同时也创造了著名的东坡肉。', quote: '大江东去，浪淘尽，千古风流人物。' },
  { year: '1094', title: '再贬岭南', desc: '被贬至惠州、儋州等地。即使身处困境，仍保持乐观的人生态度。', quote: '日啖荔枝三百颗，不辞长作岭南人。' },
  { year: '1101', title: '人生谢幕', desc: '晚年北归途中病逝。虽然仕途坎坷，但诗词、书法和思想影响了中国文化数百年。' }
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
  background: linear-gradient(135deg, #2E4057 0%, #1a3a2e 100%);
  overflow: hidden;
}

.page-hero-overlay {
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse at 50% 80%, rgba(140, 98, 57, 0.12) 0%, transparent 60%);
}

.page-hero-content {
  position: relative;
  z-index: 2;
  text-align: center;
  color: #fff;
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

/* Intro */
.intro-grid {
  display: grid;
  grid-template-columns: 1.5fr 1fr;
  gap: 60px;
  align-items: start;
}

.intro-text h2 {
  font-size: 2rem;
  color: var(--color-primary);
  margin-bottom: 8px;
}

.intro-text > p {
  color: var(--color-text-light);
  font-size: 1rem;
  margin-bottom: 30px;
}

.sansu-family {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-bottom: 30px;
}

.family-member {
  padding: 20px;
  background: rgba(46, 64, 87, 0.04);
  border-radius: 6px;
  text-align: center;
}

.member-role {
  display: inline-block;
  font-size: 0.75rem;
  color: var(--color-accent);
  letter-spacing: 2px;
  margin-bottom: 6px;
}

.family-member h3 {
  font-family: var(--font-serif);
  font-size: 1.3rem;
  color: var(--color-primary);
  margin-bottom: 6px;
}

.family-member p {
  font-size: 0.85rem;
  color: var(--color-text-light);
}

.info-card {
  background: #fff;
  border-radius: 8px;
  padding: 30px;
  box-shadow: 0 2px 20px rgba(0,0,0,0.06);
  position: sticky;
  top: 100px;
}

.info-card h4 {
  font-size: 1.1rem;
  color: var(--color-primary);
  margin-bottom: 20px;
}

.info-card ul {
  list-style: none;
}

.info-card li {
  padding: 10px 0;
  border-bottom: 1px solid rgba(0,0,0,0.05);
  font-size: 0.9rem;
  color: var(--color-text-light);
}

.info-card li strong {
  color: var(--color-text);
}

/* Highlights */
.highlights-section {
  background: #fff;
}

.highlights-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 30px;
}

.highlight-header {
  padding: 30px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.highlight-num {
  font-family: var(--font-serif);
  font-size: 2.5rem;
  color: rgba(255,255,255,0.2);
  font-weight: 700;
}

.highlight-icon {
  font-size: 2rem;
}

.highlight-body {
  padding: 24px 30px 30px;
}

.highlight-body h3 {
  font-family: var(--font-serif);
  font-size: 1.3rem;
  color: var(--color-primary);
  margin-bottom: 10px;
}

.highlight-body p {
  color: var(--color-text-light);
  font-size: 0.95rem;
}

.mini-quote {
  margin-top: 16px;
  padding: 12px 16px;
  background: rgba(46, 64, 87, 0.04);
  border-left: 3px solid var(--color-accent);
  font-family: var(--font-serif);
  font-size: 0.95rem;
  color: var(--color-primary);
}

/* Timeline */
.timeline-section {
  background: var(--color-bg);
}

.timeline {
  position: relative;
  max-width: 900px;
  margin: 0 auto;
}

.timeline-line {
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  width: 2px;
  height: 100%;
  background: rgba(46, 64, 87, 0.15);
}

.timeline-item {
  position: relative;
  width: 50%;
  padding-right: 50px;
  padding-bottom: 40px;
}

.timeline-item.right {
  margin-left: 50%;
  padding-right: 0;
  padding-left: 50px;
}

.timeline-dot {
  position: absolute;
  right: -7px;
  top: 8px;
  width: 14px;
  height: 14px;
  background: var(--color-accent);
  border-radius: 50%;
  border: 3px solid var(--color-bg);
  z-index: 1;
}

.timeline-item.right .timeline-dot {
  left: -7px;
  right: auto;
}

.timeline-card {
  background: #fff;
  border-radius: 8px;
  padding: 24px;
  box-shadow: 0 2px 15px rgba(0,0,0,0.05);
}

.timeline-year {
  font-family: var(--font-serif);
  font-size: 1.5rem;
  color: var(--color-accent);
  font-weight: 700;
  display: block;
  margin-bottom: 6px;
}

.timeline-card h3 {
  font-family: var(--font-serif);
  font-size: 1.1rem;
  color: var(--color-primary);
  margin-bottom: 8px;
}

.timeline-card p {
  color: var(--color-text-light);
  font-size: 0.9rem;
}

.timeline-quote {
  margin-top: 12px;
  padding: 10px 14px;
  background: rgba(46, 64, 87, 0.04);
  border-left: 3px solid var(--color-accent);
  font-family: var(--font-serif);
  font-size: 0.9rem;
  color: var(--color-primary);
}

/* Spirit */
.spirit-section {
  background: linear-gradient(135deg, #2E4057, #1a3a2e);
  color: #fff;
}

.spirit-section .section-title {
  color: #fff;
}

.spirit-section .divider {
  background: rgba(255,255,255,0.4);
}

.spirit-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 30px;
  margin-top: 40px;
}

.spirit-card {
  text-align: center;
  padding: 40px 30px;
  background: rgba(255,255,255,0.06);
  border-radius: 8px;
  border: 1px solid rgba(255,255,255,0.08);
}

.spirit-icon {
  font-size: 2.5rem;
  display: block;
  margin-bottom: 16px;
}

.spirit-card h3 {
  font-family: var(--font-serif);
  font-size: 1.2rem;
  margin-bottom: 12px;
  letter-spacing: 3px;
}

.spirit-card p {
  color: rgba(255,255,255,0.7);
  font-size: 0.9rem;
}

@media (max-width: 768px) {
  .intro-grid { grid-template-columns: 1fr; }
  .sansu-family { grid-template-columns: 1fr; }
  .highlights-grid { grid-template-columns: 1fr; }
  .spirit-grid { grid-template-columns: 1fr; }
  .timeline-line { left: 0; }
  .timeline-item, .timeline-item.right {
    width: 100%;
    margin-left: 0;
    padding-left: 30px;
    padding-right: 0;
  }
  .timeline-dot, .timeline-item.right .timeline-dot {
    left: -7px;
    right: auto;
  }
  .page-hero-content h1 { font-size: 2rem; }
}
</style>
