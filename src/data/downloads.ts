export interface DownloadFile {
  name: string;
  /** 显示大小，如 23.48 MB */
  size: string;
  /** R2 对象路径，下载地址 = https://dl.weiyiai.top/ + path */
  path: string;
  note?: string;
}

export interface DownloadCategory {
  emoji: string;
  name: string;
  files: DownloadFile[];
}

/**
 * 下载中心数据：文件存 Cloudflare R2 bucket yi-downloads，
 * 公开域名 dl.weiyiai.top。加文件：传到 R2 后往对应分类加一行。
 */
export const DOWNLOAD_BASE = 'https://dl.weiyiai.top/';

export const downloads: DownloadCategory[] = [];

/** 各客户端 GitHub 官方仓库：网盘版本更新不及时时去官方拿最新版 */
export const officialRepos: { name: string; url: string }[] = [
  { name: 'Clash Verge Rev', url: 'https://github.com/clash-verge-rev/clash-verge-rev' },
  { name: 'Mihomo Sparkle', url: 'https://github.com/xishang0128/sparkle' },
  { name: 'Clash Meta Android', url: 'https://github.com/MetaCubeX/ClashMetaForAndroid' },
  { name: 'FlClash', url: 'https://github.com/concord-net/FlClash' },
  { name: 'ClashBox', url: 'https://github.com/xiaobaigroup/ClashBox' },
  { name: 'ClashMi', url: 'https://github.com/KaringX/clashmi' },
  { name: 'NekoBox', url: 'https://github.com/MatsuriDayo/NekoBoxForAndroid' },
  { name: 'Karing', url: 'https://github.com/KaringX/karing' },
  { name: 'Hiddify', url: 'https://github.com/hiddify/hiddify-app' },
  { name: 'V2rayN', url: 'https://github.com/2dust/v2rayN' },
  { name: 'V2rayNG', url: 'https://github.com/2dust/v2rayNG' },
  { name: 'Bettbox', url: 'https://github.com/appshubcc/Bettbox' },
  { name: 'Diodos', url: 'https://github.com/Devi766/Diodos' },
  { name: 'Exclave', url: 'https://github.com/exclave/exclave' },
  { name: 'MikuBox', url: 'https://github.com/HatsuneMikuUwU/MikuBoxForAndroid' },
  { name: 'MonadBox', url: 'https://github.com/MonadBoxLab/MonadBox' },
  { name: 'YumeBox', url: 'https://github.com/YumeYucca/YumeBox' },
  { name: 'Stelliberty', url: 'https://github.com/Kindness-Kismet/stelliberty' },
  { name: 'Mihomo Party', url: 'https://github.com/mihomo-party-org/clash-party' },
];
