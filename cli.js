#!/usr/bin/env node
/* ================================================================
 *  cli.js — EH-EasyHtml · 命令行快捷入口
 *
 *  用法：
 *    node cli.js <command> [options]
 *    npm run <command>
 *
 *  命令：
 *    init      初始化项目模板（创建目录 + 状态文件）
 *    page      新建标准 HTML 页面
 *    comp      生成公共 CSS / JS 组件
 *    lint      代码规范检查
 *    dev       启动本地预览服务
 *    build     资源压缩 / 项目打包
 *    check     目录结构校验
 *
 *  通用选项：
 *    --help,    -h    显示帮助信息
 *    --version, -v    显示版本号
 * ================================================================ */

const path = require('path');

// ── 命令注册表 ──────────────────────────────────────────────
const COMMANDS = {
  init: {
    desc: '初始化项目模板（创建目录 + 状态文件）',
    usage: 'node cli.js init [--name 项目名]',
    aliases: ['i', 'setup'],
    module: './lib/commands/init',
  },
  page: {
    desc: '新建标准 HTML 页面',
    usage: 'node cli.js page [--name 页面名] [--type standard|form]',
    aliases: ['p', 'new'],
    module: './lib/commands/page',
  },
  comp: {
    desc: '生成公共 CSS / JS 组件',
    usage: 'node cli.js comp [--pick 组件名] [--list]',
    aliases: ['c', 'component'],
    module: './lib/commands/comp',
  },
  lint: {
    desc: '代码规范检查（HTML/CSS/JS）',
    usage: 'node cli.js lint [--dir 目录] [--file 文件]',
    aliases: ['l', 'checkstyle'],
    module: './lib/commands/lint',
  },
  dev: {
    desc: '启动本地预览服务',
    usage: 'node cli.js dev [--port 3000] [--dir layout] [--open]',
    aliases: ['d', 'serve', 'server'],
    module: './lib/commands/dev',
  },
  build: {
    desc: '资源压缩 / 项目打包',
    usage: 'node cli.js build [--dir output] [--no-minify]',
    aliases: ['b', 'pack', 'dist'],
    module: './lib/commands/build',
  },
  check: {
    desc: '目录结构校验',
    usage: 'node cli.js check [--fix]',
    aliases: ['chk', 'verify', 'validate'],
    module: './lib/commands/check',
  },
};

// ── 帮助信息 ──────────────────────────────────────────────
const BANNER = `
  ╔══════════════════════════════════════════════════╗
  ║       EH-EasyHtml · CLI 快捷接口                 ║
  ╚══════════════════════════════════════════════════╝`;

function showHelp(cmdName = null) {
  // 显示单个命令的详细帮助
  if (cmdName && COMMANDS[cmdName]) {
    const cmd = COMMANDS[cmdName];
    console.log(`
  📖 ${cmdName} — ${cmd.desc}

  用法:
    ${cmd.usage}

  别名:
    ${cmd.aliases.join(', ')}

  快捷方式:
    npm run ${cmdName}
`);
    return;
  }

  // 总览帮助
  console.log(BANNER);
  console.log(`
  用法: node cli.js <command> [options]
        npm run <command>

  命令列表:`);

  const maxLen = Math.max(...Object.keys(COMMANDS).map(k => k.length));
  for (const [name, cmd] of Object.entries(COMMANDS)) {
    const aliases = cmd.aliases.length > 0 ? ` (${cmd.aliases.join(', ')})` : '';
    console.log(`    ${name.padEnd(maxLen + 2)} ${cmd.desc}${aliases}`);
  }

  console.log(`
  通用选项:
    --help,    -h    显示帮助  node cli.js --help [command]
    --version, -v    显示版本

  使用示例:
    npm run init                          # 初始化项目
    npm run page -- --name about          # 新建 about.html
    npm run comp -- --list                # 列出可用组件
    npm run lint -- --dir layout          # 检查 layout/ 目录
    npm run dev -- --port 8080 --open     # 启动预览并打开浏览器
    npm run build -- --dir output         # 打包 output/ 到 dist/
    npm run check -- --fix                # 校验并修复目录

  提示: npm run 传参需要加 -- 分隔符，直接 node cli.js 不需要
    npm run page -- --name about   ← 正确
    node cli.js page --name about  ← 正确
`);
}

