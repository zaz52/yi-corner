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

export const downloads: DownloadCategory[] = [
  {
    emoji: '🤖', name: '安卓客户端',
    files: [
      { name: "Clashmi_1.0.34.2003.apk", size: '51.2 MB', path: "%E5%AE%89%E5%8D%93%E5%AE%A2%E6%88%B7%E7%AB%AF/Clashmi_1.0.34.2003.apk" },
      { name: "Hiddify.apk", size: '179.3 MB', path: "%E5%AE%89%E5%8D%93%E5%AE%A2%E6%88%B7%E7%AB%AF/Hiddify.apk" },
      { name: "V2rayNG_2.3.15.apk", size: '31.0 MB', path: "%E5%AE%89%E5%8D%93%E5%AE%A2%E6%88%B7%E7%AB%AF/V2rayNG_2.3.15.apk" },
    ],
  },
  {
    emoji: '🪟', name: '电脑客户端Win10-11',
    files: [
      { name: "Clash.Verge_2.6.0.exe", size: '57.8 MB', path: "%E7%94%B5%E8%84%91%E5%AE%A2%E6%88%B7%E7%AB%AFWin10-11/Clash.Verge_2.6.0.exe" },
      { name: "FlClash-0.9.7.exe", size: '36.5 MB', path: "%E7%94%B5%E8%84%91%E5%AE%A2%E6%88%B7%E7%AB%AFWin10-11/FlClash-0.9.7.exe" },
      { name: "Hiddify.exe", size: '48.8 MB', path: "%E7%94%B5%E8%84%91%E5%AE%A2%E6%88%B7%E7%AB%AFWin10-11/Hiddify.exe" },
      { name: "V2rayN-windows-64.zip", size: '160.9 MB', path: "%E7%94%B5%E8%84%91%E5%AE%A2%E6%88%B7%E7%AB%AFWin10-11/V2rayN-windows-64.zip" },
    ],
  },
  {
    emoji: '🍎', name: '苹果电脑客户端',
    files: [
      { name: "Clash.Verge_2.6.0_Intel核心.dmg", size: '83.0 MB', path: "%E8%8B%B9%E6%9E%9C%E7%94%B5%E8%84%91%E5%AE%A2%E6%88%B7%E7%AB%AF/Clash.Verge_2.6.0_Intel%E6%A0%B8%E5%BF%83.dmg" },
      { name: "Clash.Verge_2.6.0_M系列核心.dmg", size: '77.5 MB', path: "%E8%8B%B9%E6%9E%9C%E7%94%B5%E8%84%91%E5%AE%A2%E6%88%B7%E7%AB%AF/Clash.Verge_2.6.0_M%E7%B3%BB%E5%88%97%E6%A0%B8%E5%BF%83.dmg" },
      { name: "FlClash-0.9.7-macos-Intel系列.dmg", size: '47.6 MB', path: "%E8%8B%B9%E6%9E%9C%E7%94%B5%E8%84%91%E5%AE%A2%E6%88%B7%E7%AB%AF/FlClash-0.9.7-macos-Intel%E7%B3%BB%E5%88%97.dmg" },
      { name: "FlClash-0.9.7-macos-M系列.dmg", size: '44.4 MB', path: "%E8%8B%B9%E6%9E%9C%E7%94%B5%E8%84%91%E5%AE%A2%E6%88%B7%E7%AB%AF/FlClash-0.9.7-macos-M%E7%B3%BB%E5%88%97.dmg" },
    ],
  },
  {
    emoji: '🧰', name: '常用工具',
    files: [
      { name: "Geek.exe", size: '6.0 MB', path: "Geek.exe" },
    ],
  },
];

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
