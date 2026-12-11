import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import dns from 'node:dns/promises';
import fs from 'node:fs';
import path from 'node:path';

/** 反馈邮件配置：收件地址只存在于服务器端，不会出现在前端代码中 */
const FEEDBACK_TO = 'jiajun_liu33@163.com';
const KEY_FILE = 'feedback-smtp.key'; // 163 邮箱授权码（不入库，需手动配置）
const SMTP_HOSTNAME = 'smtp.163.com';

/** 163 SMTP 服务器 IP 缓存：优先 IPv4 直连，规避本机 IPv6 路由不可达时 nodemailer 优先尝试 IPv6 导致连接失败的问题 */
let smtpHostCache: string | null = null;
async function resolveSmtpHost(): Promise<string> {
  if (!smtpHostCache) {
    try {
      const addrs = await dns.resolve4(SMTP_HOSTNAME);
      if (addrs.length) smtpHostCache = addrs[0];
    } catch {
      /* 解析失败则回退为域名 */
    }
  }
  return smtpHostCache || SMTP_HOSTNAME;
}

function loadSmtpKey(): string {
  try {
    return fs.readFileSync(path.resolve(__dirname, KEY_FILE), 'utf8').trim();
  } catch {
    return '';
  }
}

/** 开发服务器中间件：接收前端反馈并转发邮件 */
function feedbackPlugin(): Plugin {
  return {
    name: 'feedback-email',
    configureServer(server) {
      server.middlewares.use('/api/feedback', (req, res) => {
        if (req.method !== 'POST') {
          res.statusCode = 405;
          res.end();
          return;
        }
        let body = '';
        req.on('data', (c) => (body += c));
        req.on('end', async () => {
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          try {
            const { type, text, year, page } = JSON.parse(body || '{}');
            const code = loadSmtpKey();
            if (!code) {
              res.statusCode = 503;
              res.end(JSON.stringify({ ok: false, msg: '邮件服务尚未配置，请站长检查服务器设置。' }));
              return;
            }
            const nodemailer = (await import('nodemailer')).default;
            const transporter = nodemailer.createTransport({
              host: await resolveSmtpHost(),
              port: 465,
              secure: true,
              tls: { servername: SMTP_HOSTNAME }, // host 为 IP 时手动指定 SNI
              auth: { user: FEEDBACK_TO, pass: code },
            });
            await transporter.sendMail({
              from: FEEDBACK_TO,
              to: FEEDBACK_TO,
              subject: `【诗歌时空志】${type || '反馈'}`,
              text: `${text || '（未填写具体内容）'}\n\n—— 环境信息 ——\n当前年份：${year || '?'}年\n页面：${page || '?'}\n时间：${new Date().toLocaleString('zh-CN')}`,
            });
            res.end(JSON.stringify({ ok: true }));
          } catch (e) {
            console.error('[feedback] 发送失败:', e);
            res.statusCode = 500;
            res.end(JSON.stringify({ ok: false, msg: '发送失败，请稍后再试。' }));
          }
        });
      });
    },
  };
}

// 相对路径构建，便于任意静态服务器部署
export default defineConfig({
  plugins: [react(), feedbackPlugin()],
  base: './',
  build: {
    outDir: 'dist',
    chunkSizeWarningLimit: 1600,
  },
  server: {
    port: 5173,
    open: false,
    watch: {
      // 忽略图片编辑软件产生的临时文件（如 xxx.jpg.~tmp），避免监视器崩溃
      ignored: ['**/*.~tmp', '**/*.tmp', '**/~$*'],
    },
  },
});
