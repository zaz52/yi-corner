export interface GithubTool {
  name: string;
  desc: string;
  url: string;
  /** star=星标 fork=Fork both=星标+Fork */
  badge: 'star' | 'fork' | 'both';
  stars: string;
}

export interface GithubToolCategory {
  emoji: string;
  name: string;
  tools: GithubTool[];
}

/**
 * GitHub 星标 + Fork 收藏（zaz52），按分类整理。
 * 数据同步于 2026-12-22：星标 122 · Fork 49 · 去重后 131 个。
 */
export const githubTools: GithubToolCategory[] = [
  {
    emoji: '🤖', name: 'AI Agent 与 Skill',
    tools: [
      { name: 'openclaw', desc: '真能干活的 AI 助手，全平台运行', url: 'https://github.com/openclaw/openclaw', badge: 'star', stars: '39.6万' },
      { name: 'skills', desc: 'Anthropic 官方 Agent Skills 仓库', url: 'https://github.com/anthropics/skills', badge: 'star', stars: '20.8万' },
      { name: 'Agent-Reach', desc: '给 Agent 装上眼睛，读遍全网平台零 API 费', url: 'https://github.com/Panniantong/Agent-Reach', badge: 'both', stars: '12.0万' },
      { name: 'last30days-skill', desc: '社交搜索技能，跨 15+ 信源做话题调研', url: 'https://github.com/mvanhorn/last30days-skill', badge: 'star', stars: '8.4万' },
      { name: 'airi', desc: '自托管 AI 伴侣，Live2D 虚拟形象', url: 'https://github.com/moeru-ai/airi', badge: 'star', stars: '5.2万' },
      { name: 'book-to-skill', desc: '把书和文档变成可调用的 Agent Skill', url: 'https://github.com/virgiliojr94/book-to-skill', badge: 'both', stars: '4.0万' },
      { name: 'baoyu-skills', desc: '宝玉的 Agent 技能包合集', url: 'https://github.com/JimLiu/baoyu-skills', badge: 'star', stars: '2.8万' },
      { name: 'Codex-Dream-Skin', desc: 'Codex 桌面端换肤', url: 'https://github.com/Fei-Away/Codex-Dream-Skin', badge: 'both', stars: '1.6万' },
      { name: 'EverOS', desc: '跨 Agent 的可移植记忆层，本地优先', url: 'https://github.com/EverMind-AI/EverOS', badge: 'star', stars: '1.4万' },
      { name: 'goutoujunshi', desc: '恋爱军师 Skill，先接情绪再给策略', url: 'https://github.com/shengjidaguai-china/goutoujunshi', badge: 'both', stars: '1.1万' },
      { name: 'yichen-skills', desc: '实用技能套件：调研 / X / 微信 / ASR / 3D', url: 'https://github.com/mcncarl/yichen-skills', badge: 'both', stars: '5526' },
      { name: 'webcodex', desc: '让云端 AI Agent 用你自己机器的开发环境', url: 'https://github.com/yyjeqhc/webcodex', badge: 'star', stars: '2621' },
      { name: 'antigravity-hakimi', desc: '哈基米增强构建：账号解锁、全量汉化', url: 'https://github.com/cli117/antigravity-hakimi', badge: 'star', stars: '881' },
      { name: 'MuseLink', desc: '把 Muse 安全连到自己电脑的文件与命令', url: 'https://github.com/Aenvo/MuseLink', badge: 'star', stars: '705' },
      { name: 'CyberVerse', desc: '自托管实时数字人 Agent 平台', url: 'https://github.com/1767595431/CyberVerse', badge: 'star', stars: '202' },
      { name: 'MuseConnect', desc: '自托管网关：Muse 接 QQ / Telegram', url: 'https://github.com/znc15/MuseConnect', badge: 'both', stars: '66' },
      { name: 'Muse-app', desc: '用 Muse 云端跑微信，读群聊做日报', url: 'https://github.com/DaBinBinah/Muse-app', badge: 'star', stars: '10' },
      { name: 'TeacherScenarioLab', desc: '多智能体互动课堂，一键沉浸式学习', url: 'https://github.com/zaz52/TeacherScenarioLab', badge: 'fork', stars: '0' },
      { name: 'mcpfs', desc: 'MCP 文件系统工具，OpenAI 出品', url: 'https://github.com/openai/mcpfs', badge: 'star', stars: '4186' },
      { name: 'muse-desk', desc: 'Muse 多账号桌面管理器，干净清爽', url: 'https://github.com/Uki1206/muse-desk', badge: 'star', stars: '138' },
    ],
  },
  {
    emoji: '🧠', name: 'AI 模型与接口',
    tools: [
      { name: 'dsh-our-free-model', desc: 'dsh 免费模型插件，免登录免 Key 用前沿模型', url: 'https://github.com/Ebony-Vinyl/dsh-our-free-model', badge: 'star', stars: '9.8万' },
      { name: 'freellmapi', desc: '87 家免费 LLM 聚合成一个接口', url: 'https://github.com/tashfeenahmed/freellmapi', badge: 'star', stars: '6.5万' },
      { name: 'sub2api', desc: 'Claude / OpenAI / Gemini 订阅统一接入中转', url: 'https://github.com/Wei-Shaw/sub2api', badge: 'star', stars: '4.7万' },
      { name: 'muse2api', desc: '把 Muse 网页封装成 OpenAI 兼容接口', url: 'https://github.com/czg86389-hub/muse2api', badge: 'star', stars: '2174' },
      { name: 'free-LLM', desc: '中国免费大模型领取合集', url: 'https://github.com/DaBinBinah/free-LLM', badge: 'star', stars: '86' },
      { name: 'croli-bridge', desc: 'Croli 反代喜鹊插件，免客户端用额度', url: 'https://github.com/DaBinBinah/croli-bridge', badge: 'star', stars: '18' },
      { name: 'magnitude', desc: '本地推理引擎，模型摊到 GPU/内存/硬盘上跑', url: 'https://github.com/magnitudedev/magnitude', badge: 'star', stars: '2.4万' },
      { name: 'voicebox', desc: '开源 AI 语音工作室，克隆/听写/创作', url: 'https://github.com/jamiepine/voicebox', badge: 'star', stars: '6.3万' },
    ],
  },
  {
    emoji: '🎨', name: 'AI 绘画 · 视频 · 设计',
    tools: [
      { name: 'ui-ux-pro-max-skill', desc: '给 AI 的 UI/UX 设计智能技能包', url: 'https://github.com/nextlevelbuilder/ui-ux-pro-max-skill', badge: 'both', stars: '16.3万' },
      { name: 'taste-skill', desc: '让编程 Agent 有审美，告别千篇一律的 AI 页面', url: 'https://github.com/Leonxlnx/taste-skill', badge: 'both', stars: '12.9万' },
      { name: 'VoxCPM', desc: '多语言语音合成与声音克隆', url: 'https://github.com/OpenBMB/VoxCPM', badge: 'star', stars: '4.4万' },
      { name: 'awesome-gpt-image-2', desc: 'GPT Image 提示词与案例库，530+ 案例', url: 'https://github.com/freestylefly/awesome-gpt-image-2', badge: 'both', stars: '3.7万' },
      { name: 'ai-design-skills', desc: 'AI 设计技能包合集', url: 'https://github.com/elayadesign/ai-design-skills', badge: 'star', stars: '1.8万' },
      { name: 'ffmpeg-skill', desc: '给 Agent 的本地视频剪辑工具箱，41 个工具', url: 'https://github.com/kajisho5/ffmpeg-skill', badge: 'star', stars: '1.6万' },
      { name: 'roomGPT', desc: '上传房间照片，AI 生成梦想装修图', url: 'https://github.com/Nutlope/roomGPT', badge: 'both', stars: '1.1万' },
      { name: 'ip-as-logo-skill', desc: 'IP 吉祥物 Logo 设计技能', url: 'https://github.com/s1dashu/ip-as-logo-skill', badge: 'star', stars: '6874' },
      { name: 'remove-ai-watermarks', desc: '去除图片视频的 AI 水印与溯源标记', url: 'https://github.com/wiltodelta/remove-ai-watermarks', badge: 'star', stars: '6757' },
      { name: 'floorplan-3d', desc: '户型图转 3D', url: 'https://github.com/wy51ai/floorplan-3d', badge: 'star', stars: '4232' },
      { name: 'mono-color-skill', desc: '单色编辑风图片生成技能', url: 'https://github.com/yanliudesign/mono-color-skill', badge: 'star', stars: '3823' },
      { name: 'reelbench-skills', desc: 'AI 视频学习与工具技能集', url: 'https://github.com/eternityspring/reelbench-skills', badge: 'both', stars: '1284' },
      { name: 'photoshop-mcp', desc: '用 MCP 控制 Photoshop，118 个工具', url: 'https://github.com/alisaitteke/photoshop-mcp', badge: 'star', stars: '1085' },
      { name: 'xianxia-visual-director', desc: '仙侠电影感画面生成技能', url: 'https://github.com/liyue-aigc/xianxia-visual-director', badge: 'both', stars: '613' },
      { name: 'ai-anime-series', desc: 'AI 动画单元剧，一句话出一集', url: 'https://github.com/10291124jcjc-dotcom/ai-anime-series', badge: 'both', stars: '605' },
      { name: 'guizang-yingzao-skill', desc: '古建筑照片转编辑风海报技能', url: 'https://github.com/op7418/guizang-yingzao-skill', badge: 'star', stars: '550' },
      { name: 'GPT-code-video-skills', desc: '代码生成视频技能包，662 个技能全整合', url: 'https://github.com/zhenbai123/GPT-code-video-skills', badge: 'star', stars: '349' },
      { name: 'xianxia-cinematic-video-director', desc: '仙侠分镜与视频连贯性导演技能', url: 'https://github.com/liyue-aigc/xianxia-cinematic-video-director', badge: 'both', stars: '285' },
      { name: 'video2x-qt6', desc: 'Video2X 视频超分放大 GUI', url: 'https://github.com/k4yt3x/video2x-qt6', badge: 'both', stars: '224' },
      { name: 'HuanHua-Canvas', desc: '幻画 AI 绘画画布', url: 'https://github.com/VisualLex/HuanHua-Canvas', badge: 'both', stars: '77' },
      { name: 'video-recreation', desc: '视频复刻技能', url: 'https://github.com/beisedebug/video-recreation', badge: 'both', stars: '32' },
      { name: 'baoyu-design', desc: '本地跑 Claude Design 的 Agent 技能', url: 'https://github.com/zaz52/baoyu-design', badge: 'both', stars: '1' },
      { name: 'openfilm', desc: '开源 AI 视频 Agent，编码 Agent 变视频 Agent', url: 'https://github.com/openfilm/openfilm', badge: 'star', stars: '1.1万' },
      { name: 'popost', desc: 'AI 复刻爆款视频和图文，200+ 模板', url: 'https://github.com/PopostAI/popost', badge: 'star', stars: '8675' },
      { name: 'vane-gpt-image-skills', desc: 'GPT Image 好玩又能用的开源玩法合集', url: 'https://github.com/VaneAi888/vane-gpt-image-skills', badge: 'star', stars: '2600' },
    ],
  },
  {
    emoji: '📱', name: '内容创作与自媒体',
    tools: [
      { name: 'wechat-article-exporter', desc: '公众号文章批量下载，含阅读量评论数据', url: 'https://github.com/wechat-article/wechat-article-exporter', badge: 'both', stars: '1.3万' },
      { name: 'douyin-downloader', desc: '抖音视频单条 / 主页批量下载', url: 'https://github.com/jiji262/douyin-downloader', badge: 'both', stars: '1.3万' },
      { name: 'AIHOT', desc: '自己找热点自己写日报的热点站框架', url: 'https://github.com/KKKKhazix/AIHOT', badge: 'star', stars: '1.2万' },
      { name: 'guizang-social-card-skill', desc: '小红书轮播图 + 公众号封面生成技能', url: 'https://github.com/op7418/guizang-social-card-skill', badge: 'star', stars: '8504' },
      { name: 'Easel', desc: '社媒 AI Agent：追热点、做内容、多平台发布', url: 'https://github.com/ZJU-REAL/Easel', badge: 'both', stars: '5380' },
      { name: 'creatorhub', desc: '11 平台 AI 创作与矩阵工作台', url: 'https://github.com/3441293738/creatorhub', badge: 'star', stars: '5024' },
      { name: 'gzh-design-skill', desc: 'Markdown 一键排成公众号精致 HTML', url: 'https://github.com/isjiamu/gzh-design-skill', badge: 'star', stars: '4611' },
      { name: 'GEOFlow', desc: '开源 GEO 内容工程与多站分发平台', url: 'https://github.com/yaojingang/GEOFlow', badge: 'both', stars: '4289' },
      { name: 'MultiPost-Extension', desc: '一篇文章多平台一键发布插件', url: 'https://github.com/leaperone/MultiPost-Extension', badge: 'both', stars: '3989' },
      { name: 'md2wechat-skill', desc: '公众号创作发布 CLI：排版配图建草稿', url: 'https://github.com/geekjourneyx/md2wechat-skill', badge: 'star', stars: '3845' },
      { name: 'mdldm-maitian', desc: '自媒体多平台发布中控与数据监控', url: 'https://github.com/CzzzzzzJ/mdldm-maitian', badge: 'both', stars: '3047' },
      { name: 'wechat-intelligence-hub', desc: '本地微信情报系统：聊天检索 / 日报 / 跟进', url: 'https://github.com/Rion-Wu-tech/wechat-intelligence-hub', badge: 'both', stars: '2916' },
      { name: 'creator-buddy', desc: '跨平台内容搜索与爆款趋势研究技能', url: 'https://github.com/SpaceZephyr/creator-buddy', badge: 'star', stars: '2109' },
      { name: 'social-media-copilot', desc: '小红书 / 抖音 / 快手数据采集插件', url: 'https://github.com/iszhouhua/social-media-copilot', badge: 'star', stars: '1418' },
      { name: 'chubbyskills', desc: '中文全渠道内容采集进知识库的 14 个技能', url: 'https://github.com/chubbyguan/chubbyskills', badge: 'star', stars: '1380' },
      { name: 'douyin-auto-fire', desc: '抖音自动续火花，定时发送免服务器', url: 'https://github.com/unmev/douyin-auto-fire', badge: 'both', stars: '482' },
      { name: 'wechat-ai-memory', desc: '本地微信个人记忆库，归档导出聊天上下文', url: 'https://github.com/ikevss/wechat-ai-memory', badge: 'both', stars: '372' },
      { name: 'wechat-style-extractor', desc: '从公众号文章提取可复用排版模板', url: 'https://github.com/sennkuwu/wechat-style-extractor', badge: 'star', stars: '165' },
      { name: 'lieflat-cards', desc: '文字转克制编辑感图文卡片', url: 'https://github.com/larashero3-dotcom/lieflat-cards', badge: 'star', stars: '30' },
      { name: 'yunn-workbench', desc: '本地 AI 内容工作台：RSS 阅读选题草稿', url: 'https://github.com/Yunshiro/yunn-workbench', badge: 'star', stars: '13' },
      { name: 'DouYinSparkFlow', desc: '抖音续火花图形化工具，支持 Docker', url: 'https://github.com/zaz52/DouYinSparkFlow', badge: 'fork', stars: '0' },
      { name: 'viral-topic-distill', desc: '找爆款出选题，粘贴链接一键复刻', url: 'https://github.com/lonely-dance-lab/viral-topic-distill', badge: 'star', stars: '648' },
      { name: 'social-account-doctor', desc: '自媒体账号体检+爆款拆解，找对标出仿写稿', url: 'https://github.com/JuneYaooo/social-account-doctor', badge: 'star', stars: '456' },
      { name: 'wechat-draft-push', desc: '一条命令把文章推进公众号草稿箱', url: 'https://github.com/YeJe-cpu/wechat-draft-push', badge: 'star', stars: '20' },
    ],
  },
  {
    emoji: '📄', name: '办公与文档',
    tools: [
      { name: 'ppt-master', desc: '文档 / 主题转原生可编辑 PPT', url: 'https://github.com/hugohe3/ppt-master', badge: 'both', stars: '8.4万' },
      { name: 'humanizer', desc: '去除文本 AI 痕迹的写作技能（英文版）', url: 'https://github.com/blader/humanizer', badge: 'both', stars: '8.0万' },
      { name: 'PDFMathTranslate', desc: 'PDF 论文翻译，保留排版与公式', url: 'https://github.com/PDFMathTranslate/PDFMathTranslate', badge: 'star', stars: '3.9万' },
      { name: 'Filee', desc: '离线文件格式转换，300+ 格式拖拽搞定', url: 'https://github.com/KnifeLemon/Filee', badge: 'star', stars: '3.6万' },
      { name: 'OfficeCLI', desc: '为 AI Agent 而生的 Office 命令行套件', url: 'https://github.com/iOfficeAI/OfficeCLI', badge: 'star', stars: '3.4万' },
      { name: 'Humanizer-zh', desc: '消除中文文本的 AI 痕迹', url: 'https://github.com/op7418/Humanizer-zh', badge: 'star', stars: '2.5万' },
      { name: 'writing-dna-skill', desc: '蒸馏复刻任意写作风格', url: 'https://github.com/larashero3-dotcom/writing-dna-skill', badge: 'star', stars: '3508' },
      { name: 'ai-flavor-remover', desc: '一键去除 AI 味，文字更自然', url: 'https://github.com/hylarucoder/ai-flavor-remover', badge: 'star', stars: '1223' },
      { name: 'linkit', desc: 'AI 书签管理器，本地优先带语义搜索', url: 'https://github.com/blue-idea/linkit', badge: 'star', stars: '429' },
      { name: 'novelforge-ai', desc: '本地 AI 小说写作工作台', url: 'https://github.com/xdgf558/novelforge-ai', badge: 'both', stars: '2' },
    ],
  },
  {
    emoji: '🎬', name: '下载与影音娱乐',
    tools: [
      { name: 'yt-dlp', desc: '命令行音视频下载神器，支持上千站点', url: 'https://github.com/yt-dlp/yt-dlp', badge: 'star', stars: '21.5万' },
      { name: 'lx-music-desktop', desc: '开源音乐播放器，全网搜歌随便听', url: 'https://github.com/lyswhut/lx-music-desktop', badge: 'star', stars: '5.6万' },
      { name: 'LibreTV', desc: '一分钟搭建自己的影视站', url: 'https://github.com/LibreSpark/LibreTV', badge: 'both', stars: '2.8万' },
      { name: 'TVBoxOSC', desc: 'TVBox 影视仓客户端', url: 'https://github.com/j4Uq/TVBoxOSC', badge: 'both', stars: '1.9万' },
      { name: 'awesome-zhuiju-free', desc: '免费追剧资源指南，每日检测有效性', url: 'https://github.com/laoma528/awesome-zhuiju-free', badge: 'star', stars: '1.8万' },
      { name: 'libreget', desc: '开源下载管理器，支持 1800+ 站点', url: 'https://github.com/OpenSelena/libreget', badge: 'star', stars: '7913' },
      { name: 'Telegram-Media-Downloader', desc: '下载 Telegram 网页版图片视频的脚本', url: 'https://github.com/Neet-Nestor/Telegram-Media-Downloader', badge: 'star', stars: '6991' },
      { name: 'QzoneArchive', desc: 'QQ 空间动态照片视频本地归档', url: 'https://github.com/Gaoshu705/QzoneArchive', badge: 'both', stars: '1329' },
      { name: 'HGhub', desc: 'YellowFruit 第三方客户端', url: 'https://github.com/youyukongzhong/HGhub', badge: 'both', stars: '164' },
      { name: 'video-xz', desc: '音视频下载工具（Fork 收藏）', url: 'https://github.com/zaz52/video-xz', badge: 'fork', stars: '0' },
    ],
  },
  {
    emoji: '🛒', name: '电商 · 求职 · 运营自动化',
    tools: [
      { name: 'xianyu-auto-reply', desc: '闲鱼自动回复 + 自动发货客服系统', url: 'https://github.com/zhinianboke/xianyu-auto-reply', badge: 'both', stars: '8670' },
      { name: 'geekgeekrun', desc: 'BOSS 直聘求职自动化，海投开聊全自动', url: 'https://github.com/geekgeekrun/geekgeekrun', badge: 'star', stars: '3407' },
      { name: 'xianyu-super-butler', desc: '闲鱼自动回复的现代化 UI 二开版', url: 'https://github.com/Mxucc/xianyu-super-butler', badge: 'star', stars: '2467' },
      { name: 'xhs-virtual-product', desc: '小红书虚拟产品运营工具', url: 'https://github.com/chenjin-cmd/xhs-virtual-product', badge: 'star', stars: '1023' },
      { name: 'XActions', desc: 'X 自动化工具箱：抓取 / CLI / MCP 免付费 API', url: 'https://github.com/nirholas/XActions', badge: 'star', stars: '685' },
      { name: 'FishAgent', desc: '闲鱼 AI 运营平台：客服 / 发货 / 多账号', url: 'https://github.com/chemmhi/FishAgent', badge: 'both', stars: '645' },
      { name: 'JobPilot', desc: 'BOSS 直聘求职自动化 Agent', url: 'https://github.com/MaTouNB/JobPilot', badge: 'star', stars: '36' },
      { name: 'x-mutual-checker', desc: '检测谁取关了你的 X 账号', url: 'https://github.com/lonly2010/x-mutual-checker', badge: 'star', stars: '20' },
      { name: 'QySuperBot', desc: '聚合 Telegram / QQ / 币安聊天室的超级 Bot', url: 'https://github.com/qianyubtc/QySuperBot', badge: 'star', stars: '8' },
      { name: 'ContractTradingTool', desc: '合约指标助手', url: 'https://github.com/qianyubtc/ContractTradingTool', badge: 'star', stars: '5' },
      { name: 'HuTu-X-Automation-Tool', desc: 'X 自动化工具', url: 'https://github.com/HuTuumr/HuTu-X-Automation-Tool', badge: 'star', stars: '4' },
      { name: 'Together-bot', desc: '聚合聊天室消息同步 Bot', url: 'https://github.com/zaz52/Together-bot', badge: 'fork', stars: '0' },
      { name: 'WeFriends', desc: '微信好友检测：谁删了你一目了然', url: 'https://github.com/zaz52/WeFriends', badge: 'fork', stars: '0' },
    ],
  },
  {
    emoji: '🌐', name: '网络 · 代理 · 自托管',
    tools: [
      { name: 'clash-verge-rev', desc: '现代化代理客户端，Win / Mac / Linux 全平台', url: 'https://github.com/clash-verge-rev/clash-verge-rev', badge: 'both', stars: '16.4万' },
      { name: 'fanqiang', desc: '科学上网工具合集', url: 'https://github.com/bannedbook/fanqiang', badge: 'both', stars: '5.9万' },
      { name: 'FreeDomains', desc: '免费域名领取', url: 'https://github.com/stackryze/FreeDomains', badge: 'star', stars: '1.6万' },
      { name: 'vpngate-auto-sub', desc: 'VPN Gate 节点自动转 Mihomo 订阅', url: 'https://github.com/erick-hj010/vpngate-auto-sub', badge: 'star', stars: '699' },
      { name: 'cloud-mail', desc: '基于 Cloudflare 的一站式邮箱服务', url: 'https://github.com/zaz52/cloud-mail', badge: 'fork', stars: '0' },
    ],
  },
  {
    emoji: '🛠️', name: '开发与建站',
    tools: [
      { name: 'Scrapling', desc: '强力网页抓取框架，从单请求到全站爬取', url: 'https://github.com/D4Vinci/Scrapling', badge: 'star', stars: '10.9万' },
      { name: 'Hover', desc: 'CSS3 悬停特效合集，复制即用', url: 'https://github.com/IanLunn/Hover', badge: 'star', stars: '2.9万' },
      { name: 'magicui', desc: 'React 动效组件库，复制粘贴即用', url: 'https://github.com/magicuidesign/magicui', badge: 'star', stars: '2.4万' },
      { name: 'leak-check', desc: '数据查询 API 服务', url: 'https://github.com/garinasset/leak-check', badge: 'star', stars: '1.1万' },
      { name: 'liquid-glass', desc: 'React 液态玻璃 WebGL 组件', url: 'https://github.com/bilalgursen/liquid-glass', badge: 'star', stars: '6513' },
      { name: 'CAD-MCP', desc: 'CAD 的 MCP 服务器', url: 'https://github.com/daobataotie/CAD-MCP', badge: 'star', stars: '779' },
      { name: 'pibrowse', desc: '开源浏览器多账号工作区', url: 'https://github.com/aronhy/pibrowse', badge: 'star', stars: '391' },
      { name: 'cad-skills', desc: '让 Agent 学会用 AutoCAD 的技能包', url: 'https://github.com/delancy827/cad-skills', badge: 'star', stars: '178' },
      { name: 'christmas-tree', desc: '3D 交互圣诞树，手势控制粒子形态', url: 'https://github.com/zaz52/christmas-tree', badge: 'fork', stars: '0' },
    ],
  },
  {
    emoji: '📚', name: '资源合集与学习',
    tools: [
      { name: 'edit', desc: 'FMHY 免费资源站的编辑仓库', url: 'https://github.com/fmhy/edit', badge: 'star', stars: '1.3万' },
      { name: 'bazi-skill', desc: '四柱八字命理分析技能', url: 'https://github.com/jinchenma94/bazi-skill', badge: 'star', stars: '4422' },
      { name: 'shiji-kb', desc: '《史记》知识库', url: 'https://github.com/baojie/shiji-kb', badge: 'star', stars: '3961' },
      { name: 'awesome-education', desc: '学生教育优惠软件与服务合集', url: 'https://github.com/lusfern/awesome-education', badge: 'star', stars: '2221' },
      { name: 'mapp-developer-guide', desc: 'LINUX DO 小程序开发指南', url: 'https://github.com/linux-do/mapp-developer-guide', badge: 'both', stars: '177' },
      { name: 'awesome-chatgpt-prompts-zh', desc: 'ChatGPT 中文调教指南', url: 'https://github.com/zaz52/awesome-chatgpt-prompts-zh', badge: 'fork', stars: '0' },
      { name: 'GeniusFKoai', desc: 'Fork 收藏项目，暂无简介', url: 'https://github.com/zaz52/GeniusFKoai', badge: 'fork', stars: '0' },
    ],
  },
];