// ── 参数解析 ──────────────────────────────────────────────
function parseArgs(argv) {
  const result = {
    command: null,
    args: {},
  };

  let i = 2; // 跳过 node 和 cli.js
  while (i < argv.length) {
    const arg = argv[i];

    // 帮助 / 版本
    if (arg === '--help' || arg === '-h') {
      result.showHelp = true;
      // 下一个参数可能是命令名
      if (argv[i + 1] && COMMANDS[argv[i + 1]]) {
        result.helpCommand = argv[i + 1];
        i++;
      }
      i++;
      continue;
    }

    if (arg === '--version' || arg === '-v') {
      result.showVersion = true;
      i++;
      continue;
    }

    // 确定命令
    if (!result.command) {
      // 先尝试精确匹配
      if (COMMANDS[arg]) {
        result.command = arg;
        i++;
        continue;
      }
      // 再尝试别名匹配
      let found = false;
      for (const [name, cmd] of Object.entries(COMMANDS)) {
        if (cmd.aliases.includes(arg)) {
          result.command = name;
          found = true;
          break;
        }
      }
      if (found) { i++; continue; }

      // 未知参数（可能是不带命令的裸 --flag）
      // 回退：没有识别到命令
    }

    // 解析选项
    if (arg.startsWith('--')) {
      const key = arg.slice(2);
      const next = argv[i + 1];

      // 布尔标志
      if (key === 'fix' || key === 'open' || key === 'list' || key === 'no-minify' || key === 'multi') {
        result.args[camelCase(key)] = true;
        i++;
      }
      // 键值对
      else if (next && !next.startsWith('-')) {
        result.args[camelCase(key)] = next;
        i += 2;
      } else {
        result.args[camelCase(key)] = true;
        i++;
      }
    } else if (arg.startsWith('-')) {
      // 短选项
      const key = arg.slice(1);
      const next = argv[i + 1];

      if (key === 'h') {
        result.showHelp = true;
        i++;
      } else if (key === 'v') {
        result.showVersion = true;
        i++;
      } else if (next && !next.startsWith('-')) {
        result.args[camelCase(key)] = next;
        i += 2;
      } else {
        result.args[camelCase(key)] = true;
        i++;
      }
    } else {
      i++;
    }
  }

  return result;
}

function camelCase(str) {
  return str.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
}

// ── 主入口 ─────────────────────────────────────────────────
function main() {
  const parsed = parseArgs(process.argv);

  // 显示版本
  if (parsed.showVersion) {
    const pkg = require('./package.json');
    console.log(`v${pkg.version}`);
    process.exit(0);
  }

  // 显示帮助
  if (parsed.showHelp) {
    showHelp(parsed.helpCommand || null);
    process.exit(0);
  }

  // 无命令 → 帮助
  if (!parsed.command) {
    showHelp();
    process.exit(0);
  }

  // 查找命令
  let cmdName = parsed.command;
  let aliasUsed = false;

  if (!COMMANDS[cmdName]) {
    // 尝试别名
    let found = false;
    for (const [name, cmd] of Object.entries(COMMANDS)) {
      if (cmd.aliases.includes(cmdName)) {
        cmdName = name;
        found = true;
        break;
      }
    }
    if (!found) {
      console.error(`\n  未知命令: ${cmdName}\n  运行 node cli.js --help 查看可用命令\n`);
      process.exit(1);
    }
  }

  // 加载并执行命令模块
  const cmd = COMMANDS[cmdName];
  try {
    const mod = require(cmd.module);
    mod.run(parsed.args);
  } catch (err) {
    if (err.code === 'MODULE_NOT_FOUND') {
      console.error(`\n  命令模块未找到: ${cmd.module}`);
      console.error(`  请确认文件存在: lib/commands/${cmdName}.js\n`);
    } else {
      console.error(`\n  执行失败: ${err.message}\n`);
      if (process.env.DEBUG) {
        console.error(err.stack);
      }
    }
    process.exit(1);
  }
}

// ── 启动 ──────────────────────────────────────────────────
main();
