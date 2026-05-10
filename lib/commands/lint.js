/**
 * lint — 代码规范检查
 *
 * 对 HTML/CSS/JS 文件进行基础静态检查：
 *   - HTML：标签闭合、语义化检查、meta 标签完整性
 *   - CSS ：重复属性、无效值、缺失单位
 *   - JS  ：常见问题（console.log 残留、var 使用等）
 *
 * 用法：
 *   node cli.js lint                   检查 layout/ 下所有文件
 *   node cli.js lint --dir output      检查 output/ 目录
 *   node cli.js lint --file layout/index.html  检查单个文件
 */

const path = require('path');
const fs = require('fs');
const { success, error, warn, info, title, divider, getProjectRoot, listFiles } = require('../utils');

// ── 问题类型 ──────────────────────────────────────────────
const SEVERITY = { WARN: '⚠', ERROR: '✗', INFO: 'ℹ' };

// ── HTML 检查 ─────────────────────────────────────────────
function lintHTML(content, filePath) {
  const issues = [];
  const lines = content.split('\n');

  // 检查 DOCTYPE
  if (!content.includes('<!DOCTYPE html>') && !content.includes('<!doctype html>')) {
    issues.push({ severity: SEVERITY.ERROR, line: 1, msg: '缺少 DOCTYPE 声明', fix: '在文件开头添加 <!DOCTYPE html>' });
  }

  // 检查 lang 属性
  if (content.includes('<html') && !/<html[^>]*lang=/.test(content)) {
    issues.push({ severity: SEVERITY.WARN, line: null, msg: '<html> 标签缺少 lang 属性', fix: '添加 lang="zh-CN" 或 lang="en"' });
  }

  // 检查 viewport meta
  if (!/name=["']viewport["']/.test(content)) {
    issues.push({ severity: SEVERITY.WARN, line: null, msg: '缺少 viewport meta 标签', fix: '<meta name="viewport" content="width=device-width, initial-scale=1.0">' });
  }

  // 检查 charset
  if (!content.includes('charset') && !content.includes('charset')) {
    issues.push({ severity: SEVERITY.WARN, line: null, msg: '缺少 charset 声明', fix: '<meta charset="UTF-8">' });
  }

  // 检查 title
  if (!/<title>[^<]+<\/title>/.test(content)) {
    issues.push({ severity: SEVERITY.ERROR, line: null, msg: '缺少 <title> 标签', fix: '在 <head> 中添加 <title>页面标题</title>' });
  }

  // 检查 img alt 属性
  const imgWithoutAlt = content.match(/<img(?![^>]*alt=)[^>]*>/g);
  if (imgWithoutAlt) {
    imgWithoutAlt.forEach(tag => {
      const line = findLine(lines, tag);
      issues.push({ severity: SEVERITY.WARN, line, msg: '<img> 缺少 alt 属性', fix: '为图片添加 alt 描述文本' });
    });
  }

  // 检查标签闭合（常见自闭合标签）
  const unclosedTags = [];
  const openTags = content.match(/<(?!\/|area|base|br|col|embed|hr|img|input|link|meta|param|source|track|wbr)[a-zA-Z0-9]+/g) || [];
  const closeTags = content.match(/<\/[a-zA-Z0-9]+>/g) || [];
  // 简单启发式：统计常见的区块标签
  ['header', 'main', 'footer', 'section', 'article', 'nav', 'aside', 'div', 'form'].forEach(tag => {
    const open = (content.match(new RegExp(`<${tag}[\\s>]`, 'g')) || []).length;
    const close = (content.match(new RegExp(`</${tag}>`, 'g')) || []).length;
    if (open !== close) {
      issues.push({ severity: SEVERITY.ERROR, line: null, msg: `<${tag}> 标签未正确闭合 (开=${open}, 闭=${close})`, fix: `检查 <${tag}> 与 </${tag}> 数量是否一致` });
    }
  });

  return issues;
}

// ── CSS 检查 ──────────────────────────────────────────────
function lintCSS(content, filePath) {
  const issues = [];
  const lines = content.split('\n');

  // 检查重复属性（同一规则块内）
  const blocks = content.match(/\{([^}]+)\}/g) || [];
  blocks.forEach(block => {
    const props = block.match(/([a-zA-Z-]+)\s*:/g) || [];
    const seen = new Set();
    props.forEach(p => {
      const name = p.replace(':', '').trim();
      if (seen.has(name)) {
        issues.push({ severity: SEVERITY.WARN, line: null, msg: `重复的 CSS 属性: ${name}`, fix: '移除重复的属性声明' });
      }
      seen.add(name);
    });
  });

  // 检查缺少单位的数值（非 0）
  const unitless = content.match(/(?<!:)\s+([a-zA-Z-]+)\s*:\s*[1-9]\d*(?![a-zA-Z%])/g);
  if (unitless) {
    unitless.forEach(m => {
      issues.push({ severity: SEVERITY.WARN, line: null, msg: `CSS 数值可能缺少单位: ${m.trim()}`, fix: '为数值添加单位 (px, rem, %, etc.)' });
    });
  }

  // 检查 !important 滥用
  const importantCount = (content.match(/!important/g) || []).length;
  if (importantCount > 3) {
    issues.push({ severity: SEVERITY.WARN, line: null, msg: `!important 使用了 ${importantCount} 次，建议通过提高优先级替代`, fix: '通过选择器优先级或 CSS 变量替代 !important' });
  }

  return issues;
}

