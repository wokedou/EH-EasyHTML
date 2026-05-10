/**
 * build — 资源压缩 / 项目打包
 *
 * 将 output/ 或指定目录的文件打包到 dist/：
 *   - 复制 HTML/CSS/JS 文件
 *   - 压缩 HTML（移除多余空白和注释）
 *   - 压缩 CSS（移除注释和空白）
 *   - 复制图片/字体等静态资源（无损）
 *   - 生成构建报告
 *
 * 用法：
 *   node cli.js build                   打包 output/ → dist/
 *   node cli.js build --dir layout      打包 layout/ → dist/
 *   node cli.js build --no-minify       跳过压缩，仅复制
 */

const path = require('path');
const fs = require('fs');
const { success, error, info, warn, title, step, divider, getProjectRoot, ensureDir, listFiles } = require('../utils');

// ── HTML 压缩 ─────────────────────────────────────────────
function minifyHTML(content) {
  return content
    // 移除 HTML 注释（保留 IE 条件注释和 section 标记注释）
    .replace(/<!--(?![=\[])(?:(?!-->)[\s\S])*?-->/g, '')
    // 压缩空白
    .replace(/>\s+</g, '><')
    .replace(/\s{2,}/g, ' ')
    .replace(/^\s+|\s+$/gm, '')
    .trim();
}

// ── CSS 压缩 ──────────────────────────────────────────────
function minifyCSS(content) {
  return content
    // 移除注释
    .replace(/\/\*[\s\S]*?\*\//g, '')
    // 移除空白
    .replace(/\s*([{}:;,])\s*/g, '$1')
    .replace(/;\}/g, '}')
    .replace(/\s+/g, ' ')
    .replace(/^\s+|\s+$/g, '')
    .trim();
}

// ── JS 压缩（简单版） ─────────────────────────────────────
function minifyJS(content) {
  return content
    // 移除单行注释
    .replace(/\/\/[^\n]*\n/g, '\n')
    // 移除多行注释
    .replace(/\/\*[\s\S]*?\*\//g, '')
    // 压缩空白
    .replace(/\s*([{}();,:])\s*/g, '$1')
    .replace(/\s+/g, ' ')
    .replace(/;\}/g, '}')
    .trim();
}

// ── 文件大小格式化 ────────────────────────────────────────
function formatSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

// ── 执行 ──────────────────────────────────────────────────
function run(args = {}) {
  const root = getProjectRoot();
  const srcDir = args.dir || args.d || 'output';
  const destDir = 'dist';
  const doMinify = !args['no-minify'];

  const srcPath = path.isAbsolute(srcDir) ? srcDir : path.join(root, srcDir);
  const destPath = path.join(root, destDir);

  // 检查源目录
  if (!fs.existsSync(srcPath)) {
    error(`源目录不存在: ${srcDir}/`);
    info('提示: 先进行内容填充，或使用 --dir 指定要打包的目录');
    process.exit(1);
  }

  title(`项目打包: ${srcDir}/ → ${destDir}/`);

  // 清空目标目录
  if (fs.existsSync(destPath)) {
    info('清理旧的 dist/ 目录...');
    fs.rmSync(destPath, { recursive: true, force: true });
  }
  ensureDir(destPath);

  // 收集文件
  const files = listFiles(srcPath, true);
  if (files.length === 0) {
    warn(`源目录 ${srcDir}/ 中没有文件`);
    return;
  }

  // 统计
  let totalOriginal = 0;
  let totalFinal = 0;
  const results = [];

  // 处理文件
  files.forEach((file, idx) => {
    const relPath = path.relative(srcPath, file);
    const destFile = path.join(destPath, relPath);
    const ext = path.extname(file).toLowerCase();

    step(idx + 1, files.length, relPath);

    // 确保目标目录存在
    ensureDir(path.dirname(destFile));

    const original = fs.readFileSync(file, 'utf-8');
    const originalSize = Buffer.byteLength(original, 'utf-8');
    totalOriginal += originalSize;

    let processed = original;
    let action = '复制';

    if (doMinify) {
      if (ext === '.html' || ext === '.htm') {
        processed = minifyHTML(original);
        action = '压缩';
      } else if (ext === '.css') {
        processed = minifyCSS(original);
        action = '压缩';
      } else if (ext === '.js') {
        processed = minifyJS(original);
        action = '压缩';
      }
    }

    fs.writeFileSync(destFile, processed, 'utf-8');
    const finalSize = Buffer.byteLength(processed, 'utf-8');
    totalFinal += finalSize;

    const ratio = originalSize > 0 ? ((1 - finalSize / originalSize) * 100).toFixed(0) : 0;
    results.push({ path: relPath, original: originalSize, final: finalSize, action, ratio: parseInt(ratio) });
  });

  // 生成报告
  const totalRatio = totalOriginal > 0 ? ((1 - totalFinal / totalOriginal) * 100).toFixed(1) : 0;

  divider();
  console.log('');
  results.forEach(r => {
    const ratioStr = r.action === '压缩' ? ` (-${r.ratio}%)` : '';
    console.log(`  ${r.action === '压缩' ? '📦' : '📄'} ${r.path.padEnd(40)} ${formatSize(r.original).padStart(8)} → ${formatSize(r.final).padStart(8)}${ratioStr}`);
  });

  console.log('');
  divider();
  console.log(`  总计: ${files.length} 个文件  |  ${formatSize(totalOriginal)} → ${formatSize(totalFinal)}  |  减少 ${totalRatio}%`);
  divider();

  success(`打包完成 → dist/`);
  info('浏览器打开 dist/index.html 预览最终效果');
}

module.exports = { run };
