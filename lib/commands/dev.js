/**
 * dev — 本地预览服务
 *
 * 启动轻量级 HTTP 静态文件服务器，支持：
 *   - 静态文件服务（HTML/CSS/JS/图片）
 *   - 自动打开浏览器
 *   - 自定义端口和目录
 *
 * 用法：
 *   node cli.js dev                     默认 localhost:3000，服务 layout/
 *   node cli.js dev --port 8080         指定端口
 *   node cli.js dev --dir output        指定服务目录
 *   node cli.js dev --open              自动打开浏览器
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');
const { success, error, info, warn, title, divider, getProjectRoot } = require('../utils');

// ── MIME 类型映射 ─────────────────────────────────────────
const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.htm': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.txt': 'text/plain; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.pdf': 'application/pdf',
  '.zip': 'application/zip',
};

// ── 创建服务器 ────────────────────────────────────────────
function createServer(rootDir) {
  return http.createServer((req, res) => {
    // 解码 URL 并防止路径遍历攻击
    let urlPath = decodeURIComponent(req.url.split('?')[0].split('#')[0]);

    // 安全：拒绝包含 .. 的路径
    if (urlPath.includes('..')) {
      res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('403 Forbidden');
      return;
    }

    // 默认首页
    if (urlPath === '/') {
      urlPath = '/index.html';
    }

    const filePath = path.join(rootDir, urlPath);

    // 检查文件是否存在
    if (!fs.existsSync(filePath)) {
      res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(`<!DOCTYPE html>
<html lang="zh-CN">
<head><meta charset="UTF-8"><title>404</title>
<style>body{font-family:system-ui,sans-serif;display:flex;align-items:center;justify-content:center;height:100vh;margin:0;color:#64748B}
h1{font-size:4rem;color:#E2E8F0;margin:0}h2{margin:8px 0}</style></head>
<body><div style="text-align:center"><h1>404</h1><h2>页面未找到</h2><p>${urlPath}</p></div></body>
</html>`);
      return;
    }

    // 检查是否是目录
    if (fs.statSync(filePath).isDirectory()) {
      // 目录列表
      const items = fs.readdirSync(filePath).map(name => {
        const itemPath = path.join(filePath, name);
        const isDir = fs.statSync(itemPath).isDirectory();
        return `<li><a href="${urlPath === '/' ? '' : urlPath}/${name}">${name}${isDir ? '/' : ''}</a></li>`;
      }).join('');

      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(`<!DOCTYPE html>
<html lang="zh-CN">
<head><meta charset="UTF-8"><title>目录: ${urlPath}</title>
<style>body{font-family:system-ui,sans-serif;max-width:800px;margin:40px auto;padding:0 20px;color:#1E293B}
h1{font-size:1.5rem;margin-bottom:16px}ul{list-style:none;padding:0}
li{padding:8px 0;border-bottom:1px solid #E2E8F0}a{color:#3B82F6;text-decoration:none}a:hover{text-decoration:underline}</style></head>
<body><h1>📁 ${urlPath}</h1><ul>${items}</ul></body>
</html>`);
      return;
    }

    // 读取并返回文件
    const ext = path.extname(filePath).toLowerCase();
    const mimeType = MIME_TYPES[ext] || 'application/octet-stream';

    fs.readFile(filePath, (err, data) => {
      if (err) {
        res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('500 Internal Server Error');
        return;
      }
      res.writeHead(200, { 'Content-Type': mimeType });
      res.end(data);
    });
  });
}

// ── 打开浏览器 ────────────────────────────────────────────
function openBrowser(url) {
  const platform = process.platform;
  let cmd;
  if (platform === 'win32') {
    cmd = `start "" "${url}"`;
  } else if (platform === 'darwin') {
    cmd = `open "${url}"`;
  } else {
    cmd = `xdg-open "${url}"`;
  }
  exec(cmd, () => {});
}

// ── 执行 ──────────────────────────────────────────────────
function run(args = {}) {
  const root = getProjectRoot();
  const port = parseInt(args.port || args.p || 3000, 10);
  const dirArg = args.dir || args.d || 'layout';
  const shouldOpen = args.open || args.o || false;

  const serveDir = path.isAbsolute(dirArg) ? dirArg : path.join(root, dirArg);

  // 检查服务目录
  if (!fs.existsSync(serveDir)) {
    error(`服务目录不存在: ${serveDir}`);
    info('提示: 先运行 npm run init 初始化项目，或使用 --dir 指定目录');
    process.exit(1);
  }

  // 创建并启动服务器
  const server = createServer(serveDir);

  server.listen(port, () => {
    const url = `http://localhost:${port}`;

    console.log('');
    divider();
    success('本地预览服务已启动');
    console.log('');
    console.log(`   🌐 地址:     ${url}`);
    console.log(`   📁 服务目录: ${path.relative(root, serveDir)}/`);
    console.log(`   🔌 端口:     ${port}`);
    console.log('');
    console.log('   按 Ctrl+C 停止服务');
    divider();
    console.log('');

    if (shouldOpen) {
      openBrowser(url);
      info('已自动打开浏览器');
    }

    // 打印访问日志
    server.on('request', (req, res) => {
      const now = new Date().toLocaleTimeString('zh-CN', { hour12: false });
      const method = req.method;
      const url = req.url;
      const status = res.statusCode;
      const color = status >= 400 ? '\x1b[33m' : '\x1b[32m';
      console.log(`  ${now}  ${method.padEnd(4)} ${color}${status}\x1b[0m  ${url}`);
    });
  });

  // 端口占用处理
  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      error(`端口 ${port} 已被占用，请使用 --port 指定其他端口`);
      info(`示例: node cli.js dev --port ${port + 1}`);
    } else {
      error(`服务器启动失败: ${err.message}`);
    }
    process.exit(1);
  });
}

module.exports = { run };