// ── JS 检查 ───────────────────────────────────────────────
function lintJS(content, filePath) {
  const issues = [];
  const lines = content.split('\n');

  // 检查 console.log 残留
  const consoleLogs = content.match(/console\.log\(/g);
  if (consoleLogs) {
    issues.push({ severity: SEVERITY.WARN, line: null, msg: `发现 ${consoleLogs.length} 处 console.log，生产环境建议移除`, fix: '移除或改为条件日志' });
  }

  // 检查 var 使用
  if (/\bvar\s+/.test(content)) {
    const varCount = (content.match(/\bvar\s+/g) || []).length;
    issues.push({ severity: SEVERITY.WARN, line: null, msg: `使用了 ${varCount} 处 var，建议使用 const/let`, fix: '将 var 替换为 const 或 let' });
  }

  // 检查 == vs ===
  const looseEq = content.match(/[^=!<>]==[^=]/g);
  if (looseEq) {
    issues.push({ severity: SEVERITY.WARN, line: null, msg: '使用了 == 而非 ===，可能导致类型转换问题', fix: '使用 === 进行严格比较' });
  }

  // 检查 debugger
  if (/\bdebugger\b/.test(content)) {
    issues.push({ severity: SEVERITY.ERROR, line: null, msg: '发现 debugger 语句，提交前请移除', fix: '删除 debugger 语句' });
  }

  return issues;
}

// ── 工具函数 ──────────────────────────────────────────────
function findLine(lines, search) {
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].includes(search)) return i + 1;
  }
  return null;
}

function getLinter(ext) {
  const map = {
    '.html': lintHTML,
    '.htm': lintHTML,
    '.css': lintCSS,
    '.js': lintJS,
  };
  return map[ext.toLowerCase()] || null;
}

// ── 执行 ──────────────────────────────────────────────────
function run(args = {}) {
  const root = getProjectRoot();
  const targetDir = args.dir || args.d || 'layout';
  const targetFile = args.file || args.f || null;

  // 确定要检查的文件
  let files;
  if (targetFile) {
    const fullPath = path.isAbsolute(targetFile) ? targetFile : path.join(root, targetFile);
    if (!fs.existsSync(fullPath)) {
      error(`文件不存在: ${fullPath}`);
      process.exit(1);
    }
    files = [fullPath];
  } else {
    const dirPath = path.join(root, targetDir);
    if (!fs.existsSync(dirPath)) {
      error(`目录不存在: ${dirPath}`);
      process.exit(1);
    }
    files = listFiles(dirPath, true).filter(f => /\.(html?|css|js)$/i.test(f));
  }

  if (files.length === 0) {
    warn('没有找到可检查的文件');
    return;
  }

  title(`代码检查 (${files.length} 个文件)`);

  let totalIssues = 0;
  let errorCount = 0;
  let warnCount = 0;

  for (const file of files) {
    const ext = path.extname(file);
    const linter = getLinter(ext);
    if (!linter) continue;

    const content = fs.readFileSync(file, 'utf-8');
    const issues = linter(content, file);
    const relPath = path.relative(root, file);

    if (issues.length > 0) {
      console.log(`\n${'─'.repeat(50)}`);
      console.log(`📄 ${relPath}  (${issues.length} 个问题)`);
      console.log('─'.repeat(50));

      issues.forEach(issue => {
        const icon = issue.severity === SEVERITY.ERROR ? '✗' :
                     issue.severity === SEVERITY.WARN ? '⚠' : 'ℹ';
        const location = issue.line ? `:${issue.line}` : '';
        console.log(`  ${icon} ${issue.msg}${location}`);
        if (issue.fix) {
          console.log(`    → ${issue.fix}`);
        }
      });

      totalIssues += issues.length;
      issues.forEach(i => {
        if (i.severity === SEVERITY.ERROR) errorCount++;
        if (i.severity === SEVERITY.WARN) warnCount++;
      });
    }
  }

  divider();
  if (totalIssues === 0) {
    success('检查通过，没有发现问题');
  } else {
    const parts = [];
    if (errorCount > 0) parts.push(`${errorCount} 个错误`);
    if (warnCount > 0) parts.push(`${warnCount} 个警告`);
    warn(`发现 ${totalIssues} 个问题 (${parts.join(', ')})`);
  }
}

module.exports = { run };
