/**
 * check — 目录结构校验
 *
 * 检查项目目录结构是否完整，报告：
 *   - 缺失的必要目录
 *   - 关键文件是否存在
 *   - 状态文件健康度
 *   - 各目录文件统计
 *
 * 用法：
 *   node cli.js check              校验当前项目结构
 *   node cli.js check --fix         自动补全缺失的目录
 */

const path = require('path');
const fs = require('fs');
const { success, error, warn, info, title, step, divider,
        getProjectRoot, ensureDir, readJSON } = require('../utils');

// ── 项目结构定义 ──────────────────────────────────────────
const REQUIRED_DIRS = [
  'content',
  'reference',
  'prompt',
  'layout',
  'layout/archive',
  'output',
  'memory',
  'builder',
  'builder/steps',
  'builder/spec',
  '.claude',
  '.claude/skills',
];

const KEY_FILES = [
  { path: 'CLAUDE.md', desc: '项目入口说明' },
  { path: '.site-state.json', desc: '流程状态追踪' },
  { path: 'builder/workflow.md', desc: '流程定义' },
  { path: 'builder/spec/constraints.md', desc: '约束规范' },
  { path: 'builder/state-schema.json', desc: '状态文件 schema' },
  { path: 'package.json', desc: 'CLI 配置' },
  { path: 'cli.js', desc: 'CLI 入口' },
];

const SKILL_FILES = [
  'site-init',
  'site-require',
  'site-prompt',
  'site-layout',
  'site-iterate',
  'site-fill',
  'site-archive',
];

// ── 统计目录 ──────────────────────────────────────────────
function countFiles(dirPath) {
  let files = 0;
  let dirs = 0;
  if (!fs.existsSync(dirPath)) return { files: 0, dirs: 0 };

  const stack = [dirPath];
  while (stack.length > 0) {
    const current = stack.pop();
    const entries = fs.readdirSync(current, { withFileTypes: true });
    for (const entry of entries) {
      const full = path.join(current, entry.name);
      if (entry.isDirectory()) {
        dirs++;
        stack.push(full);
      } else {
        files++;
      }
    }
  }
  return { files, dirs };
}

// ── 执行 ──────────────────────────────────────────────────
function run(args = {}) {
  const root = getProjectRoot();
  const doFix = args.fix || false;

  title('目录结构校验');

  // ── 检查必要目录 ──
  const missingDirs = [];
  const existingDirs = [];

  for (const dir of REQUIRED_DIRS) {
    const fullPath = path.join(root, dir);
    if (fs.existsSync(fullPath)) {
      existingDirs.push(dir);
    } else {
      missingDirs.push(dir);
    }
  }

  if (missingDirs.length > 0) {
    warn(`缺少 ${missingDirs.length} 个目录：`);
    missingDirs.forEach(d => console.log(`  - ${d}/`));

    if (doFix) {
      console.log('');
      info('自动补全缺失目录...');
      missingDirs.forEach(d => ensureDir(path.join(root, d)));
      success('已补全');
    } else {
      info('使用 --fix 自动补全缺失目录');
    }
  } else {
    success('所有目录完整');
  }

  // ── 检查关键文件 ──
  console.log('');
  const missingFiles = [];
  for (const file of KEY_FILES) {
    const fullPath = path.join(root, file.path);
    const exists = fs.existsSync(fullPath);
    const icon = exists ? '✅' : '❌';
    console.log(`  ${icon}  ${file.path.padEnd(38)} ${file.desc}`);
    if (!exists) missingFiles.push(file);
  }

  // ── 检查 Skill 文件 ──
  console.log('');
  for (const skill of SKILL_FILES) {
    const skillPath = path.join(root, '.claude', 'skills', skill, 'SKILL.md');
    const exists = fs.existsSync(skillPath);
    const icon = exists ? '✅' : '❌';
    console.log(`  ${icon}  .claude/skills/${skill}/SKILL.md`);
    if (!exists) missingFiles.push({ path: skillPath, desc: `Skill: ${skill}` });
  }

  // ── 检查状态文件 ──
  console.log('');
  const state = readJSON(path.join(root, '.site-state.json'));
  if (state) {
    const stepOrder = ['init', 'require', 'prompt', 'layout', 'iterate', 'fill', 'archive'];
    const completed = stepOrder.filter(s => state.steps && state.steps[s]);
    const current = state.currentStep || '?';

    const progressBar = stepOrder.map(s => {
      if (state.steps && state.steps[s]) return '█';
      if (s === current) return '▐';
      return '░';
    }).join('');

    console.log(`  📍 进度: ${progressBar}  (${completed.length}/7)`);
    console.log(`  📍 当前: ${current}`);
    console.log(`  📍 项目: ${state.projectName || '(未命名)'}`);
    console.log(`  📍 排版版本: v${state.layoutVersion || 0}`);
    console.log(`  📍 完成轮次: ${state.roundCount || 0}`);
  } else {
    warn('.site-state.json 不存在，项目可能未初始化');
    info('运行 npm run init 初始化项目');
  }

  // ── 目录内容统计 ──
  console.log('');
  const contentDirs = ['content', 'reference', 'prompt', 'layout', 'output', 'memory'];
  for (const dir of contentDirs) {
    const fullPath = path.join(root, dir);
    const { files, dirs } = countFiles(fullPath);
    const fileStr = files > 0 ? `${files} 文件` : '空';
    const dirStr = dirs > 0 ? `${dirs} 子目录` : '';
    const detail = [fileStr, dirStr].filter(Boolean).join(', ');
    console.log(`  📁 ${dir.padEnd(14)} ${detail}`);
  }

  // ── 总结 ──
  divider();
  const totalProblems = missingDirs.length + missingFiles.length;

  if (totalProblems === 0) {
    success('项目结构完整，一切正常');
  } else {
    warn(`发现 ${totalProblems} 个问题: ${missingDirs.length} 个缺失目录, ${missingFiles.length} 个缺失文件`);
    if (!doFix && missingDirs.length > 0) {
      info('运行 npm run check -- --fix 自动修复目录问题');
    }
  }
}

module.exports = { run };
