import { useEffect, useMemo, useRef, useState } from 'react';
import { avatarImg } from './data/avatar';
import { defaultProjects } from './data/siteProjects';
import curated from './data/curated.json';
import { toolbox } from './data/toolbox';
import { githubTools } from './data/githubTools';
import { downloads, officialRepos, DOWNLOAD_BASE } from './data/downloads';
import contacts from './data/contacts.json';

const SITES = [
  { emoji: '📝', name: '提示词聚合站', url: 'https://prompt.lyyhome.cv/', domain: 'prompt.lyyhome.cv', desc: '37,511 条做图 / 做视频 / 文字提示词，每条带效果图，每日更新。' },
  { emoji: '🧍', name: 'AI 角色参考 Pose', url: 'https://pose.lyyhome.cv/', domain: 'pose.lyyhome.cv', desc: '1,000 角色卡 · 1,439 姿势 · 3,224 服装，带站内生图与 MCP 调用。' },
  { emoji: '📷', name: '随拍姿势', url: 'https://suipai.lyyhome.cv/', domain: 'suipai.lyyhome.cv', desc: '拍照姿势参考，相机按场景选姿、线稿跟着调整。网页版免安装，安卓版可离线跟拍。' },
  { emoji: '🔥', name: '懒大王爆款实验室', url: 'https://topic.lyyhome.cv/', domain: 'topic.lyyhome.cv', desc: '找对标、拆爆款、出选题、自动封面，谁打开都能用。' },
  { emoji: '🎬', name: '苍柏影院', url: 'https://weiyi.indevs.in/', domain: 'weiyi.indevs.in', desc: '在线影视站。' },
  { emoji: '🧭', name: '唯影导航', url: 'https://nav.weiyi.indevs.in/', domain: 'nav.weiyi.indevs.in', desc: '143 个影视平台聚合导航。' },
  { emoji: '🎄', name: '星愿圣诞树', url: 'https://tree.lyyhome.cv/', domain: 'tree.lyyhome.cv', desc: '手势粒子互动圣诞树。' },
  { emoji: '🎨', name: 'PS 素材库', url: 'https://ps.lyyhome.cv/', domain: 'ps.lyyhome.cv', desc: '615 条设计素材索引。' },
  { emoji: '🍎', name: '苹果共享 ID', url: 'https://id.qianyuwing.com/', domain: 'id.qianyuwing.com', desc: 'Apple ID 共享账号查询。' },
  { emoji: '🎵', name: '无损音乐', url: 'https://flac.music.hi.cn/', domain: 'flac.music.hi.cn', desc: '无损音乐下载站。' },
];

const SIDEBAR_SITES = [
  { emoji: '🏪', name: 'AI 代充小店', url: 'https://999.lsrai.shop/', domain: '999.lsrai.shop', desc: '' },
  ...SITES.filter((x) => x.domain !== 'weiyi.indevs.in' && x.domain !== 'tree.lyyhome.cv').slice(0, 5),
];
type Section = 'home' | 'embed' | 'projects' | 'toolbox' | 'github' | 'downloads' | 'music' | 'guestbook' | 'trash';
const NAV: { id: Section; emoji: string; label: string }[] = [
  { id: 'home', emoji: '🏠', label: '首页' },
  { id: 'projects', emoji: '📂', label: '作品' },
  { id: 'toolbox', emoji: '🧰', label: '工具箱' },
  { id: 'github', emoji: '⭐', label: 'GitHub 收藏' },
  { id: 'downloads', emoji: '📥', label: '下载中心' },
  { id: 'music', emoji: '🎵', label: '音乐' },
  { id: 'guestbook', emoji: '💬', label: '留言板' },
];

