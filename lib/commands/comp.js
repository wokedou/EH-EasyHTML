/**
 * comp — 生成公共 CSS / JS 组件文件
 *
 * 在项目根目录下创建 components/ 文件夹，包含：
 *   - base.css      全局重置与 CSS 变量
 *   - header.css    导航栏组件
 *   - hero.css      Hero 区组件
 *   - cards.css     卡片网格组件
 *   - footer.css    页脚组件
 *   - form.css      表单组件
 *   - utils.css     工具类（间距、文本、显示）
 *   - main.js       基础交互（导航滚动、移动端菜单）
 *
 * 用法：
 *   node cli.js comp              生成全部组件
 *   node cli.js comp --pick base,header,hero  只生成指定组件
 *   node cli.js comp --list        列出所有可用组件
 */

const path = require('path');
const {
  success, error, info, warn, title, step, divider,
  getProjectRoot, ensureDir, writeFile,
} = require('../utils');

// ── 组件定义 ──────────────────────────────────────────────
const COMPONENTS = {
  'base.css': {
    desc: '全局重置与 CSS 变量',
    content: `/* ===== base.css — 全局重置 & CSS 变量 ===== */
:root {
  --color-primary: #3B82F6;
  --color-primary-dark: #2563EB;
  --color-primary-light: #DBEAFE;
  --color-accent: #F59E0B;
  --color-bg: #FFFFFF;
  --color-bg-alt: #F8FAFC;
  --color-bg-dark: #1E293B;
  --color-text: #1E293B;
  --color-text-light: #64748B;
  --color-text-inverse: #F8FAFC;
  --color-border: #E2E8F0;
  --color-success: #10B981;
  --color-error: #EF4444;
  --color-warning: #F59E0B;

  --font-sans: system-ui, -apple-system, 'Segoe UI', sans-serif;
  --font-mono: 'SF Mono', 'Fira Code', monospace;

  --space-xs: 4px;
  --space-sm: 8px;
  --space-md: 16px;
  --space-lg: 32px;
  --space-xl: 64px;
  --space-2xl: 128px;

  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 16px;
  --radius-full: 9999px;

  --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.05);
  --shadow-md: 0 4px 6px rgba(0, 0, 0, 0.1);
  --shadow-lg: 0 10px 25px rgba(0, 0, 0, 0.15);

  --transition-fast: 0.15s ease;
  --transition: 0.25s ease;
  --transition-slow: 0.4s ease;

  --breakpoint-sm: 640px;
  --breakpoint-md: 768px;
  --breakpoint-lg: 1024px;
  --breakpoint-xl: 1280px;
}

*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth;-webkit-text-size-adjust:100%}
body{font-family:var(--font-sans);color:var(--color-text);background:var(--color-bg);line-height:1.6;-webkit-font-smoothing:antialiased}
img{max-width:100%;height:auto;display:block}
a{color:inherit;text-decoration:none}
ul,ol{list-style:none}
button,input,textarea,select{font:inherit;color:inherit}
`,
  },

  'header.css': {
    desc: '导航栏组件',
    content: `/* ===== header.css — 导航栏 ===== */
.header {
  position: sticky;
  top: 0;
  z-index: 100;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(8px);
  border-bottom: 1px solid var(--color-border);
  transition: box-shadow var(--transition);
}
.header.scrolled {
  box-shadow: var(--shadow-md);
}
.header .container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: var(--space-md);
  padding-bottom: var(--space-md);
}
.header-logo {
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--color-primary);
  transition: opacity var(--transition);
}
.header-logo:hover { opacity: 0.8; }
.header-nav {
  display: flex;
  align-items: center;
  gap: var(--space-lg);
}
.header-nav a {
  font-weight: 500;
  color: var(--color-text-light);
  transition: color var(--transition);
  position: relative;
}
.header-nav a:hover,
.header-nav a.active {
  color: var(--color-primary);
}
.header-nav a::after {
  content: '';
  position: absolute;
  bottom: -4px;
  left: 0;
  width: 0;
  height: 2px;
  background: var(--color-primary);
  transition: width var(--transition);
}
.header-nav a:hover::after,
.header-nav a.active::after {
  width: 100%;
}
.header-mobile-toggle {
  display: none;
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;
}
@media (max-width: 768px) {
  .header-nav {
    display: none;
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    flex-direction: column;
    background: var(--color-bg);
    padding: var(--space-md);
    border-bottom: 1px solid var(--color-border);
    box-shadow: var(--shadow-lg);
  }
  .header-nav.open { display: flex; }
  .header-mobile-toggle { display: block; }
}
`,
  },

  'hero.css': {
    desc: 'Hero 区组件',
    content: `/* ===== hero.css — Hero 区 ===== */
.hero {
  padding: var(--space-2xl) 0;
  text-align: center;
  background: linear-gradient(135deg, var(--color-bg-alt) 0%, var(--color-bg) 100%);
  position: relative;
  overflow: hidden;
}
.hero::before {
  content: '';
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: radial-gradient(circle at 30% 50%, var(--color-primary-light) 0%, transparent 50%);
  opacity: 0.3;
  pointer-events: none;
}
.hero .container {
  position: relative;
  z-index: 1;
}
.hero-title {
  font-size: clamp(2rem, 5vw, 3.5rem);
  font-weight: 800;
  line-height: 1.15;
  margin-bottom: var(--space-md);
  letter-spacing: -0.02em;
}
.hero-subtitle {
  font-size: clamp(1rem, 2.5vw, 1.25rem);
  color: var(--color-text-light);
  max-width: 600px;
  margin: 0 auto var(--space-lg);
  line-height: 1.7;
}
.hero-actions {
  display: flex;
  gap: var(--space-md);
  justify-content: center;
  flex-wrap: wrap;
}
`,
  },

  'cards.css': {
    desc: '卡片网格组件',
    content: `/* ===== cards.css — 卡片网格 ===== */
.cards-section {
  padding: var(--space-xl) 0;
}
.cards-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: var(--space-lg);
}
.card {
  background: var(--color-bg-alt);
  border-radius: var(--radius-lg);
  padding: var(--space-lg);
  border: 1px solid var(--color-border);
  transition: transform var(--transition), box-shadow var(--transition);
}
.card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-lg);
}
.card-icon {
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-primary-light);
  color: var(--color-primary);
  border-radius: var(--radius-md);
  font-size: 1.25rem;
  margin-bottom: var(--space-md);
}
.card-title {
  font-size: 1.125rem;
  font-weight: 700;
  margin-bottom: var(--space-sm);
}
.card-desc {
  color: var(--color-text-light);
  line-height: 1.6;
}
`,
  },

  'footer.css': {
    desc: '页脚组件',
    content: `/* ===== footer.css — 页脚 ===== */
.footer {
  background: var(--color-bg-dark);
  color: var(--color-text-inverse);
  padding: var(--space-xl) 0 var(--space-lg);
}
.footer-grid {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  gap: var(--space-lg);
  margin-bottom: var(--space-xl);
}
.footer-brand p {
  margin-top: var(--space-sm);
  opacity: 0.7;
  max-width: 320px;
  line-height: 1.7;
}
.footer-col h4 {
  font-weight: 700;
  margin-bottom: var(--space-md);
}
.footer-col a {
  display: block;
  opacity: 0.7;
  margin-bottom: var(--space-sm);
  transition: opacity var(--transition);
}
.footer-col a:hover { opacity: 1; }
.footer-bottom {
  padding-top: var(--space-lg);
  border-top: 1px solid rgba(255,255,255,0.1);
  text-align: center;
  opacity: 0.5;
  font-size: 0.875rem;
}
@media (max-width: 768px) {
  .footer-grid {
    grid-template-columns: 1fr;
  }
}
`,
  },

  'form.css': {
    desc: '表单组件',
    content: `/* ===== form.css — 表单 ===== */
.form-section {
  padding: var(--space-xl) 0;
  background: var(--color-bg-alt);
}
.form {
  max-width: 520px;
  margin: 0 auto;
}
.form-group {
  margin-bottom: var(--space-md);
}
.form-group label {
  display: block;
  font-weight: 600;
  font-size: 0.875rem;
  margin-bottom: var(--space-xs);
}
.form-group input,
.form-group textarea,
.form-group select {
  width: 100%;
  padding: 10px 14px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  font-size: 1rem;
  background: var(--color-bg);
  transition: border-color var(--transition), box-shadow var(--transition);
}
.form-group input:focus,
.form-group textarea:focus,
.form-group select:focus {
  outline: none;
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}
.form-group input.error,
.form-group textarea.error {
  border-color: var(--color-error);
}
.form-error {
  color: var(--color-error);
  font-size: 0.8rem;
  margin-top: 4px;
}
.form-success {
  text-align: center;
  padding: var(--space-lg);
  color: var(--color-success);
  font-weight: 600;
}
`,
  },

  'utils.css': {
    desc: '工具类',
    content: `/* ===== utils.css — 工具类 ===== */
/* 容器 */
.container {
  width: 100%;
  max-width: var(--breakpoint-xl);
  margin: 0 auto;
  padding: 0 var(--space-lg);
}
@media (max-width: 768px) {
  .container { padding: 0 var(--space-md); }
}

/* 文本 */
.text-center { text-align: center; }
.text-left   { text-align: left; }
.text-right  { text-align: right; }

/* 间距 */
.mt-sm  { margin-top: var(--space-sm); }
.mt-md  { margin-top: var(--space-md); }
.mt-lg  { margin-top: var(--space-lg); }
.mt-xl  { margin-top: var(--space-xl); }
.mb-sm  { margin-bottom: var(--space-sm); }
.mb-md  { margin-bottom: var(--space-md); }
.mb-lg  { margin-bottom: var(--space-lg); }
.mb-xl  { margin-bottom: var(--space-xl); }
.pt-sm  { padding-top: var(--space-sm); }
.pt-md  { padding-top: var(--space-md); }
.pt-lg  { padding-top: var(--space-lg); }
.pt-xl  { padding-top: var(--space-xl); }
.pb-sm  { padding-bottom: var(--space-sm); }
.pb-md  { padding-bottom: var(--space-md); }
.pb-lg  { padding-bottom: var(--space-lg); }
.pb-xl  { padding-bottom: var(--space-xl); }

/* 显示 */
.d-none        { display: none; }
.d-flex        { display: flex; }
.d-grid        { display: grid; }
.flex-center   { display: flex; align-items: center; justify-content: center; }
.flex-between  { display: flex; align-items: center; justify-content: space-between; }
.gap-sm        { gap: var(--space-sm); }
.gap-md        { gap: var(--space-md); }
.gap-lg        { gap: var(--space-lg); }

/* 可见性 */
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0,0,0,0);
  white-space: nowrap;
  border: 0;
}

/* 响应式工具 */
@media (max-width: 768px) {
  .hide-mobile { display: none !important; }
}
@media (min-width: 769px) {
  .show-mobile { display: none !important; }
}
`,
  },

  'main.js': {
    desc: '基础交互脚本',
    content: `/* ===== main.js — 基础交互 ===== */
document.addEventListener('DOMContentLoaded', () => {

  // ── 导航栏滚动阴影 ──
  const header = document.querySelector('.header');
  if (header) {
    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 10);
    });
  }

  // ── 移动端菜单切换 ──
  const toggle = document.querySelector('.header-mobile-toggle');
  const nav = document.querySelector('.header-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      nav.classList.toggle('open');
      const isOpen = nav.classList.contains('open');
      toggle.setAttribute('aria-expanded', isOpen);
    });

    // 点击菜单项后关闭
    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ── 平滑滚动（锚点链接） ──
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ── 表单验证 ──
  const form = document.querySelector('.form, .contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      let valid = true;
      form.querySelectorAll('[required]').forEach(field => {
        if (!field.value.trim()) {
          field.classList.add('error');
          valid = false;
        } else {
          field.classList.remove('error');
        }
      });
      if (!valid) {
        e.preventDefault();
        form.querySelector('.error')?.focus();
      }
    });
  }

});
`,
  },
};

