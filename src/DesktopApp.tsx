import { useEffect, useRef, useState } from 'react';
import { defaultProjects as projects } from './data/siteProjects';
import { toolbox } from './data/toolbox';
import { githubTools } from './data/githubTools';
import { cinemaPoster } from './data/cinemaPoster';
import { avatarImg } from './data/avatar';
import { downloads, DOWNLOAD_BASE, officialRepos } from './data/downloads';
import contactsData from './data/contacts.json';
import curated from './data/curated.json';

/* ============ 壹隅桌面版：整个网站是一台电脑 ============ */

type WinId =
  | 'about' | 'cinema' | 'projects' | 'toolbox' | 'stars'
  | 'music' | 'games' | 'guestbook' | 'trash' | 'downloads';

interface WinDef {
  id: WinId;
  title: string;
  emoji: string;
  w: number;
  x: number;
  y: number;
  dark?: boolean;
}

const WINDOWS: WinDef[] = [
  { id: 'about', title: '关于懒羊羊.txt', emoji: '🐑', w: 620, x: 56, y: 64 },
  { id: 'cinema', title: '苍柏影院.mp4', emoji: '🎬', w: 520, x: 720, y: 88, dark: true },
  { id: 'projects', title: '我的作品', emoji: '📂', w: 640, x: 150, y: 430 },
  { id: 'toolbox', title: '工具箱', emoji: '🧰', w: 600, x: 240, y: 120 },
  { id: 'stars', title: 'GitHub 收藏 — 120 款', emoji: '⭐', w: 640, x: 300, y: 90 },
  { id: 'music', title: '音乐播放器', emoji: '🎵', w: 380, x: 820, y: 430 },
  { id: 'games', title: '小游戏 — 记忆翻牌', emoji: '🎮', w: 460, x: 420, y: 140 },
  { id: 'guestbook', title: '留言板', emoji: '💬', w: 560, x: 340, y: 110 },
  { id: 'trash', title: '回收站', emoji: '🗑️', w: 420, x: 520, y: 200 },
  { id: 'downloads', title: '下载中心', emoji: '📥', w: 600, x: 260, y: 100 },
];

const DESKTOP_ICONS: { emoji: string; label: string; href?: string; win?: WinId }[] = [
  { emoji: '🏪', label: 'AI 代充小店', href: 'https://999.lsrai.shop/' },
  { emoji: '🍎', label: '苹果共享ID', href: 'https://id.qianyuwing.com/' },
  { emoji: '🎬', label: '唯影导航', href: 'https://nav.weiyi.indevs.in/' },
  { emoji: '🎵', label: '无损音乐', href: 'https://flac.music.hi.cn/' },
  { emoji: '☕', label: '懒大王造物局', href: 'https://web3.coffee/lyy' },
  { emoji: '📝', label: '提示词聚合站', href: 'https://prompt.lyyhome.cv/' },
  { emoji: '🧍', label: 'AI 角色参考', href: 'https://pose.lyyhome.cv/' },
  { emoji: '📂', label: '我的作品', win: 'projects' },
  { emoji: '🧰', label: '工具箱', win: 'toolbox' },
  { emoji: '⭐', label: 'GitHub 收藏', win: 'stars' },
  { emoji: '🎮', label: '小游戏', win: 'games' },
  { emoji: '💬', label: '留言板', win: 'guestbook' },
  { emoji: '📥', label: '下载中心', win: 'downloads' },
  { emoji: '🗑️', label: '回收站', win: 'trash' },
];

const WALLPAPERS = [
  'linear-gradient(150deg,#0F766E,#155E75 55%,#1E3A8A)',
  'linear-gradient(150deg,#7A1F2B,#4C1D95 60%,#111827)',
  'linear-gradient(150deg,#B45309,#BE185D 60%,#312E81)',
  'linear-gradient(150deg,#14532D,#0F766E 55%,#164E63)',
];

const contacts = contactsData as { label: string; value: string; href: string }[];
const deletedNames = (curated as { name: string; hidden?: boolean }[])
  .filter((p) => p.hidden)
  .map((p) => p.name);

