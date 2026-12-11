/**
 * 发布到 GitHub Pages
 * 运行：npm run deploy
 * 流程：构建 → 将 dist/ 提交到 gh-pages 分支 → 推送（Pages 已启用时即自动生效）
 */
import { execSync } from 'node:child_process';
import { rmSync, cpSync } from 'node:fs';

const run = (cmd) => {
  console.log('> ' + cmd);
  execSync(cmd, { stdio: 'inherit' });
};

run('npm run build');

const tmp = '.gh-pages-tmp';
rmSync(tmp, { recursive: true, force: true });
try {
  run(`git worktree add ${tmp} gh-pages`);
} catch {
  run(`git worktree add -b gh-pages ${tmp}`);
}
try {
  run(`git -C ${tmp} rm -rf .`); // 清空旧部署内容（新分支无文件时忽略报错）
} catch {
  /* 新分支为空，无需清理 */
}
cpSync('dist', tmp, { recursive: true });
run(`git -C ${tmp} add -f -A`); // dist 在 .gitignore 中，需强制添加
run(`git -C ${tmp} commit -m "deploy" --allow-empty`);
run(`git -C ${tmp} push origin gh-pages --force`);
run(`git worktree remove ${tmp} --force`);
console.log('✅ 已发布到 gh-pages 分支，稍后即可在线上地址看到更新');