const CSS = `
.docs{--bg:transparent;--side:rgba(255,255,255,.45);--text:#221d33;--muted:#5b5470;--faint:#8a82a3;--line:rgba(255,255,255,.65);--hover:rgba(255,255,255,.55);--accent:#6d28d9;--card:rgba(255,255,255,.6)}
.docs.dark{--bg:transparent;--side:rgba(20,18,36,.5);--text:#f0eef8;--muted:#b6b0cc;--faint:#7e7699;--line:rgba(255,255,255,.14);--hover:rgba(255,255,255,.1);--accent:#c4b5fd;--card:rgba(255,255,255,.08)}
.docs{font-family:system-ui,-apple-system,'PingFang SC','Microsoft YaHei',sans-serif;color:var(--text);min-height:100vh;background:linear-gradient(130deg,#fde8f1,#e3ecff 45%,#e2f7ec);background-attachment:fixed}
.docs.dark{background:linear-gradient(130deg,#1b1030,#101a33 50%,#0c2420);background-attachment:fixed}
.docs aside{backdrop-filter:blur(22px) saturate(1.5);-webkit-backdrop-filter:blur(22px) saturate(1.5)}
.docs main{background:rgba(255,255,255,.38);backdrop-filter:blur(22px) saturate(1.5);-webkit-backdrop-filter:blur(22px) saturate(1.5)}
.docs.dark main{background:rgba(16,14,30,.42)}
.docs .row{border:1px solid transparent}
.docs a.row:hover{border-color:var(--line);box-shadow:0 10px 28px rgba(90,70,160,.12)}
.docs .topbar{backdrop-filter:blur(22px) saturate(1.5);-webkit-backdrop-filter:blur(22px) saturate(1.5);background:rgba(255,255,255,.45)}
.docs.dark .topbar{background:rgba(20,18,36,.5)}
.docs a{color:inherit;text-decoration:none}
.docs .layout{display:flex;max-width:1280px;margin:0 auto}
.docs aside{width:264px;flex-shrink:0;border-right:1px solid var(--line);background:var(--side);padding:30px 18px;position:sticky;top:0;height:100vh;overflow-y:auto}
.docs main{flex:1;min-width:0;padding:46px 58px 90px}
.docs .navitem{display:flex;gap:10px;align-items:center;padding:9px 12px;border-radius:9px;color:var(--muted);cursor:pointer;font-size:15px;margin:2px 0}
.docs .navitem:hover{background:var(--hover);color:var(--text)}
.docs .navitem.on{background:var(--hover);color:var(--text);font-weight:700}
.docs h3.sec{font-size:12px;letter-spacing:2px;color:var(--faint);margin:24px 12px 8px;font-weight:600}
.docs .row{display:flex;gap:16px;padding:19px 6px;border-bottom:1px solid var(--line);align-items:flex-start;border-radius:8px}
.docs a.row:hover{background:var(--hover)}
.docs .row .e{font-size:30px;line-height:1.2}
.docs .row b{font-size:18px}
.docs .row .dom{color:var(--accent);font-size:13px;margin-left:8px}
.docs .row p{color:var(--muted);margin:5px 0 0;line-height:1.65;font-size:14.5px}
.docs .tag{display:inline-block;background:var(--hover);color:var(--muted);font-size:12px;padding:2px 9px;border-radius:99px;margin:6px 6px 0 0}
.docs input,.docs textarea{background:var(--card);color:var(--text);border:1px solid var(--line);border-radius:10px;padding:10px 14px;font-size:14.5px;outline:none;width:100%;box-sizing:border-box;font-family:inherit}
.docs input:focus,.docs textarea:focus{border-color:var(--accent)}
.docs .btn{background:var(--text);color:var(--bg);border:none;border-radius:10px;padding:11px 22px;font-weight:700;cursor:pointer;font-size:14.5px}
.docs .btn:disabled{opacity:.4;cursor:default}
.docs .topbar{display:none}
@media(max-width:860px){
 .docs .layout{flex-direction:column}
 .docs aside{display:none}
 .docs main{padding:22px 20px 70px}
 .docs .topbar{display:block;position:sticky;top:0;background:var(--bg);z-index:10;border-bottom:1px solid var(--line);padding:14px 20px 10px}
 .docs .tabs{display:flex;gap:8px;overflow-x:auto;padding:12px 0 4px;scrollbar-width:none}
 .docs .tab{flex-shrink:0;padding:7px 14px;border-radius:99px;background:var(--hover);color:var(--muted);font-size:14px;cursor:pointer}
 .docs .tab.on{background:var(--text);color:var(--bg);font-weight:700}
}
`;

function SiteRow({ s }: { s: (typeof SITES)[number] }) {
  return (
    <a className="row" href={s.url} target="_blank" rel="noreferrer">
      <span className="e">{s.emoji}</span>
      <div>
        <b>{s.name}</b>
        <span className="dom">{s.domain} ↗</span>
        <p>{s.desc}</p>
      </div>
    </a>
  );
}