// ── 执行 ──────────────────────────────────────────────────
function run(args = {}) {
  const root = getProjectRoot();
  const compDir = path.join(root, 'components');

  // 列出可用组件
  if (args.list) {
    title('可用组件列表');
    for (const [name, comp] of Object.entries(COMPONENTS)) {
      console.log(`  ${name.padEnd(18)} — ${comp.desc}`);
    }
    console.log('');
    info('用法: npm run comp            生成全部');
    info('用法: npm run comp -- --pick base,hero  指定组件');
    return;
  }

  // 确定要生成的组件
  let selected = Object.keys(COMPONENTS);
  if (args.pick || args.p) {
    const pickList = (args.pick || args.p).split(',').map(s => s.trim());
    const withExt = pickList.map(name => name.includes('.') ? name : name + '.css');
    selected = withExt.filter(name => COMPONENTS[name]);
    if (selected.length === 0) {
      error('未找到匹配的组件，使用 --list 查看可用列表');
      process.exit(1);
    }
  }

  // 生成
  title('生成公共组件');
  ensureDir(compDir);

  let idx = 0;
  for (const name of selected) {
    idx++;
    const comp = COMPONENTS[name];
    step(idx, selected.length, `生成 ${name} (${comp.desc})`);
    writeFile(path.join(compDir, name), comp.content);
  }

  divider();
  success(`已生成 ${selected.length} 个组件 → components/`);
  info('在 HTML 中引用：');
  console.log('  <link rel="stylesheet" href="components/base.css">');
  console.log('  <link rel="stylesheet" href="components/header.css">');
  console.log('  <script src="components/main.js"></script>');
}

module.exports = { run };
