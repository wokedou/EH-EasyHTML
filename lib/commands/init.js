/**
 * init — 初始化项目模板
 *
 * 创建标准目录结构：
 *   content/  reference/  prompt/  layout/archive/  output/  memory/
 * 并生成 .site-state.json 状态文件。
 *
 * 用法：
 *   node cli.js init               在当前目录初始化
 *   node cli.js init --name 项目名  指定项目名称
 */

const path = require('path');
const { success, error, info, title, step, divider,
        getProjectRoot, ensureDir, writeJSON, readJSON } = require('../utils');

// ── 标准目录结构 ──────────────────────────────────────────
const STANDARD_DIRS = [
  'content',
  'reference',
  'prompt',
  'layout/archive',
  'output',
  'memory',
];

// ── 初始状态文件模板 ──────────────────────────────────────
function createState(projectName = '') {
  const today = new Date().toISOString().slice(0, 10);
  return {
    version: '1.0',
    created: today,
    currentStep: 'require',
    steps: {
      init: true,
      require: false,
      prompt: false,
      layout: false,
      iterate: false,
      fill: false,
      archive: false,
    },
    projectName,
    promptFile: '',
    layoutVersion: 0,
    roundCount: 0,
    previousRound: '',
  };
}

// ── 执行初始化 ────────────────────────────────────────────
function run(args = {}) {
  const root = getProjectRoot();
  const projectName = args.name || args.n || '';

  title('项目初始化');

  // 检查是否已初始化
  const existingState = readJSON(path.join(root, '.site-state.json'));
  if (existingState && existingState.steps && existingState.steps.init) {
    info('项目已初始化过，将重置为初始状态');
    if (projectName) {
      existingState.projectName = projectName;
    }
    existingState.currentStep = 'require';
    Object.keys(existingState.steps).forEach(k => {
      existingState.steps[k] = k === 'init';
    });
    existingState.roundCount = (existingState.roundCount || 0) + 1;
    existingState.layoutVersion = 0;
    writeJSON(path.join(root, '.site-state.json'), existingState);
    success('.site-state.json 已重置');
  } else {
    // 创建目录
    let idx = 0;
    for (const dir of STANDARD_DIRS) {
      idx++;
      step(idx, STANDARD_DIRS.length, `创建目录: ${dir}/`);
      const result = ensureDir(path.join(root, dir));
      if (result === 'created') {
        console.log(`      ${' '.repeat(dir.length)}  (新建)`);
      } else {
        console.log(`      ${' '.repeat(dir.length)}  (已存在)`);
      }
    }

    // 写入初始状态文件
    idx++;
    step(idx, STANDARD_DIRS.length + 1, '写入 .site-state.json');
    writeJSON(path.join(root, '.site-state.json'), createState(projectName));
  }

  divider();
  success('项目初始化完成');
  console.log('');
  info('目录结构：');
  console.log('   content/     ← 客户素材');
  console.log('   reference/   ← 参考图 + 需求文档');
  console.log('   prompt/      ← 提示词');
  console.log('   layout/      ← HTML 框架 (archive/ 存放历史)');
  console.log('   output/      ← 最终网站');
  console.log('   memory/      ← 工作归档');
  console.log('');
  info('下一步：npm run page  或直接与 AI 协作进入需求沟通');
}

module.exports = { run };