type Track = { title: string; file: string };
function Music() {
  const [tracks, setTracks] = useState<Track[]>([]);
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const ref = useRef<HTMLAudioElement | null>(null);
  useEffect(() => {
    fetch('/music.json').then((r) => r.json()).then((d) => Array.isArray(d) && setTracks(d)).catch(() => {});
  }, []);
  if (!tracks.length) return <p style={{ color: 'var(--muted)' }}>歌单空着，等站长上传 🎧</p>;
  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 18, padding: '10px 0 22px' }}>
        <div style={{ width: 72, height: 72, borderRadius: '50%', background: 'var(--text)', color: 'var(--bg)', display: 'grid', placeItems: 'center', fontSize: 30, animation: playing ? 'spin 4s linear infinite' : 'none' }}>🎵</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <b style={{ fontSize: 19 }}>{tracks[idx]?.title}</b>
          <div style={{ color: 'var(--faint)', fontSize: 13, marginTop: 4 }}>{idx + 1} / {tracks.length}</div>
        </div>
        <button className="btn" onClick={() => { if (playing) ref.current?.pause(); else ref.current?.play().catch(() => {}); setPlaying(!playing); }}>
          {playing ? '⏸ 暂停' : '▶ 播放'}
        </button>
      </div>
      <audio ref={ref} src={tracks[idx]?.file} onEnded={() => setIdx((idx + 1) % tracks.length)} />
      {tracks.map((t, i) => (
        <div key={i} className="row" style={{ cursor: 'pointer' }} onClick={() => { setIdx(i); setTimeout(() => ref.current?.play().catch(() => {}), 50); setPlaying(true); }}>
          <span className="e" style={{ fontSize: 20 }}>{i === idx ? '🔊' : '🎧'}</span>
          <div><b style={{ fontSize: 16 }}>{t.title}</b></div>
        </div>
      ))}
      <style>{'@keyframes spin{to{transform:rotate(360deg)}}'}</style>
    </div>
  );
}

