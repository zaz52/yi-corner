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
      { name: "Bettbox-1.20.5.apk", size: '46.7 MB', path: "%E5%AE%89%E5%8D%93%E5%AE%A2%E6%88%B7%E7%AB%AF/Bettbox-1.20.5.apk" },
      { name: "ClashMeta-2.11.38-全架构.apk", size: '117.4 MB', path: "%E5%AE%89%E5%8D%93%E5%AE%A2%E6%88%B7%E7%AB%AF/ClashMeta-2.11.38-%E5%85%A8%E6%9E%B6%E6%9E%84.apk" },
      { name: "ClashMeta-2.11.38.apk", size: '45.6 MB', path: "%E5%AE%89%E5%8D%93%E5%AE%A2%E6%88%B7%E7%AB%AF/ClashMeta-2.11.38.apk" },
      { name: "Clashmi_1.0.34.2003.apk", size: '51.2 MB', path: "%E5%AE%89%E5%8D%93%E5%AE%A2%E6%88%B7%E7%AB%AF/Clashmi_1.0.34.2003.apk" },
      { name: "Diodos(原Flyclash)-Android-0.2.3.0.apk", size: '38.7 MB', path: "%E5%AE%89%E5%8D%93%E5%AE%A2%E6%88%B7%E7%AB%AF/Diodos%28%E5%8E%9FFlyclash%29-Android-0.2.3.0.apk" },
      { name: "Exclave-0.17.85-legacy.apk", size: '24.2 MB', path: "%E5%AE%89%E5%8D%93%E5%AE%A2%E6%88%B7%E7%AB%AF/Exclave-0.17.85-legacy.apk" },
      { name: "Exclave-0.17.85.apk", size: '24.3 MB', path: "%E5%AE%89%E5%8D%93%E5%AE%A2%E6%88%B7%E7%AB%AF/Exclave-0.17.85.apk" },
      { name: "Hiddify.apk", size: '179.3 MB', path: "%E5%AE%89%E5%8D%93%E5%AE%A2%E6%88%B7%E7%AB%AF/Hiddify.apk" },
      { name: "Karing_1.2.28.3100.apk", size: '58.8 MB', path: "%E5%AE%89%E5%8D%93%E5%AE%A2%E6%88%B7%E7%AB%AF/Karing_1.2.28.3100.apk" },
      { name: "Kunbox-v2.24.3.apk", size: '26.1 MB', path: "%E5%AE%89%E5%8D%93%E5%AE%A2%E6%88%B7%E7%AB%AF/Kunbox-v2.24.3.apk" },
      { name: "MikuBox-1.6.2.apk", size: '27.6 MB', path: "%E5%AE%89%E5%8D%93%E5%AE%A2%E6%88%B7%E7%AB%AF/MikuBox-1.6.2.apk" },
      { name: "Monadbox-v1.19.35.apk", size: '80.4 MB', path: "%E5%AE%89%E5%8D%93%E5%AE%A2%E6%88%B7%E7%AB%AF/Monadbox-v1.19.35.apk" },
      { name: "NekoBox-1.4.2-mod-23.apk", size: '15.4 MB', path: "%E5%AE%89%E5%8D%93%E5%AE%A2%E6%88%B7%E7%AB%AF/NekoBox-1.4.2-mod-23.apk" },
      { name: "V2rayNG_2.3.15.apk", size: '31.0 MB', path: "%E5%AE%89%E5%8D%93%E5%AE%A2%E6%88%B7%E7%AB%AF/V2rayNG_2.3.15.apk" },
      { name: "YumeBox-v0.5.2.apk", size: '34.1 MB', path: "%E5%AE%89%E5%8D%93%E5%AE%A2%E6%88%B7%E7%AB%AF/YumeBox-v0.5.2.apk" },
    ],
  },
  {
    emoji: '🪟', name: '电脑客户端Win10-11',
    files: [
      { name: "Bettbox-1.20.5.exe", size: '37.1 MB', path: "%E7%94%B5%E8%84%91%E5%AE%A2%E6%88%B7%E7%AB%AFWin10-11/Bettbox-1.20.5.exe" },
      { name: "Clash-Sparkle-1.26.11.exe", size: '182.2 MB', path: "%E7%94%B5%E8%84%91%E5%AE%A2%E6%88%B7%E7%AB%AFWin10-11/Clash-Sparkle-1.26.11.exe" },
      { name: "Clash-xiaoy-2.7.20.exe", size: '59.4 MB', path: "%E7%94%B5%E8%84%91%E5%AE%A2%E6%88%B7%E7%AB%AFWin10-11/Clash-xiaoy-2.7.20.exe" },
      { name: "Clash.Verge_2.6.0.exe", size: '57.8 MB', path: "%E7%94%B5%E8%84%91%E5%AE%A2%E6%88%B7%E7%AB%AFWin10-11/Clash.Verge_2.6.0.exe" },
      { name: "Clashmi_1.0.34.2003.exe", size: '44.2 MB', path: "%E7%94%B5%E8%84%91%E5%AE%A2%E6%88%B7%E7%AB%AFWin10-11/Clashmi_1.0.34.2003.exe" },
      { name: "Diodos(原Flyclash)-Windows-0.3.7.exe", size: '35.9 MB', path: "%E7%94%B5%E8%84%91%E5%AE%A2%E6%88%B7%E7%AB%AFWin10-11/Diodos%28%E5%8E%9FFlyclash%29-Windows-0.3.7.exe" },
      { name: "FlClash-0.9.7.exe", size: '36.5 MB', path: "%E7%94%B5%E8%84%91%E5%AE%A2%E6%88%B7%E7%AB%AFWin10-11/FlClash-0.9.7.exe" },
      { name: "Hiddify.exe", size: '48.8 MB', path: "%E7%94%B5%E8%84%91%E5%AE%A2%E6%88%B7%E7%AB%AFWin10-11/Hiddify.exe" },
      { name: "Karing_1.2.28.3100.exe", size: '50.0 MB', path: "%E7%94%B5%E8%84%91%E5%AE%A2%E6%88%B7%E7%AB%AFWin10-11/Karing_1.2.28.3100.exe" },
      { name: "Nekobox-5.11.28.3-Windows.exe", size: '43.2 MB', path: "%E7%94%B5%E8%84%91%E5%AE%A2%E6%88%B7%E7%AB%AFWin10-11/Nekobox-5.11.28.3-Windows.exe" },
      { name: "Stelliberty-v1.2.290.exe", size: '37.8 MB', path: "%E7%94%B5%E8%84%91%E5%AE%A2%E6%88%B7%E7%AB%AFWin10-11/Stelliberty-v1.2.290.exe" },
      { name: "V2rayN-windows-64.zip", size: '160.9 MB', path: "%E7%94%B5%E8%84%91%E5%AE%A2%E6%88%B7%E7%AB%AFWin10-11/V2rayN-windows-64.zip" },
      { name: "mihomo-party-windows-2.0.6.exe", size: '199.0 MB', path: "%E7%94%B5%E8%84%91%E5%AE%A2%E6%88%B7%E7%AB%AFWin10-11/mihomo-party-windows-2.0.6.exe" },
    ],
  },
  {
    emoji: '🪟', name: '电脑客户端Win7',
    files: [
      { name: "mihomo-party-win7-2.0.6-X32.exe", size: '155.4 MB', path: "%E7%94%B5%E8%84%91%E5%AE%A2%E6%88%B7%E7%AB%AFWin7/mihomo-party-win7-2.0.6-X32.exe" },
      { name: "mihomo-party-win7-2.0.6-x64.exe", size: '162.7 MB', path: "%E7%94%B5%E8%84%91%E5%AE%A2%E6%88%B7%E7%AB%AFWin7/mihomo-party-win7-2.0.6-x64.exe" },
    ],
  },
  {
    emoji: '🍎', name: '苹果电脑客户端',
    files: [
      { name: "Bettbox-1.20.5-macos-Intel核心.dmg", size: '64.7 MB', path: "%E8%8B%B9%E6%9E%9C%E7%94%B5%E8%84%91%E5%AE%A2%E6%88%B7%E7%AB%AF/Bettbox-1.20.5-macos-Intel%E6%A0%B8%E5%BF%83.dmg" },
      { name: "Bettbox-1.20.5-macos-M核心.dmg", size: '46.3 MB', path: "%E8%8B%B9%E6%9E%9C%E7%94%B5%E8%84%91%E5%AE%A2%E6%88%B7%E7%AB%AF/Bettbox-1.20.5-macos-M%E6%A0%B8%E5%BF%83.dmg" },
      { name: "Clash-Sparkle-1.26.11-Intel核心.pkg", size: '205.6 MB', path: "%E8%8B%B9%E6%9E%9C%E7%94%B5%E8%84%91%E5%AE%A2%E6%88%B7%E7%AB%AF/Clash-Sparkle-1.26.11-Intel%E6%A0%B8%E5%BF%83.pkg" },
      { name: "Clash-Sparkle-1.26.11-M核心.pkg", size: '198.4 MB', path: "%E8%8B%B9%E6%9E%9C%E7%94%B5%E8%84%91%E5%AE%A2%E6%88%B7%E7%AB%AF/Clash-Sparkle-1.26.11-M%E6%A0%B8%E5%BF%83.pkg" },
      { name: "Clash.Verge_2.6.0_Intel核心.dmg", size: '83.0 MB', path: "%E8%8B%B9%E6%9E%9C%E7%94%B5%E8%84%91%E5%AE%A2%E6%88%B7%E7%AB%AF/Clash.Verge_2.6.0_Intel%E6%A0%B8%E5%BF%83.dmg" },
      { name: "Clash.Verge_2.6.0_M系列核心.dmg", size: '77.5 MB', path: "%E8%8B%B9%E6%9E%9C%E7%94%B5%E8%84%91%E5%AE%A2%E6%88%B7%E7%AB%AF/Clash.Verge_2.6.0_M%E7%B3%BB%E5%88%97%E6%A0%B8%E5%BF%83.dmg" },
      { name: "Clashmi_1.0.34.2003_macos.dmg", size: '91.7 MB', path: "%E8%8B%B9%E6%9E%9C%E7%94%B5%E8%84%91%E5%AE%A2%E6%88%B7%E7%AB%AF/Clashmi_1.0.34.2003_macos.dmg" },
      { name: "Diodos(原Flyclash)-macOS-0.3.7-Intel核心.dmg", size: '50.6 MB', path: "%E8%8B%B9%E6%9E%9C%E7%94%B5%E8%84%91%E5%AE%A2%E6%88%B7%E7%AB%AF/Diodos%28%E5%8E%9FFlyclash%29-macOS-0.3.7-Intel%E6%A0%B8%E5%BF%83.dmg" },
      { name: "Diodos(原Flyclash)-macOS-0.3.7-M系列.dmg", size: '48.5 MB', path: "%E8%8B%B9%E6%9E%9C%E7%94%B5%E8%84%91%E5%AE%A2%E6%88%B7%E7%AB%AF/Diodos%28%E5%8E%9FFlyclash%29-macOS-0.3.7-M%E7%B3%BB%E5%88%97.dmg" },
      { name: "FlClash-0.9.7-macos-Intel系列.dmg", size: '47.6 MB', path: "%E8%8B%B9%E6%9E%9C%E7%94%B5%E8%84%91%E5%AE%A2%E6%88%B7%E7%AB%AF/FlClash-0.9.7-macos-Intel%E7%B3%BB%E5%88%97.dmg" },
      { name: "FlClash-0.9.7-macos-M系列.dmg", size: '44.4 MB', path: "%E8%8B%B9%E6%9E%9C%E7%94%B5%E8%84%91%E5%AE%A2%E6%88%B7%E7%AB%AF/FlClash-0.9.7-macos-M%E7%B3%BB%E5%88%97.dmg" },
      { name: "Hiddify-MacOS.pkg", size: '119.7 MB', path: "%E8%8B%B9%E6%9E%9C%E7%94%B5%E8%84%91%E5%AE%A2%E6%88%B7%E7%AB%AF/Hiddify-MacOS.pkg" },
      { name: "Karing_1.2.28.3100_macos.dmg", size: '115.9 MB', path: "%E8%8B%B9%E6%9E%9C%E7%94%B5%E8%84%91%E5%AE%A2%E6%88%B7%E7%AB%AF/Karing_1.2.28.3100_macos.dmg" },
      { name: "V2rayN-macos-Intel核心.dmg", size: '136.1 MB', path: "%E8%8B%B9%E6%9E%9C%E7%94%B5%E8%84%91%E5%AE%A2%E6%88%B7%E7%AB%AF/V2rayN-macos-Intel%E6%A0%B8%E5%BF%83.dmg" },
      { name: "V2rayN-macos-M核心.dmg", size: '129.3 MB', path: "%E8%8B%B9%E6%9E%9C%E7%94%B5%E8%84%91%E5%AE%A2%E6%88%B7%E7%AB%AF/V2rayN-macos-M%E6%A0%B8%E5%BF%83.dmg" },
      { name: "mihomo-party-macos-2.0.6-Intel核心.pkg", size: '249.1 MB', path: "%E8%8B%B9%E6%9E%9C%E7%94%B5%E8%84%91%E5%AE%A2%E6%88%B7%E7%AB%AF/mihomo-party-macos-2.0.6-Intel%E6%A0%B8%E5%BF%83.pkg" },
      { name: "mihomo-party-macos-2.0.6-M核心.pkg", size: '231.3 MB', path: "%E8%8B%B9%E6%9E%9C%E7%94%B5%E8%84%91%E5%AE%A2%E6%88%B7%E7%AB%AF/mihomo-party-macos-2.0.6-M%E6%A0%B8%E5%BF%83.pkg" },
    ],
  },
  {
    emoji: '📺', name: '电视TV客户端',
    files: [
      { name: "Bettbox-1.20.5-X86机顶盒.apk", size: '48.6 MB', path: "%E7%94%B5%E8%A7%86TV%E5%AE%A2%E6%88%B7%E7%AB%AF/Bettbox-1.20.5-X86%E6%9C%BA%E9%A1%B6%E7%9B%92.apk" },
      { name: "Bettbox-1.20.5-安卓TV.apk", size: '47.3 MB', path: "%E7%94%B5%E8%A7%86TV%E5%AE%A2%E6%88%B7%E7%AB%AF/Bettbox-1.20.5-%E5%AE%89%E5%8D%93TV.apk" },
      { name: "ClashMeta-2.11.38-TV机顶盒.apk", size: '45.6 MB', path: "%E7%94%B5%E8%A7%86TV%E5%AE%A2%E6%88%B7%E7%AB%AF/ClashMeta-2.11.38-TV%E6%9C%BA%E9%A1%B6%E7%9B%92.apk" },
      { name: "ClashMeta-2.11.38-x86机顶盒.apk", size: '47.5 MB', path: "%E7%94%B5%E8%A7%86TV%E5%AE%A2%E6%88%B7%E7%AB%AF/ClashMeta-2.11.38-x86%E6%9C%BA%E9%A1%B6%E7%9B%92.apk" },
      { name: "Clashmi_1.0.34.2003-TV机顶盒.apk", size: '51.5 MB', path: "%E7%94%B5%E8%A7%86TV%E5%AE%A2%E6%88%B7%E7%AB%AF/Clashmi_1.0.34.2003-TV%E6%9C%BA%E9%A1%B6%E7%9B%92.apk" },
      { name: "Diodos(原Flyclash)-Android-0.2.3.0-TV机顶盒.apk", size: '38.6 MB', path: "%E7%94%B5%E8%A7%86TV%E5%AE%A2%E6%88%B7%E7%AB%AF/Diodos%28%E5%8E%9FFlyclash%29-Android-0.2.3.0-TV%E6%9C%BA%E9%A1%B6%E7%9B%92.apk" },
      { name: "Diodos(原Flyclash)-Android-0.2.3.0-x86机顶盒.apk", size: '40.0 MB', path: "%E7%94%B5%E8%A7%86TV%E5%AE%A2%E6%88%B7%E7%AB%AF/Diodos%28%E5%8E%9FFlyclash%29-Android-0.2.3.0-x86%E6%9C%BA%E9%A1%B6%E7%9B%92.apk" },
      { name: "Hiddify-TV机顶盒.apk", size: '62.5 MB', path: "%E7%94%B5%E8%A7%86TV%E5%AE%A2%E6%88%B7%E7%AB%AF/Hiddify-TV%E6%9C%BA%E9%A1%B6%E7%9B%92.apk" },
      { name: "Hiddify-x86机顶盒.apk", size: '67.2 MB', path: "%E7%94%B5%E8%A7%86TV%E5%AE%A2%E6%88%B7%E7%AB%AF/Hiddify-x86%E6%9C%BA%E9%A1%B6%E7%9B%92.apk" },
      { name: "Karing_1.2.28.3100-TV机顶盒.apk", size: '59.2 MB', path: "%E7%94%B5%E8%A7%86TV%E5%AE%A2%E6%88%B7%E7%AB%AF/Karing_1.2.28.3100-TV%E6%9C%BA%E9%A1%B6%E7%9B%92.apk" },
      { name: "V2rayNG_2.3.15-TV机顶盒.apk", size: '31.5 MB', path: "%E7%94%B5%E8%A7%86TV%E5%AE%A2%E6%88%B7%E7%AB%AF/V2rayNG_2.3.15-TV%E6%9C%BA%E9%A1%B6%E7%9B%92.apk" },
      { name: "V2rayNG_2.3.15-x86机顶盒.apk", size: '32.0 MB', path: "%E7%94%B5%E8%A7%86TV%E5%AE%A2%E6%88%B7%E7%AB%AF/V2rayNG_2.3.15-x86%E6%9C%BA%E9%A1%B6%E7%9B%92.apk" },
    ],
  },
  {
    emoji: '🌍', name: 'TK、油管、TG、Ins等海外安装包',
    files: [
      { name: "64Gram-x64-1.2.7-TG第三方电脑客户端.exe", size: '52.7 MB', path: "TK%E3%80%81%E6%B2%B9%E7%AE%A1%E3%80%81TG%E3%80%81Ins%E7%AD%89%E6%B5%B7%E5%A4%96%E5%AE%89%E8%A3%85%E5%8C%85/64Gram-x64-1.2.7-TG%E7%AC%AC%E4%B8%89%E6%96%B9%E7%94%B5%E8%84%91%E5%AE%A2%E6%88%B7%E7%AB%AF.exe" },
      { name: "AyuGram-TG第三方安卓客户端.apk", size: '160.8 MB', path: "TK%E3%80%81%E6%B2%B9%E7%AE%A1%E3%80%81TG%E3%80%81Ins%E7%AD%89%E6%B5%B7%E5%A4%96%E5%AE%89%E8%A3%85%E5%8C%85/AyuGram-TG%E7%AC%AC%E4%B8%89%E6%96%B9%E5%AE%89%E5%8D%93%E5%AE%A2%E6%88%B7%E7%AB%AF.apk" },
      { name: "AyuGram-TG第三方电脑客户端-v7.2.9.zip", size: '72.5 MB', path: "TK%E3%80%81%E6%B2%B9%E7%AE%A1%E3%80%81TG%E3%80%81Ins%E7%AD%89%E6%B5%B7%E5%A4%96%E5%AE%89%E8%A3%85%E5%8C%85/AyuGram-TG%E7%AC%AC%E4%B8%89%E6%96%B9%E7%94%B5%E8%84%91%E5%AE%A2%E6%88%B7%E7%AB%AF-v7.2.9.zip" },
      { name: "Exteraless-v13.1.1-第三方电报.apk", size: '103.1 MB', path: "TK%E3%80%81%E6%B2%B9%E7%AE%A1%E3%80%81TG%E3%80%81Ins%E7%AD%89%E6%B5%B7%E5%A4%96%E5%AE%89%E8%A3%85%E5%8C%85/Exteraless-v13.1.1-%E7%AC%AC%E4%B8%89%E6%96%B9%E7%94%B5%E6%8A%A5.apk" },
      { name: "Instagram_v456_可下视频去广告修改版(Piko3.12.5).apk", size: '191.2 MB', path: "TK%E3%80%81%E6%B2%B9%E7%AE%A1%E3%80%81TG%E3%80%81Ins%E7%AD%89%E6%B5%B7%E5%A4%96%E5%AE%89%E8%A3%85%E5%8C%85/Instagram_v456_%E5%8F%AF%E4%B8%8B%E8%A7%86%E9%A2%91%E5%8E%BB%E5%B9%BF%E5%91%8A%E4%BF%AE%E6%94%B9%E7%89%88%28Piko3.12.5%29.apk" },
      { name: "NagramXF-v13.2.2-arm64-v8a.apk", size: '83.5 MB', path: "TK%E3%80%81%E6%B2%B9%E7%AE%A1%E3%80%81TG%E3%80%81Ins%E7%AD%89%E6%B5%B7%E5%A4%96%E5%AE%89%E8%A3%85%E5%8C%85/NagramXF-v13.2.2-arm64-v8a.apk" },
      { name: "NagramXF-v13.4.6-289795c.1259.-normal-TG第三方安卓客户端.apk", size: '122.7 MB', path: "TK%E3%80%81%E6%B2%B9%E7%AE%A1%E3%80%81TG%E3%80%81Ins%E7%AD%89%E6%B5%B7%E5%A4%96%E5%AE%89%E8%A3%85%E5%8C%85/NagramXF-v13.4.6-289795c.1259.-normal-TG%E7%AC%AC%E4%B8%89%E6%96%B9%E5%AE%89%E5%8D%93%E5%AE%A2%E6%88%B7%E7%AB%AF.apk" },
      { name: "Snaptube v7.70.1.77003601-油管下载工具.apk", size: '48.0 MB', path: "TK%E3%80%81%E6%B2%B9%E7%AE%A1%E3%80%81TG%E3%80%81Ins%E7%AD%89%E6%B5%B7%E5%A4%96%E5%AE%89%E8%A3%85%E5%8C%85/Snaptube%20v7.70.1.77003601-%E6%B2%B9%E7%AE%A1%E4%B8%8B%E8%BD%BD%E5%B7%A5%E5%85%B7.apk" },
      { name: "Telegram-12.10.apk", size: '93.6 MB', path: "TK%E3%80%81%E6%B2%B9%E7%AE%A1%E3%80%81TG%E3%80%81Ins%E7%AD%89%E6%B5%B7%E5%A4%96%E5%AE%89%E8%A3%85%E5%8C%85/Telegram-12.10.apk" },
      { name: "TikTok免拔卡版.apk", size: '177.4 MB', path: "TK%E3%80%81%E6%B2%B9%E7%AE%A1%E3%80%81TG%E3%80%81Ins%E7%AD%89%E6%B5%B7%E5%A4%96%E5%AE%89%E8%A3%85%E5%8C%85/TikTok%E5%85%8D%E6%8B%94%E5%8D%A1%E7%89%88.apk" },
      { name: "X Twitter 推特_v12.45.1_可去广告视频下载(NFX7.3.1).ipa", size: '296.1 MB', path: "TK%E3%80%81%E6%B2%B9%E7%AE%A1%E3%80%81TG%E3%80%81Ins%E7%AD%89%E6%B5%B7%E5%A4%96%E5%AE%89%E8%A3%85%E5%8C%85/X%20Twitter%20%E6%8E%A8%E7%89%B9_v12.45.1_%E5%8F%AF%E5%8E%BB%E5%B9%BF%E5%91%8A%E8%A7%86%E9%A2%91%E4%B8%8B%E8%BD%BD%28NFX7.3.1%29.ipa" },
      { name: "X 推特_v12.43_ X图标_去广告高级版(Piko3.12.5).apk", size: '173.7 MB', path: "TK%E3%80%81%E6%B2%B9%E7%AE%A1%E3%80%81TG%E3%80%81Ins%E7%AD%89%E6%B5%B7%E5%A4%96%E5%AE%89%E8%A3%85%E5%8C%85/X%20%E6%8E%A8%E7%89%B9_v12.43_%20X%E5%9B%BE%E6%A0%87_%E5%8E%BB%E5%B9%BF%E5%91%8A%E9%AB%98%E7%BA%A7%E7%89%88%28Piko3.12.5%29.apk" },
      { name: "YouTube_v21.46.3_去广告视频下载修改版.ipa", size: '165.8 MB', path: "TK%E3%80%81%E6%B2%B9%E7%AE%A1%E3%80%81TG%E3%80%81Ins%E7%AD%89%E6%B5%B7%E5%A4%96%E5%AE%89%E8%A3%85%E5%8C%85/YouTube_v21.46.3_%E5%8E%BB%E5%B9%BF%E5%91%8A%E8%A7%86%E9%A2%91%E4%B8%8B%E8%BD%BD%E4%BF%AE%E6%94%B9%E7%89%88.ipa" },
      { name: "nrfr-v1.0.3手机卡地区修改.apk", size: '7.5 MB', path: "TK%E3%80%81%E6%B2%B9%E7%AE%A1%E3%80%81TG%E3%80%81Ins%E7%AD%89%E6%B5%B7%E5%A4%96%E5%AE%89%E8%A3%85%E5%8C%85/nrfr-v1.0.3%E6%89%8B%E6%9C%BA%E5%8D%A1%E5%9C%B0%E5%8C%BA%E4%BF%AE%E6%94%B9.apk" },
      { name: "telegram-win-x64-7.5.2.exe", size: '67.2 MB', path: "TK%E3%80%81%E6%B2%B9%E7%AE%A1%E3%80%81TG%E3%80%81Ins%E7%AD%89%E6%B5%B7%E5%A4%96%E5%AE%89%E8%A3%85%E5%8C%85/telegram-win-x64-7.5.2.exe" },
    ],
  },
  {
    emoji: '🧰', name: '常用工具',
    files: [
      { name: "APKPure_v3.20.56去广告版.apk", size: '23.5 MB', path: "APKPure_v3.20.56%E5%8E%BB%E5%B9%BF%E5%91%8A%E7%89%88.apk" },
      { name: "Geek.exe", size: '6.0 MB', path: "Geek.exe" },
      { name: "微软运行库.2026.04.16.zip", size: '68.1 MB', path: "%E5%BE%AE%E8%BD%AF%E8%BF%90%E8%A1%8C%E5%BA%93.2026.04.16.zip" },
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