function useClock() {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${now.getMonth() + 1}月${now.getDate()}日 ${pad(now.getHours())}:${pad(now.getMinutes())}`;
}

function useIsMobile() {
  const [mobile, setMobile] = useState(
    () => typeof window !== 'undefined' && window.innerWidth < 860,
  );
  useEffect(() => {
    const onResize = () => setMobile(window.innerWidth < 860);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  return mobile;
}

/* ---------- 窗口内容 ---------- */

function AboutContent() {
  return (
    <div className="p-6 sm:p-8">
      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-5">
        <img
          src={avatarImg}
          alt="懒羊羊"
          className="size-20 sm:size-24 rounded-3xl object-cover shadow-lg"
        />
        <div>
          <h1 className="text-[26px] sm:text-4xl font-black leading-tight text-slate-900">
            懒羊羊
          </h1>
        </div>
      </div>
      <p className="mt-5 leading-8 text-slate-600">
        我是懒羊羊，做 GEO、玩 AI、写 X。欢迎来到我的桌面——小店、影院、作品和收藏的工具都在这儿，
        窗口能拖、图标能点，Dock 里有我的联系方式。这不是一个网站，这是我的电脑，随便玩。
      </p>
      <div className="mt-5 flex flex-wrap gap-2">
        {['GEO 从业者', 'AI 工具玩家', 'X @ailyy888', 'GitHub zaz52', '懒羊羊本羊'].map((t) => (
          <span key={t} className="rounded-full bg-indigo-50 px-3.5 py-1.5 text-[13px] font-extrabold text-indigo-700">
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

function CinemaContent() {
  return (
    <a href="https://weiyi.indevs.in/" target="_blank" rel="noreferrer" className="group relative block">
      <img src={cinemaPoster} alt="苍柏影院" className="aspect-[16/8] w-full object-cover" />
      <span className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
      <span className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-center">
        <span className="grid size-16 place-items-center rounded-full bg-red-500 text-2xl text-white shadow-2xl transition-transform group-hover:scale-110">
          ▶
        </span>
        <span className="text-2xl font-black text-white drop-shadow">苍柏影院</span>
        <span className="text-sm font-bold text-white/75">今晚看什么？点击进入 · 免费观影 · 不用注册</span>
      </span>
    </a>
  );
}

function ProjectsContent() {
  return (
    <div className="grid gap-3 p-5 sm:grid-cols-2">
      {projects.map((p) => (
        <a
          key={p.name}
          href={p.href}
          target="_blank"
          rel="noreferrer"
          className="group rounded-2xl border border-slate-200 bg-white p-4 transition hover:-translate-y-0.5 hover:shadow-lg"
        >
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-black text-slate-900">{p.name}</h3>
            <span className="text-slate-300 transition group-hover:text-indigo-500">↗</span>
          </div>
          <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-slate-500">{p.desc}</p>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {(p.tags || []).slice(0, 3).map((t) => (
              <span key={t} className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-bold text-slate-500">
                {t}
              </span>
            ))}
          </div>
        </a>
      ))}
    </div>
  );
}

function ToolboxContent() {
  return (
    <div className="space-y-5 p-5">
      {toolbox.map((cat) => (
        <div key={cat.name}>
          <h3 className="mb-2 text-sm font-black text-slate-800">
            {cat.emoji} {cat.name}
          </h3>
          <div className="divide-y divide-slate-100 rounded-2xl border border-slate-200 bg-white">
            {cat.tools.map((t) => (
              <a
                key={t.name}
                href={t.url}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between gap-3 px-4 py-2.5 transition hover:bg-indigo-50/60"
              >
                <span className="min-w-0">
                  <span className="font-extrabold text-slate-800">{t.name}</span>
                  {t.mine && (
                    <span className="ml-2 rounded bg-amber-100 px-1.5 py-0.5 text-[11px] font-black text-amber-700">
                      我做的
                    </span>
                  )}
                  <span className="block truncate text-[12px] text-slate-400">{t.desc}</span>
                </span>
                <span className="shrink-0 text-slate-300">↗</span>
              </a>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function StarsContent() {
  const [q, setQ] = useState('');
  const [openCat, setOpenCat] = useState<string | null>(githubTools[0]?.name ?? null);
  const kw = q.trim().toLowerCase();
  return (
    <div className="p-5">
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="🔍 搜工具名或用途…"
        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold outline-none focus:border-indigo-300"
      />
      <div className="mt-4 space-y-2">
        {githubTools.map((cat) => {
          const tools = kw
            ? cat.tools.filter(
                (t) => t.name.toLowerCase().includes(kw) || t.desc.toLowerCase().includes(kw),
              )
            : cat.tools;
          if (kw && tools.length === 0) return null;
          const expanded = kw ? true : openCat === cat.name;
          return (
            <div key={cat.name} className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
              <button
                onClick={() => setOpenCat(expanded && !kw ? null : cat.name)}
                className="flex w-full items-center justify-between px-4 py-3 text-left font-black text-slate-800 transition hover:bg-slate-50"
              >
                <span>
                  {cat.emoji} {cat.name}
                  <span className="ml-2 text-xs font-bold text-slate-400">{tools.length} 款</span>
                </span>
                <span className="text-slate-300">{expanded ? '▾' : '▸'}</span>
              </button>
              {expanded && (
                <div className="divide-y divide-slate-100 border-t border-slate-100">
                  {tools.map((t) => (
                    <a
                      key={t.url}
                      href={t.url}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between gap-3 px-4 py-2.5 transition hover:bg-indigo-50/60"
                    >
                      <span className="min-w-0">
                        <span className="font-extrabold text-slate-800">{t.name}</span>
                        <span className="ml-2 text-[11px] font-bold text-amber-500">★ {t.stars}</span>
                        <span className="block truncate text-[12px] text-slate-400">{t.desc}</span>
                      </span>
                      <span className="shrink-0 text-slate-300">↗</span>
                    </a>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

type Track = { title: string; file: string };

function MusicContent() {
  const [tracks, setTracks] = useState<Track[]>([]);
  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    fetch('/music.json')
      .then((r) => r.json())
      .then((d) => Array.isArray(d) && setTracks(d))
      .catch(() => {});
  }, []);

  const play = (i: number) => {
    setIdx(i);
    requestAnimationFrame(() => {
      audioRef.current?.play().catch(() => {});
      setPlaying(true);
    });
  };

  if (tracks.length === 0)
    return <div className="p-8 text-center font-bold text-slate-400">歌单空着，等站长上传 🎧</div>;

  return (
    <div className="p-5">
      <div className="flex items-center gap-4">
        <div
          className={`grid size-16 shrink-0 place-items-center rounded-full bg-slate-900 text-2xl text-white ${
            playing ? 'animate-spin [animation-duration:4s]' : ''
          }`}
        >
          🎵
        </div>
        <div className="min-w-0 flex-1">
          <div className="truncate font-black text-slate-900">{tracks[idx]?.title}</div>
          <div className="text-xs font-bold text-slate-400">
            {idx + 1} / {tracks.length}
          </div>
        </div>
        <button
          onClick={() => {
            if (playing) audioRef.current?.pause();
            else audioRef.current?.play().catch(() => {});
            setPlaying(!playing);
          }}
          className="grid size-12 shrink-0 place-items-center rounded-full bg-indigo-600 text-lg text-white shadow-lg transition active:scale-95"
        >
          {playing ? '⏸' : '▶'}
        </button>
      </div>
      <audio
        ref={audioRef}
        src={tracks[idx]?.file}
        onEnded={() => play((idx + 1) % tracks.length)}
        onPause={() => setPlaying(false)}
        onPlay={() => setPlaying(true)}
      />
      <div className="mt-4 divide-y divide-slate-100 rounded-2xl border border-slate-200 bg-white">
        {tracks.map((t, i) => (
          <button
            key={t.file}
            onClick={() => play(i)}
            className={`flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm font-bold transition hover:bg-indigo-50/60 ${
              i === idx ? 'text-indigo-600' : 'text-slate-600'
            }`}
          >
            <span>{i === idx && playing ? '🔊' : '🎧'}</span>
            <span className="truncate">{t.title}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

const GAME_EMOJIS = ['🕶️', '🦜', '🎬', '🏪', '⭐', '☕'];

function GamesContent() {
  const shuffle = () =>
    [...GAME_EMOJIS, ...GAME_EMOJIS]
      .map((e) => ({ e, k: Math.random() }))
      .sort((a, b) => a.k - b.k)
      .map((x) => x.e);
  const [cards, setCards] = useState<string[]>(shuffle);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [matched, setMatched] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);

  const flip = (i: number) => {
    if (flipped.includes(i) || matched.includes(i) || flipped.length === 2) return;
    const next = [...flipped, i];
    setFlipped(next);
    if (next.length === 2) {
      setMoves((m) => m + 1);
      if (cards[next[0]] === cards[next[1]]) {
        setMatched((m) => [...m, ...next]);
        setFlipped([]);
      } else {
        setTimeout(() => setFlipped([]), 700);
      }
    }
  };

  const reset = () => {
    setCards(shuffle());
    setFlipped([]);
    setMatched([]);
    setMoves(0);
  };

  return (
    <div className="p-5">
      <div className="mb-4 flex items-center justify-between">
        <span className="text-sm font-extrabold text-slate-600">
          步数 {moves}
          {matched.length === cards.length && ' · 🎉 全翻完了，记忆力不错'}
        </span>
        <button
          onClick={reset}
          className="rounded-full bg-slate-900 px-4 py-1.5 text-sm font-extrabold text-white transition active:scale-95"
        >
          再来一局
        </button>
      </div>
      <div className="grid grid-cols-4 gap-2.5">
        {cards.map((e, i) => {
          const show = flipped.includes(i) || matched.includes(i);
          return (
            <button
              key={i}
              onClick={() => flip(i)}
              className={`grid aspect-square place-items-center rounded-2xl text-3xl transition-all duration-300 ${
                show
                  ? matched.includes(i)
                    ? 'bg-emerald-100'
                    : 'bg-white shadow-md'
                  : 'bg-gradient-to-br from-indigo-500 to-violet-600 shadow-md hover:scale-[1.04] active:scale-95'
              }`}
            >
              {show ? e : '？'}
            </button>
          );
        })}
      </div>
    </div>
  );
}

type GBMsg = { name: string; message: string; at: number };

function GuestbookContent() {
  const [msgs, setMsgs] = useState<GBMsg[]>([]);
  const [name, setName] = useState('');
  const [text, setText] = useState('');
  const [sending, setSending] = useState(false);
  const [hint, setHint] = useState('');

  const fetchMsgs = async (): Promise<GBMsg[]> => {
    try {
      const r = await fetch('/api/guestbook');
      const d = await r.json();
      return Array.isArray(d.messages) ? d.messages : [];
    } catch {
      return [];
    }
  };

  useEffect(() => {
    let alive = true;
    fetchMsgs().then((list) => alive && setMsgs(list));
    return () => {
      alive = false;
    };
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !text.trim() || sending) return;
    setSending(true);
    setHint('');
    try {
      const r = await fetch('/api/guestbook', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ name: name.trim(), message: text.trim() }),
      });
      const d = await r.json();
      if (r.ok) {
        setText('');
        setHint('留言成功，已上墙！');
        setMsgs(await fetchMsgs());
      } else setHint(d.error || '发送失败，稍后再试');
    } catch {
      setHint('网络开小差了，稍后再试');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="p-5">
      <form onSubmit={submit} className="rounded-2xl border border-slate-200 bg-white p-4">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="你的昵称"
          maxLength={20}
          className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm font-semibold outline-none focus:border-indigo-300"
        />
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="想对我说的话…"
          maxLength={200}
          rows={3}
          className="mt-2.5 w-full resize-none rounded-xl border border-slate-200 px-3.5 py-2 text-sm font-semibold outline-none focus:border-indigo-300"
        />
        <button
          type="submit"
          disabled={sending || !name.trim() || !text.trim()}
          className="mt-3 w-full rounded-full bg-indigo-600 py-2.5 text-sm font-extrabold text-white transition active:scale-95 disabled:opacity-40"
        >
          {sending ? '发送中…' : '上墙'}
        </button>
        {hint && <p className="mt-2 text-center text-xs font-bold text-slate-500">{hint}</p>}
      </form>
      <div className="mt-4 space-y-2.5">
        {msgs.length === 0 && (
          <div className="rounded-2xl bg-white/70 p-6 text-center text-sm font-bold text-slate-400">
            还没有留言，来抢沙发吧
          </div>
        )}
        {msgs.map((m, i) => (
          <div key={`${m.at}-${i}`} className="rounded-2xl border border-slate-200 bg-white px-4 py-3">
            <span className="text-sm font-extrabold text-slate-800">{m.name}</span>
            <span className="ml-2 text-xs text-slate-400">
              {new Date(m.at).toLocaleString('zh-CN', {
                month: 'numeric',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              })}
            </span>
            <p className="mt-1 text-sm leading-relaxed text-slate-600">{m.message}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function TrashContent() {
  return (
    <div className="p-5">
      <p className="text-sm font-bold leading-relaxed text-slate-500">
        这些是站长删掉的旧项目，躺在回收站里。删了就是删了，不恢复。
      </p>
      <div className="mt-4 divide-y divide-slate-100 rounded-2xl border border-slate-200 bg-white">
        {deletedNames.map((n) => (
          <div key={n} className="flex items-center justify-between px-4 py-2.5">
            <span className="font-bold text-slate-400 line-through">{n}</span>
            <span className="text-xs font-bold text-slate-300">已删除</span>
          </div>
        ))}
      </div>
    </div>
  );
}


function DownloadsContent() {
  if (downloads.length === 0)
    return (
      <div className="p-10 text-center">
        <div className="text-5xl">📥</div>
        <p className="mt-4 font-extrabold text-slate-700">安装包搬运中</p>
        <p className="mt-1 text-sm font-bold text-slate-400">文件马上就到，稍等一下</p>
      </div>
    );
  return (
    <div className="space-y-5 p-5">
      {downloads.map((cat) => (
        <div key={cat.name}>
          <h3 className="mb-2 text-sm font-black text-slate-800">
            {cat.emoji} {cat.name}
          </h3>
          <div className="divide-y divide-slate-100 rounded-2xl border border-slate-200 bg-white">
            {cat.files.map((f) => (
              <a
                key={f.path}
                href={DOWNLOAD_BASE + f.path}
                className="flex items-center justify-between gap-3 px-4 py-3 transition hover:bg-sky-50"
              >
                <span className="min-w-0">
                  <span className="block truncate font-extrabold text-slate-800">{f.name}</span>
                  {f.note && <span className="block truncate text-[12px] text-slate-400">{f.note}</span>}
                </span>
                <span className="flex shrink-0 items-center gap-3">
                  <span className="text-xs font-bold text-slate-400">{f.size}</span>
                  <span className="rounded-full bg-sky-600 px-3.5 py-1.5 text-xs font-black text-white">下载</span>
                </span>
              </a>
            ))}
          </div>
        </div>
      ))}
      <div>
        <h3 className="mb-1 text-sm font-black text-slate-800">🐙 GitHub 官方仓库</h3>
        <p className="mb-2 text-[12px] font-bold text-slate-400">网盘更新不及时时，可前往对应软件的 GitHub 官方仓库获取最新版。</p>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {officialRepos.map((r) => (
            <a
              key={r.url}
              href={r.url}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-extrabold text-slate-700 transition hover:border-sky-300 hover:bg-sky-50"
            >
              <span className="truncate">{r.name}</span>
              <span className="shrink-0 text-slate-300">↗</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

const CONTENT: Record<WinId, () => React.ReactNode> = {
  about: AboutContent,
  cinema: CinemaContent,
  projects: ProjectsContent,
  toolbox: ToolboxContent,
  stars: StarsContent,
  music: MusicContent,
  games: GamesContent,
  guestbook: GuestbookContent,
  trash: TrashContent,
  downloads: DownloadsContent,
};

/* ---------- 桌面 ---------- */

export default function DesktopApp() {
  const clock = useClock();
  const mobile = useIsMobile();
  const [wallpaper, setWallpaper] = useState(0);
  const [iconPos, setIconPos] = useState<Record<string, { x: number; y: number }>>(() => {
    try {
      return JSON.parse(localStorage.getItem('yi-icon-pos') || '{}');
    } catch {
      return {};
    }
  });
  const iconDragRef = useRef<{ label: string; dx: number; dy: number; moved: boolean } | null>(null);
  const suppressClickRef = useRef(false);

  const onIconDown = (label: string) => (e: React.PointerEvent<HTMLElement>) => {
    if (mobile || e.button !== 0) return;
    const rect = e.currentTarget.getBoundingClientRect();
    iconDragRef.current = { label, dx: e.clientX - rect.left, dy: e.clientY - rect.top, moved: false };
    const move = (ev: PointerEvent) => {
      const d = iconDragRef.current;
      if (!d) return;
      const x = Math.min(Math.max(ev.clientX - d.dx, 0), window.innerWidth - 84);
      const y = Math.min(Math.max(ev.clientY - d.dy, 48), window.innerHeight - 110);
      if (Math.abs(ev.clientX - (rect.left + d.dx)) + Math.abs(ev.clientY - (rect.top + d.dy)) > 6) d.moved = true;
      if (d.moved) setIconPos((p) => ({ ...p, [d.label]: { x, y } }));
    };
    const up = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      const d = iconDragRef.current;
      iconDragRef.current = null;
      if (d?.moved) {
        suppressClickRef.current = true;
        setTimeout(() => (suppressClickRef.current = false), 50);
        setIconPos((p) => {
          localStorage.setItem('yi-icon-pos', JSON.stringify(p));
          return p;
        });
      }
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };
  const [open, setOpen] = useState<Record<WinId, boolean>>({
    about: true, cinema: true, projects: true, toolbox: false, stars: false,
    music: false, games: false, guestbook: false, trash: false, downloads: false,
  });
  const [minimized, setMinimized] = useState<Partial<Record<WinId, boolean>>>({});
  const [pos, setPos] = useState<Record<WinId, { x: number; y: number }>>(() =>
    Object.fromEntries(WINDOWS.map((w) => [w.id, { x: w.x, y: w.y }])) as Record<
      WinId,
      { x: number; y: number }
    >,
  );
  const [zMap, setZMap] = useState<Record<WinId, number>>(() =>
    Object.fromEntries(WINDOWS.map((w, i) => [w.id, i + 1])) as Record<WinId, number>,
  );
  const zCounter = useRef(WINDOWS.length + 1);
  const dragRef = useRef<{ id: WinId; dx: number; dy: number } | null>(null);

  const focus = (id: WinId) => {
    zCounter.current += 1;
    const z = zCounter.current;
    setZMap((m) => ({ ...m, [id]: z }));
  };

  const openWin = (id: WinId) => {
    setOpen((o) => ({ ...o, [id]: true }));
    setMinimized((m) => ({ ...m, [id]: false }));
    focus(id);
    if (mobile) {
      requestAnimationFrame(() =>
        document.getElementById(`win-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }),
      );
    }
  };

  const toggleWin = (id: WinId) => {
    if (open[id] && !minimized[id]) {
      setMinimized((m) => ({ ...m, [id]: true }));
    } else {
      openWin(id);
    }
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      const ids = (Object.keys(open) as WinId[]).filter((id) => open[id] && !minimized[id]);
      const top = ids[ids.length - 1];
      if (top) setOpen((o) => ({ ...o, [top]: false }));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, minimized]);

  const onTitleDown = (id: WinId) => (e: React.PointerEvent) => {
    if (mobile) return;
    focus(id);
    dragRef.current = { id, dx: e.clientX - pos[id].x, dy: e.clientY - pos[id].y };
    const move = (ev: PointerEvent) => {
      const d = dragRef.current;
      if (!d) return;
      setPos((p) => ({
        ...p,
        [d.id]: {
          x: Math.min(Math.max(ev.clientX - d.dx, -200), window.innerWidth - 160),
          y: Math.min(Math.max(ev.clientY - d.dy, 44), window.innerHeight - 90),
        },
      }));
    };
    const up = () => {
      dragRef.current = null;
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };

  const dockApps: { emoji: string; label: string; win?: WinId; href?: string; bg: string }[] = [
    { emoji: '🐑', label: '关于懒羊羊', win: 'about', bg: 'bg-[#7A1F2B]' },
    { emoji: '🎬', label: '苍柏影院', win: 'cinema', bg: 'bg-slate-900' },
    { emoji: '📂', label: '我的作品', win: 'projects', bg: 'bg-amber-500' },
    { emoji: '🧰', label: '工具箱', win: 'toolbox', bg: 'bg-teal-600' },
    { emoji: '⭐', label: 'GitHub 收藏', win: 'stars', bg: 'bg-blue-600' },
    { emoji: '🎵', label: '音乐', win: 'music', bg: 'bg-rose-500' },
    { emoji: '🎮', label: '小游戏', win: 'games', bg: 'bg-violet-600' },
    { emoji: '📥', label: '下载中心', win: 'downloads', bg: 'bg-sky-600' },
    { emoji: '💬', label: '留言板', win: 'guestbook', bg: 'bg-emerald-500' },
  ];

  const renderWindow = (def: WinDef) => {
    if (!open[def.id] || minimized[def.id]) return null;
    const Content = CONTENT[def.id];
    const style: React.CSSProperties = mobile
      ? {}
      : {
          position: 'absolute',
          left: pos[def.id].x,
          top: pos[def.id].y,
          width: Math.min(def.w, window.innerWidth - 140),
          zIndex: zMap[def.id],
        };
    return (
      <section
        key={def.id}
        id={`win-${def.id}`}
        style={style}
        onPointerDown={() => focus(def.id)}
        className={`overflow-hidden rounded-2xl shadow-[0_30px_70px_rgba(0,0,0,0.4)] ring-1 ring-black/10 ${
          mobile ? 'mx-3 mb-4 max-w-[calc(100vw-24px)] scroll-mt-16' : ''
        } ${def.dark ? 'bg-slate-900' : 'bg-[#F4F6FB]'}`}
      >
        <header
          onPointerDown={onTitleDown(def.id)}
          className={`flex h-11 items-center gap-2 px-4 select-none ${
            mobile ? '' : 'cursor-grab active:cursor-grabbing'
          } ${def.dark ? 'bg-slate-800 text-slate-200' : 'bg-gradient-to-b from-white to-slate-100 text-slate-600'}`}
        >
          <button
            aria-label="关闭"
            onClick={() => setOpen((o) => ({ ...o, [def.id]: false }))}
            className="size-3.5 rounded-full bg-[#FF5F57] transition hover:scale-125"
          />
          <button
            aria-label="最小化"
            onClick={() => setMinimized((m) => ({ ...m, [def.id]: true }))}
            className="size-3.5 rounded-full bg-[#FEBC2E] transition hover:scale-125"
          />
          <span className="size-3.5 rounded-full bg-[#28C840]" />
          <span className="ml-2 truncate text-sm font-extrabold">
            {def.emoji} {def.title}
          </span>
          <button
            aria-label="关闭窗口"
            title="关闭"
            onClick={() => setOpen((o) => ({ ...o, [def.id]: false }))}
            className="ml-auto flex size-7 shrink-0 items-center justify-center rounded-full bg-slate-500/15 text-sm font-black transition hover:bg-rose-500 hover:text-white"
          >
            ✕
          </button>
        </header>
        <div className={mobile ? '' : 'overflow-y-auto'} style={mobile ? undefined : { maxHeight: `max(180px, calc(100vh - ${pos[def.id].y + 160}px))` }}>{Content()}</div>
      </section>
    );
  };

  return (
    <div
      className="min-h-screen overflow-x-hidden font-sans transition-[background] duration-700"
      style={{ background: WALLPAPERS[wallpaper] }}
    >
      {/* 菜单栏 */}
      <div className="fixed inset-x-0 top-0 z-[999] flex h-11 items-center gap-1 bg-white/75 px-3 backdrop-blur-xl sm:gap-2 sm:px-4">
        <button
          onClick={() => openWin('about')}
          className="rounded-lg px-2 py-1 text-[15px] font-black text-slate-900 transition hover:bg-black/5"
        >
          🐑 壹隅
        </button>
        {WINDOWS.slice(1, 6).map((w) => (
          <button
            key={w.id}
            onClick={() => openWin(w.id)}
            className="hidden rounded-lg px-2.5 py-1 text-sm font-bold text-slate-700 transition hover:bg-black/5 sm:block"
          >
            {w.title.replace(/\.mp4$/, '')}
          </button>
        ))}
        <div className="ml-auto flex items-center gap-2">
          <button
            onClick={() => setWallpaper((w) => (w + 1) % WALLPAPERS.length)}
            className="rounded-lg px-2.5 py-1 text-sm font-bold text-slate-700 transition hover:bg-black/5"
          >
            🖼️ 换壁纸
          </button>
          <span className="hidden text-sm font-bold text-slate-700 md:block">{clock}</span>
        </div>
      </div>

      {/* 桌面区 */}
      <main className={`relative ${mobile ? 'pt-14 pb-32' : 'h-screen overflow-hidden pt-11'}`}>
        {/* 桌面图标（桌面端可拖动，位置记住） */}
        <div
          className={
            mobile
              ? 'mx-3 mb-5 grid grid-cols-[repeat(4,minmax(0,1fr))] gap-2 rounded-3xl bg-white/10 p-4 backdrop-blur-md'
              : 'absolute inset-0 z-[1]'
          }
        >
          {DESKTOP_ICONS.map((icon, idx) => {
            const inner = (
              <>
                <span className="pointer-events-none block text-[40px] leading-none drop-shadow-[0_8px_14px_rgba(0,0,0,0.35)] transition-transform group-hover:scale-110">
                  {icon.emoji}
                </span>
                <span className="pointer-events-none mt-1.5 block text-[12px] font-extrabold leading-tight text-white [text-shadow:0_2px_8px_rgba(0,0,0,0.5)]">
                  {icon.label}
                </span>
              </>
            );
            const cls =
              'group w-[76px] touch-none select-none rounded-2xl px-1 py-2 text-center transition hover:bg-white/15 ' +
              (mobile ? '' : 'absolute cursor-grab active:cursor-grabbing');
            const style = mobile
              ? undefined
              : iconPos[icon.label]
                ? { left: iconPos[icon.label].x, top: iconPos[icon.label].y }
                : { right: 20, top: 64 + idx * 98 };
            const guard = (e: React.MouseEvent) => {
              if (suppressClickRef.current) e.preventDefault();
            };
            return icon.href ? (
              <a
                key={icon.label}
                href={icon.href}
                target="_blank"
                rel="noreferrer"
                className={cls}
                style={style}
                draggable={false}
                onPointerDown={onIconDown(icon.label)}
                onClick={guard}
              >
                {inner}
              </a>
            ) : (
              <button
                key={icon.label}
                onClick={(e) => {
                  guard(e);
                  if (!suppressClickRef.current) icon.win && toggleWin(icon.win);
                }}
                className={cls}
                style={style}
                onPointerDown={onIconDown(icon.label)}
              >
                {inner}
              </button>
            );
          })}
        </div>

        {WINDOWS.map(renderWindow)}
      </main>

      {/* Dock */}
      <nav className="fixed bottom-3 left-1/2 z-[999] flex max-w-[97vw] -translate-x-1/2 items-end gap-1.5 overflow-x-auto rounded-[26px] border border-white/40 bg-white/25 px-2.5 py-2 shadow-2xl backdrop-blur-2xl sm:gap-2.5 sm:px-3.5">
        {dockApps.map((app) => (
          <button
            key={app.label}
            title={app.label}
            onClick={() => app.win && toggleWin(app.win)}
            className="group relative flex flex-col items-center"
          >
            <span
              className={`grid size-11 place-items-center rounded-[14px] text-[22px] shadow-lg transition-all duration-200 group-hover:-translate-y-2 group-hover:scale-125 sm:size-[52px] sm:text-[26px] ${app.bg}`}
            >
              {app.emoji}
            </span>
            <span
              className={`mt-1 size-1 rounded-full bg-white transition ${
                app.win && open[app.win] ? 'opacity-100' : 'opacity-0'
              }`}
            />
          </button>
        ))}
        <span className="mx-1 mb-2 h-10 w-px bg-white/40" />
        {contacts.map((c) => (
          <a
            key={c.label}
            href={c.href}
            target="_blank"
            rel="noreferrer"
            title={`${c.label} ${c.value}`}
            className="group flex flex-col items-center"
          >
            <span className="grid size-11 place-items-center rounded-[14px] bg-slate-900 text-[15px] font-black text-white shadow-lg transition-all duration-200 group-hover:-translate-y-2 group-hover:scale-125 sm:size-[52px]">
              {c.label === 'X' ? '𝕏' : c.label === 'GitHub' ? '🐙' : c.label === 'Telegram' ? '✈️' : '💬'}
            </span>
            <span className="mt-1 size-1 rounded-full bg-white opacity-0" />
          </a>
        ))}
      </nav>
    </div>
  );
}
