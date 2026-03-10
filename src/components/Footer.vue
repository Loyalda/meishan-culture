<template>
  <footer class="footer">
    <div class="footer-wave">
      <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
        <path d="M0,60 C360,120 720,0 1080,60 C1260,90 1380,80 1440,60 L1440,120 L0,120 Z" fill="var(--color-primary)"/>
      </svg>
    </div>
    <div class="footer-body">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-col">
            <h3>🏛 眉山文化体验馆</h3>
            <p>一座城，一脉文心。<br>走进眉山，遇见东坡。</p>
          </div>
          <div class="footer-col">
            <h4>探索</h4>
            <ul>
              <li><router-link to="/sansu">三苏文化</router-link></li>
              <li><router-link to="/heritage">文化非遗</router-link></li>
              <li><router-link to="/landscape">山水风光</router-link></li>
              <li><router-link to="/food">美食特产</router-link></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>联系方式</h4>
            <ul>
              <li>📍 四川省眉山市</li>
              <li>📞 0833-XXXXXXX</li>
              <li>✉️ info@meishan-culture.com</li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>语言 / Language</h4>
            <div class="lang-switch">
              <button class="lang-btn active">中文</button>
              <button class="lang-btn">English</button>
              <button class="lang-btn">日本語</button>
            </div>
          </div>
        </div>
        <div class="footer-bottom">
          <p>© 2026 数字化眉山文化体验馆 · 用数字讲述千年故事</p>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  margin-top: auto;
}

.footer-wave {
  margin-bottom: -2px;
}

.footer-wave svg {
  display: block;
  width: 100%;
  height: 80px;
}

.footer-body {
  background: var(--color-primary);
  color: rgba(255,255,255,0.85);
  padding: 60px 0 30px;
}

.footer-grid {
  display: grid;
  grid-template-columns: 1.5fr 1fr 1fr 1fr;
  gap: 40px;
  margin-bottom: 40px;
}

.footer-col h3 {
  font-family: var(--font-serif);
  font-size: 1.3rem;
  color: #fff;
  margin-bottom: 16px;
}

.footer-col h4 {
  font-family: var(--font-serif);
  font-size: 1rem;
  color: rgba(255,255,255,0.6);
  margin-bottom: 16px;
  letter-spacing: 2px;
  text-transform: uppercase;
}

.footer-col p {
  font-size: 0.95rem;
  line-height: 1.8;
  color: rgba(255,255,255,0.7);
}

.footer-col ul {
  list-style: none;
}

.footer-col ul li {
  margin-bottom: 10px;
  font-size: 0.9rem;
}

.footer-col ul a {
  color: rgba(255,255,255,0.7);
  text-decoration: none;
  transition: color 0.3s;
}

.footer-col ul a:hover {
  color: #fff;
}

.lang-switch {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.lang-btn {
  padding: 6px 16px;
  border: 1px solid rgba(255,255,255,0.3);
  background: transparent;
  color: rgba(255,255,255,0.7);
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.85rem;
  transition: all 0.3s;
}

.lang-btn.active,
.lang-btn:hover {
  background: rgba(255,255,255,0.15);
  color: #fff;
  border-color: rgba(255,255,255,0.5);
}

.footer-bottom {
  border-top: 1px solid rgba(255,255,255,0.1);
  padding-top: 24px;
  text-align: center;
  font-size: 0.85rem;
  color: rgba(255,255,255,0.5);
}

@media (max-width: 768px) {
  .footer-grid {
    grid-template-columns: 1fr;
    gap: 30px;
  }
}
</style>
