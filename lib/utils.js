/**
 * CLI 共享工具模块
 * 提供颜色输出、文件操作、路径解析等通用功能
 */

const fs = require('fs');
const path = require('path');

// ── ANSI 终端颜色 ────────────────────────────────────────
const colors = {
  reset: '\x1b[0m',
  bold: '\x1b[1m',
  dim: '\x1b[2m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m',
  white: '\x1b[37m',
  gray: '\x1b[90m',
};

/**
 * 格式化输出函数
 */
function log(msg) {
  console.log(msg);
}

function success(msg) {
  console.log(`${colors.green}${colors.bold}✓${colors.reset} ${msg}`);
}

function error(msg) {
  console.error(`${colors.red}${colors.bold}✗${colors.reset} ${colors.red}${msg}${colors.reset}`);
}

function warn(msg) {
  console.warn(`${colors.yellow}${colors.bold}⚠${colors.reset} ${colors.yellow}${msg}${colors.reset}`);
}

function info(msg) {
  console.log(`${colors.blue}${colors.bold}ℹ${colors.reset} ${msg}`);
}

function title(msg) {
  console.log(`\n${colors.bold}${colors.cyan}${msg}${colors.reset}\n`);
}

function step(current, total, msg) {
  console.log(`${colors.cyan}[${current}/${total}]${colors.reset} ${msg}`);
}

function divider() {
  console.log(colors.gray + '─'.repeat(50) + colors.reset);
}

/**
 * 获取项目根目录（CLAUDE.md 所在目录）
 */
function getProjectRoot() {
  return process.cwd();
}

/**
 * 安全创建目录（递归，已存在则跳过）
 */
function ensureDir(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
    return 'created';
  }
  return 'exists';
}

/**
 * 安全写文件（目录不存在则自动创建）
 */
function writeFile(filePath, content) {
  ensureDir(path.dirname(filePath));
  fs.writeFileSync(filePath, content, 'utf-8');
}

/**
 * 读取 JSON 文件，不存在返回 null
 */
function readJSON(filePath) {
  try {
    return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
  } catch {
    return null;
  }
}

/**
 * 写入 JSON 文件
 */
function writeJSON(filePath, data) {
  writeFile(filePath, JSON.stringify(data, null, 2) + '\n');
}

/**
 * 列出目录中所有文件（递归可选）
 */
function listFiles(dirPath, recursive = false) {
  const result = [];
  if (!fs.existsSync(dirPath)) return result;

  const entries = fs.readdirSync(dirPath, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dirPath, entry.name);
    if (entry.isDirectory() && recursive) {
      result.push(...listFiles(fullPath, true));
    } else if (entry.isFile()) {
      result.push(fullPath);
    }
  }
  return result;
}

/**
 * 校验目录结构是否存在
 */
function checkDirs(root, requiredDirs) {
  const missing = [];
  for (const dir of requiredDirs) {
    const fullPath = path.join(root, dir);
    if (!fs.existsSync(fullPath)) {
      missing.push(dir);
    }
  }
  return missing;
}

module.exports = {
  colors,
  log,
  success,
  error,
  warn,
  info,
  title,
  step,
  divider,
  getProjectRoot,
  ensureDir,
  writeFile,
  readJSON,
  writeJSON,
  listFiles,
  checkDirs,
};