type GBMsg = { name: string; message: string; at: number };
function Guestbook() {
  const [msgs, setMsgs] = useState<GBMsg[]>([]);
  const [name, setName] = useState('');
  const [text, setText] = useState('');
  const [sending, setSending] = useState(false);
  const [hint, setHint] = useState('');
  const load = async () => {
    try {
      const r = await fetch('/api/guestbook');
      const d = await r.json();
      if (Array.isArray(d.messages)) setMsgs(d.messages);
    } catch { /* ignore */ }
  };
  useEffect(() => { load(); }, []);
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !text.trim() || sending) return;
    setSending(true); setHint('');
    try {
      const r = await fetch('/api/guestbook', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ name: name.trim(), message: text.trim() }) });
      const d = await r.json();
      if (r.ok) { setText(''); setHint('留言成功，已上墙！'); load(); }
      else setHint(d.error || '发送失败，稍后再试');
    } catch { setHint('网络开小差了，稍后再试'); }
    setSending(false);
  };
  return (
    <div>
      <form onSubmit={submit} style={{ display: 'grid', gap: 12, maxWidth: 560, marginBottom: 30 }}>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="你的昵称" maxLength={20} />
        <textarea value={text} onChange={(e) => setText(e.target.value)} placeholder="想对我说的话…" maxLength={200} rows={3} style={{ resize: 'none' }} />
        <div><button className="btn" type="submit" disabled={sending || !name.trim() || !text.trim()}>{sending ? '发送中…' : '上墙'}</button>
        {hint && <span style={{ marginLeft: 14, color: 'var(--muted)', fontSize: 14 }}>{hint}</span>}</div>
      </form>
      {msgs.length === 0 && <p style={{ color: 'var(--faint)' }}>还没有留言，来抢沙发吧</p>}
      {msgs.map((m, i) => (
        <div key={i} className="row">
          <span className="e" style={{ fontSize: 22 }}>💬</span>
          <div>
            <b style={{ fontSize: 16 }}>{m.name}</b>
            <span style={{ color: 'var(--faint)', fontSize: 12.5, marginLeft: 10 }}>{new Date(m.at).toLocaleString('zh-CN')}</span>
            <p>{m.message}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function DocsApp() {
  const [section, setSection] = useState<Section>(() => {
    const h = location.hash.replace('#', '') as Section;
    return NAV.some((n) => n.id === h) || h === 'trash' ? h : 'home';
  });
  const [dark, setDark] = useState(() => localStorage.getItem('yi-theme') === 'dark');
  const [query, setQuery] = useState('');
  const [embed, setEmbed] = useState(SIDEBAR_SITES[0]);
  const openEmbed = (site: (typeof SIDEBAR_SITES)[number]) => { setEmbed(site); setSection('embed'); window.scrollTo(0, 0); };
  useEffect(() => { localStorage.setItem('yi-theme', dark ? 'dark' : 'light'); }, [dark]);
  const go = (s: Section) => { setSection(s); location.hash = s; window.scrollTo(0, 0); };

  const ghTotal = useMemo(() => githubTools.reduce((a, c) => a + c.tools.length, 0), []);
  const hidden = useMemo(() => (curated as { name: string; hidden?: boolean }[]).filter((p) => p.hidden), []);
  const q = query.trim().toLowerCase();

  const head = (title: string, sub: string) => (
    <div style={{ marginBottom: 14 }}>
      <h1 style={{ fontSize: 40, margin: '0 0 8px', letterSpacing: -0.5 }}>{title}</h1>
      <p style={{ color: 'var(--muted)', lineHeight: 1.8, margin: 0, fontSize: 16 }}>{sub}</p>
    </div>
  );

  return (
    <div className={`docs${dark ? ' dark' : ''}`}>
      <style>{CSS + '@keyframes rise{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}.rise{animation:rise .6s cubic-bezier(.22,1,.36,1) both}'}</style>
      <div className="topbar">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <img src={avatarImg} alt="懒羊羊" style={{ width: 38, height: 38, borderRadius: '50%', objectFit: 'cover' }} />
          <b style={{ fontSize: 18 }}>懒羊羊</b>
          <span style={{ color: 'var(--faint)', fontSize: 13 }}>AI 产品建造者</span>
          <button onClick={() => setDark(!dark)} style={{ marginLeft: 'auto', background: 'none', border: 'none', fontSize: 19, cursor: 'pointer' }}>{dark ? '☀️' : '🌙'}</button>
        </div>
        <div className="tabs">
          {NAV.map((n) => (
            <span key={n.id} className={`tab${section === n.id ? ' on' : ''}`} onClick={() => go(n.id)}>{n.emoji} {n.label}</span>
          ))}
        </div>
      </div>
      <div className="layout">
        <aside>
          <div style={{ padding: '0 12px' }}>
            <img src={avatarImg} alt="懒羊羊" style={{ width: 64, height: 64, borderRadius: '50%', objectFit: 'cover' }} />
            <div style={{ fontSize: 21, fontWeight: 800, marginTop: 12 }}>懒羊羊</div>
            <div style={{ color: 'var(--faint)', fontSize: 13.5, marginTop: 3 }}>AI 产品建造者</div>
          </div>
          <h3 className="sec">目录</h3>
          {NAV.map((n) => (
            <div key={n.id} className={`navitem${section === n.id ? ' on' : ''}`} onClick={() => go(n.id)}>
              <span>{n.emoji}</span>{n.label}
              {n.id === 'github' && <span style={{ marginLeft: 'auto', color: 'var(--faint)', fontSize: 12.5 }}>{ghTotal}</span>}
            </div>
          ))}
          <h3 className="sec">站点直达</h3>
          {SIDEBAR_SITES.map((s) => (
            <div key={s.url} className={`navitem${section === 'embed' && embed.url === s.url ? ' on' : ''}`} onClick={() => openEmbed(s)}><span>{s.emoji}</span>{s.name}</div>
          ))}
          <h3 className="sec">联系</h3>
          {contacts.map((c) => (
            <a key={c.href} className="navitem" href={c.href} target="_blank" rel="noreferrer">
              <span>{c.label === 'X' ? '𝕏' : c.label === 'GitHub' ? '🐙' : c.label === 'Telegram' ? '✈️' : '💬'}</span>
              {c.label}<span style={{ marginLeft: 'auto', color: 'var(--faint)', fontSize: 12.5 }}>{c.value}</span>
            </a>
          ))}
          <div style={{ marginTop: 28, padding: '0 12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span className="navitem" style={{ padding: '4px 0', fontSize: 13, color: 'var(--faint)' }} onClick={() => go('trash')}>🗑️ 回收站</span>
            <button onClick={() => setDark(!dark)} style={{ background: 'none', border: '1px solid var(--line)', borderRadius: 99, padding: '5px 13px', cursor: 'pointer', color: 'var(--muted)', fontSize: 13 }}>{dark ? '☀️ 浅色' : '🌙 深色'}</button>
          </div>
        </aside>
        <main>
          {section === 'home' && (
            <>
              <div className="rise" style={{ background: '#111', color: '#f5f0e6', borderRadius: 26, padding: '44px 42px 36px', boxShadow: '0 24px 54px rgba(0,0,0,.28)' }}>
                <div style={{ color: '#ff5c1a', fontWeight: 800, letterSpacing: 3, fontSize: 13 }}>LAZY SHEEP · AI 产品建造者</div>
                <h1 style={{ fontSize: 'clamp(44px,7vw,76px)', lineHeight: 1.05, fontWeight: 900, margin: '14px 0' }}>懒羊羊<br />造了<span style={{ color: '#ff5c1a' }}>十一个站。</span></h1>
                <p style={{ opacity: 0.78, fontSize: 16.5, lineHeight: 1.75, maxWidth: 620 }}>持续建造、持续上线。在 X（@ailyy888）分享 AI 动态、免费资源与产品进展。下面是我造的站，全部免费，点开就能用。</p>
              </div>
              <a href="https://999.lsrai.shop/" target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: 20, margin: '24px 0 6px', padding: '24px 28px', borderRadius: 22, background: 'linear-gradient(120deg,#f59e0b,#ef4444 55%,#8b5cf6)', color: '#fff', boxShadow: '0 18px 40px rgba(239,68,68,.35)', flexWrap: 'wrap' }}>
                <span style={{ fontSize: 46 }}>🏪</span>
                <span style={{ flex: 1, minWidth: 220 }}>
                  <b style={{ fontSize: 24, display: 'block' }}>AI 代充小店</b>
                  <span style={{ opacity: 0.92, fontSize: 14.5 }}>ChatGPT / Gemini / X 会员代充与成品号 · 999.lsrai.shop</span>
                </span>
                <span style={{ background: '#fff', color: '#dc2626', fontWeight: 800, padding: '11px 24px', borderRadius: 99, fontSize: 15 }}>立即购买 →</span>
              </a>
              <div style={{ display: 'flex', gap: 34, margin: '22px 0 8px', flexWrap: 'wrap' }}>
                {[[`${SITES.length + 1}`, '在线站点'], [`${ghTotal}`, 'GitHub 收藏'], ['37,511', '提示词条目'], [`${defaultProjects.length}`, '公开作品']].map(([v, l]) => (
                  <div key={l}><div style={{ fontSize: 28, fontWeight: 800 }}>{v}</div><div style={{ color: 'var(--faint)', fontSize: 13, marginTop: 2 }}>{l}</div></div>
                ))}
              </div>
              {SITES.map((s, i) => <div key={s.url} className="rise" style={{ animationDelay: `${i * 70}ms` }}><SiteRow s={s} /></div>)}
            </>
          )}
          {section === 'embed' && (
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '16px 22px', borderRadius: 18, background: 'linear-gradient(120deg,#6366f1,#8b5cf6 55%,#ec4899)', color: '#fff', flexWrap: 'wrap', boxShadow: '0 14px 34px rgba(139,92,246,.35)' }}>
                <span style={{ fontSize: 30 }}>{embed.emoji}</span>
                <span style={{ flex: 1, minWidth: 180 }}>
                  <b style={{ fontSize: 20, display: 'block' }}>{embed.name}</b>
                  <span style={{ opacity: 0.9, fontSize: 13.5 }}>{embed.domain} · 正在站内预览</span>
                </span>
                <a href={embed.url} target="_blank" rel="noreferrer" style={{ background: '#fff', color: '#7c3aed', fontWeight: 800, padding: '10px 22px', borderRadius: 99, fontSize: 14.5 }}>打开原站 ↗</a>
              </div>
              <iframe key={embed.url} src={embed.url} title={embed.name} style={{ width: '100%', height: 'calc(100vh - 210px)', minHeight: 520, border: '1px solid var(--line)', borderRadius: 18, marginTop: 16, background: '#fff' }} />
              <p style={{ color: 'var(--faint)', fontSize: 13, marginTop: 10 }}>如果下面空白或打不开，是对方站点禁止内嵌，点上面「打开原站」直达。</p>
            </div>
          )}
          {section === 'projects' && (
            <>
              {head('作品', '公开仓库与上线项目，每天自动同步 GitHub。')}
              {defaultProjects.map((p) => (
                <a key={p.name} className="row" href={p.href} target="_blank" rel="noreferrer">
                  <span className="e">📦</span>
                  <div>
                    <b>{p.name}</b><span className="dom">{p.type} ↗</span>
                    <p>{p.desc}</p>
                    {p.tags?.map((t) => <span key={t} className="tag">{t}</span>)}
                  </div>
                </a>
              ))}
            </>
          )}
          {section === 'toolbox' && (
            <>
              {head('工具箱', '我自己在用的工具精选，带 ⭐ 的是我造的。')}
              {toolbox.map((c) => (
                <div key={c.name}>
                  <h2 style={{ fontSize: 21, margin: '30px 0 4px' }}>{c.emoji} {c.name}</h2>
                  {c.tools.map((t) => (
                    <a key={t.url} className="row" href={t.url} target="_blank" rel="noreferrer">
                      <span className="e" style={{ fontSize: 22 }}>{t.mine ? '⭐' : '🔧'}</span>
                      <div><b style={{ fontSize: 16.5 }}>{t.name}</b><p>{t.desc}</p></div>
                    </a>
                  ))}
                </div>
              ))}
            </>
          )}
          {section === 'github' && (
            <>
              {head('GitHub 收藏', `星标 + Fork 共 ${ghTotal} 个，按分类整理。`)}
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="搜索收藏的工具…" style={{ maxWidth: 420, margin: '8px 0 6px' }} />
              {githubTools.map((c) => {
                const tools = c.tools.filter((t) => !q || t.name.toLowerCase().includes(q) || t.desc.toLowerCase().includes(q));
                if (!tools.length) return null;
                return (
                  <div key={c.name}>
                    <h2 style={{ fontSize: 21, margin: '30px 0 4px' }}>{c.emoji} {c.name} <span style={{ color: 'var(--faint)', fontSize: 14, fontWeight: 400 }}>{tools.length}</span></h2>
                    {tools.map((t) => (
                      <a key={t.url} className="row" href={t.url} target="_blank" rel="noreferrer">
                        <span className="e" style={{ fontSize: 20 }}>{t.badge === 'fork' ? '🍴' : '⭐'}</span>
                        <div>
                          <b style={{ fontSize: 16.5 }}>{t.name}</b>
                          <span className="dom">★ {t.stars}</span>
                          <p>{t.desc}</p>
                        </div>
                      </a>
                    ))}
                  </div>
                );
              })}
            </>
          )}
          {section === 'downloads' && (
            <>
              {head('下载中心', '常用客户端安装包，点文件名直接下载。网盘更新不及时时，去下方 GitHub 官方仓库拿最新版。')}
              {downloads.map((c) => (
                <div key={c.name}>
                  <h2 style={{ fontSize: 21, margin: '30px 0 4px' }}>{c.emoji} {c.name}</h2>
                  {c.files.map((f) => (
                    <a key={f.path} className="row" href={DOWNLOAD_BASE + f.path}>
                      <span className="e" style={{ fontSize: 22 }}>📦</span>
                      <div><b style={{ fontSize: 16 }}>{f.name}</b><span className="dom">{f.size} ↓</span>{f.note && <p>{f.note}</p>}</div>
                    </a>
                  ))}
                </div>
              ))}
              <h2 style={{ fontSize: 21, margin: '34px 0 4px' }}>🐙 GitHub 官方仓库</h2>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 14 }}>
                {officialRepos.map((r) => (
                  <a key={r.url} href={r.url} target="_blank" rel="noreferrer" style={{ border: '1px solid var(--line)', borderRadius: 99, padding: '8px 16px', fontSize: 14 }}>{r.name} ↗</a>
                ))}
              </div>
            </>
          )}
          {section === 'music' && (<>{head('音乐', '站长歌单。')}<Music /></>)}
          {section === 'guestbook' && (<>{head('留言板', '来都来了，留句话吧。')}<Guestbook /></>)}
          {section === 'trash' && (
            <>
              {head('回收站', '已经下架的旧项目，留个纪念。')}
              {hidden.map((p) => (
                <div key={p.name} className="row" style={{ opacity: 0.55 }}>
                  <span className="e" style={{ fontSize: 22 }}>🗑️</span>
                  <div><b style={{ fontSize: 16, textDecoration: 'line-through' }}>{p.name}</b><span className="dom" style={{ color: 'var(--faint)' }}>已删除</span></div>
                </div>
              ))}
            </>
          )}
          <footer style={{ marginTop: 60, paddingTop: 22, borderTop: '1px solid var(--line)', color: 'var(--faint)', fontSize: 13.5, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
            <span>🐑 懒羊羊 · weiyiai.top</span>
            <span>𝕏 @ailyy888 · GitHub zaz52 · Telegram @CANGBAIC</span>
          </footer>
        </main>
      </div>
    </div>
  );
}

// 站内内嵌预览
