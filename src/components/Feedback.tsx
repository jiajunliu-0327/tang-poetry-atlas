import { useState } from 'react';

interface Props {
  year: number;
  onClose: () => void;
}

const CREDIT = '刘家骏 与 DeepSeek-V4-Pro 合作创作';

/** 静态部署环境下的表单服务（可选）：在 formspree.io 创建表单后填入形如 https://formspree.io/f/xxxx 的地址，线上反馈即可生效 */
const FORMSPREE_ENDPOINT = '';

/** 反馈通道：开发模式经服务器转发邮件；线上部署走表单服务或给出友好提示 */
export function Feedback({ year, onClose }: Props) {
  const [type, setType] = useState('问题反馈');
  const [text, setText] = useState('');
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const send = async () => {
    setSending(true);
    setError('');
    const payload = {
      type,
      text: text.trim() || '（未填写具体内容）',
      year,
      page: location.href,
    };
    if (import.meta.env.PROD && !FORMSPREE_ENDPOINT) {
      setError('线上环境暂未配置反馈通道，感谢支持！');
      setSending(false);
      return;
    }
    try {
      const r = await fetch(import.meta.env.PROD ? FORMSPREE_ENDPOINT : '/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });
      const j = await r.json().catch(() => ({ ok: false, msg: '发送失败' }));
      if (r.ok || j.ok) {
        setSent(true);
      } else {
        setError(j.msg || '发送失败，请稍后再试。');
      }
    } catch {
      setError('发送失败，请稍后再试。');
    }
    setSending(false);
  };

  return (
    <div className="feedback-mask" onClick={onClose}>
      <div className="feedback-card" onClick={(e) => e.stopPropagation()}>
        <div className="feedback-h">
          <b>反馈与建议</b>
          <button className="x" onClick={onClose}>×</button>
        </div>
        {sent ? (
          <div className="feedback-done">已发送 ✓ 感谢您的反馈！</div>
        ) : (
          <>
            <div className="feedback-types">
              {['问题反馈', '意见与建议', '灵感与巧思'].map((t) => (
                <button key={t} className={type === t ? 'chip on' : 'chip'} onClick={() => setType(t)}>
                  {t}
                </button>
              ))}
            </div>
            <textarea
              className="feedback-text"
              placeholder="写下您遇到的 bug、意见或灵机一动的巧思……"
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
            <div className="feedback-actions">
              <button className="btn btn-primary" onClick={send} disabled={sending}>
                {sending ? '发送中…' : '发送'}
              </button>
              {error && <span className="feedback-error">{error}</span>}
            </div>
          </>
        )}
        <div className="feedback-credit">{CREDIT}</div>
      </div>
    </div>
  );
}

export { CREDIT };
