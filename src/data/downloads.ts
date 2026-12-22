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
