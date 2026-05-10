/**
 * page — 新建标准 HTML 页面
 *
 * 在 layout/ 目录下创建标准 HTML 模板文件。
 * 自动注入 CSS 变量系统、响应式断点、语义化骨架。
 *
 * 用法：
 *   node cli.js page                         在当前 layout/ 创建 index.html
 *   node cli.js page --name about            创建 layout/about.html
 *   node cli.js page --name contact --type form  创建带表单的页面
 *   node cli.js page --name home --multi     创建多页入口
 */

const path = require('path');
const fs = require('fs');
const { success, error, info, warn, getProjectRoot, ensureDir, writeFile } = require('../utils');

// ── 页面模板 ──────────────────────────────────────────────
function htmlTemplate(pageName, type = 'standard') {
  const title = pageName === 'index' ? '首页' : pageName;
  const today = new Date().toISOString().slice(0, 10);

  // 基础 section
  const sections = [
    {
      name: 'header',
      html: `
    <!-- ===== SECTION: Header ===== -->
    <header class="header">
      <div class="container">
        <div class="logo">Logo</div>
        <nav class="nav">
          <a href="#" class="nav-link active">首页</a>
          <a href="#" class="nav-link">关于</a>
          <a href="#" class="nav-link">服务</a>
          <a href="#" class="nav-link">联系</a>
        </nav>
      </div>
    </header>
    <!-- ===== END: Header ===== -->`,
    },
    {
      name: 'hero',
      html: `
    <!-- ===== SECTION: Hero ===== -->
    <section class="hero">
      <div class="container">
        <h1 class="hero-title">标题占位文本</h1>
        <p class="hero-subtitle">副标题占位文本，用于展示排版效果。</p>
        <a href="#" class="btn btn-primary">了解更多</a>
      </div>
    </section>
    <!-- ===== END: Hero ===== -->`,
    },
    {
      name: 'content',
      html: `
    <!-- ===== SECTION: Content ===== -->
    <section class="content">
      <div class="container">
        <h2 class="section-title">内容标题</h2>
        <div class="content-grid">
          <div class="content-card">
            <div class="card-icon">◆</div>
            <h3>卡片标题 1</h3>
            <p>卡片描述占位文本。</p>
          </div>
          <div class="content-card">
            <div class="card-icon">◆</div>
            <h3>卡片标题 2</h3>
            <p>卡片描述占位文本。</p>
          </div>
          <div class="content-card">
            <div class="card-icon">◆</div>
            <h3>卡片标题 3</h3>
            <p>卡片描述占位文本。</p>
          </div>
        </div>
      </div>
    </section>
    <!-- ===== END: Content ===== -->`,
    },
    {
      name: 'footer',
      html: `
    <!-- ===== SECTION: Footer ===== -->
    <footer class="footer">
      <div class="container">
        <p class="copyright">&copy; ${new Date().getFullYear()} ${title}. All rights reserved.</p>
      </div>
    </footer>
    <!-- ===== END: Footer ===== -->`,
    },
  ];

  // 表单页面追加 contact section
  if (type === 'form' || type === 'contact') {
    sections.splice(3, 0, {
      name: 'contact',
      html: `
    <!-- ===== SECTION: Contact ===== -->
    <section class="contact">
      <div class="container">
        <h2 class="section-title">联系我们</h2>
        <form class="contact-form" action="#" method="post">
          <div class="form-group">
            <label for="name">姓名</label>
            <input type="text" id="name" name="name" placeholder="请输入您的姓名">
          </div>
          <div class="form-group">
            <label for="email">邮箱</label>
            <input type="email" id="email" name="email" placeholder="请输入您的邮箱">
          </div>
          <div class="form-group">
            <label for="message">留言</label>
            <textarea id="message" name="message" rows="4" placeholder="请输入您的留言"></textarea>
          </div>
          <button type="submit" class="btn btn-primary">提交</button>
        </form>
      </div>
    </section>
    <!-- ===== END: Contact ===== -->`,
    });
  }

  const sectionsHTML = sections.map(s => s.html).join('\n');

  return `<!--
  项目：[项目名]
  页面：${title}
  日期：${today}
  版本：v1
  类型：${type}
--><!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title} - [项目名]</title>
  <style>
    /* ===== CSS Variables ===== */
    :root {
      --color-primary: #3B82F6;
      --color-primary-dark: #2563EB;
      --color-bg: #FFFFFF;
      --color-bg-alt: #F8FAFC;
      --color-text: #1E293B;
      --color-text-light: #64748B;
      --color-border: #E2E8F0;

      --font-sans: system-ui, -apple-system, sans-serif;

      --space-xs: 4px;
      --space-sm: 8px;
      --space-md: 16px;
      --space-lg: 32px;
      --space-xl: 64px;
      --space-2xl: 128px;

      --radius-sm: 4px;
      --radius-md: 8px;
      --radius-lg: 16px;

      --shadow-sm: 0 1px 2px rgba(0,0,0,0.05);
      --shadow-md: 0 4px 6px rgba(0,0,0,0.1);

      --transition: 0.2s ease;
    }

    /* ===== Reset ===== */
    *, *::before, *::after {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    html {
      scroll-behavior: smooth;
    }

    body {
      font-family: var(--font-sans);
      color: var(--color-text);
      background: var(--color-bg);
      line-height: 1.6;
    }

    /* ===== Container ===== */
    .container {
      width: 100%;
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 var(--space-lg);
    }

    /* ===== Header ===== */
    .header {
      position: sticky;
      top: 0;
      background: var(--color-bg);
      border-bottom: 1px solid var(--color-border);
      z-index: 100;
      backdrop-filter: blur(8px);
    }
    .header .container {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding-top: var(--space-md);
      padding-bottom: var(--space-md);
    }
    .logo {
      font-size: 1.25rem;
      font-weight: 700;
      color: var(--color-primary);
    }
    .nav {
      display: flex;
      gap: var(--space-lg);
    }
    .nav-link {
      text-decoration: none;
      color: var(--color-text-light);
      font-weight: 500;
      transition: color var(--transition);
    }
    .nav-link:hover,
    .nav-link.active {
      color: var(--color-primary);
    }

    /* ===== Hero ===== */
    .hero {
      padding: var(--space-2xl) 0;
      text-align: center;
      background: linear-gradient(135deg, var(--color-bg-alt) 0%, var(--color-bg) 100%);
    }
    .hero-title {
      font-size: 3rem;
      font-weight: 800;
      line-height: 1.2;
      margin-bottom: var(--space-md);
    }
    .hero-subtitle {
      font-size: 1.25rem;
      color: var(--color-text-light);
      max-width: 600px;
      margin: 0 auto var(--space-lg);
    }

    /* ===== Button ===== */
    .btn {
      display: inline-block;
      padding: 12px 32px;
      border-radius: var(--radius-md);
      font-weight: 600;
      text-decoration: none;
      cursor: pointer;
      transition: all var(--transition);
      border: none;
    }
    .btn-primary {
      background: var(--color-primary);
      color: white;
    }
    .btn-primary:hover {
      background: var(--color-primary-dark);
      transform: translateY(-1px);
      box-shadow: var(--shadow-md);
    }

    /* ===== Section ===== */
    .content {
      padding: var(--space-xl) 0;
    }
    .section-title {
      font-size: 2rem;
      font-weight: 700;
      text-align: center;
      margin-bottom: var(--space-xl);
    }
    .content-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: var(--space-lg);
    }
    .content-card {
      background: var(--color-bg-alt);
      border-radius: var(--radius-lg);
      padding: var(--space-lg);
      text-align: center;
      transition: transform var(--transition), box-shadow var(--transition);
    }
    .content-card:hover {
      transform: translateY(-4px);
      box-shadow: var(--shadow-md);
    }
    .card-icon {
      font-size: 2rem;
      color: var(--color-primary);
      margin-bottom: var(--space-md);
    }
    .content-card h3 {
      margin-bottom: var(--space-sm);
    }
    .content-card p {
      color: var(--color-text-light);
    }

    /* ===== Contact Form ===== */
    .contact {
      padding: var(--space-xl) 0;
      background: var(--color-bg-alt);
    }
    .contact-form {
      max-width: 520px;
      margin: 0 auto;
      display: flex;
      flex-direction: column;
      gap: var(--space-md);
    }
    .form-group {
      display: flex;
      flex-direction: column;
      gap: var(--space-xs);
    }
    .form-group label {
      font-weight: 600;
      font-size: 0.875rem;
    }
    .form-group input,
    .form-group textarea {
      padding: 10px 14px;
      border: 1px solid var(--color-border);
      border-radius: var(--radius-md);
      font-family: var(--font-sans);
      font-size: 1rem;
      transition: border-color var(--transition);
    }
    .form-group input:focus,
    .form-group textarea:focus {
      outline: none;
      border-color: var(--color-primary);
      box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
    }

    /* ===== Footer ===== */
    .footer {
      padding: var(--space-lg) 0;
      border-top: 1px solid var(--color-border);
      text-align: center;
    }
    .copyright {
      color: var(--color-text-light);
      font-size: 0.875rem;
    }

    /* ===== Responsive ===== */
    @media (max-width: 768px) {
      .hero-title { font-size: 2rem; }
      .content-grid { grid-template-columns: 1fr; }
      .container { padding: 0 var(--space-md); }
      .nav { gap: var(--space-md); }
    }
  </style>
</head>
<body>
${sectionsHTML}
</body>
</html>`;
}

// ── 执行 ──────────────────────────────────────────────────
function run(args = {}) {
  const root = getProjectRoot();
  const pageName = (args.name || args.n || 'index').replace(/\.html$/, '');
  const type = args.type || args.t || 'standard';
  const fileName = `${pageName}.html`;
  const filePath = path.join(root, 'layout', fileName);

  // 确保 layout 目录存在
  ensureDir(path.join(root, 'layout'));
  ensureDir(path.join(root, 'layout', 'archive'));

  // 已存在则备份
  if (require('fs').existsSync(filePath)) {
    const archiveName = `${pageName}-v${Date.now()}.html`;
    const archivePath = path.join(root, 'layout', 'archive', archiveName);
    require('fs').copyFileSync(filePath, archivePath);
    warn(`已备份旧版：layout/archive/${archiveName}`);
  }

  // 写入
  writeFile(filePath, htmlTemplate(pageName, type));
  success(`页面已创建：layout/${fileName}`);
  info(`类型：${type}  |  可直接在浏览器中打开`);
}

module.exports = { run };
