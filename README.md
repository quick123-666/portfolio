# Personal Portfolio · Bento

**暗色 + 琥珀暖橙** 的 Bento Grid 风格个人作品集，零依赖、3 个文件、可直接部署。

```
portfolio/
├── index.html   ← bento 结构（11 个 tile）
├── styles.css   ← 暖暗调 + 琥珀色 + 磁贴网格
├── script.js    ← 辉光跟随鼠标 / 滚动入场
└── README.md    ← 你正在看
```

## 布局速览

桌面端 4 列磁贴网格，每个 tile 占不同宽度/高度：

```
+--------------------------+---------+
|                          |  现在   |
|   HERO (3×3)             |  (1×3)  |
|                          |         |
|                          |         |
+--------+--------+--------+--------+
| 关于  | 主用工具 | 数字   |  ...   |
| (2×2) | (1×2)   | (1×2)  |        |
+--------+--------+--------+--------+
|              |  项目 3   |  项目 4 |
|  FEATURED    +-----------+---------+
|  (2×3)       | 项目 5     | 项目 6  |
|              +-----------+---------+
+--------------------------------------+
|  联系 (4×2)                          |
+--------------------------------------+
```

**响应式：**
- 桌面 ≥ 900px：4 列
- 平板 560–900px：2 列
- 手机 < 560px：1 列堆叠

## 本地预览

```bash
cd portfolio
python -m http.server 8080
# 访问 http://localhost:8080
```

或直接双击 `index.html`。

## 自定义清单

`index.html` 里所有要改的地方都标了 `<!-- TODO: -->`，**全文搜 `TODO` 全部找到**。

主要改：

| 位置 | 改什么 |
| --- | --- |
| `<head>` 里的 `<title>` / `<meta>` | 标题、描述、社交分享 |
| 导航 `.nav-logo` 里的 `your-handle` | 你的 ID |
| Hero 的 `tile-eyebrow` | 状态文字（"Available for new work · 2026"） |
| Hero 的 `hero-title` / `hero-tagline` | 名字、定位 |
| Hero 的 4 个社交链接 | GitHub / X / Email / Blog |
| "现在" tile | 在做 / 在读 / 在想 |
| "关于" tile | 自我介绍 + 所在地 + 角色 |
| "主用工具" tile | 技能标签（按熟练度排序） |
| "数字" tile | 年限 / 项目数 / 其它数字 |
| "重点项目" tile | 主项目的名字、描述、链接、标签 |
| 5 个 `.tile-project` | 项目卡片（每个带颜色色带 `--band`） |
| "联系" tile | 4 个联系方式 |

## 调整视觉

`styles.css` 顶部 `:root` 是主题变量：

```css
:root {
  --bg: #0c0907;          /* 主背景（暖色暗调） */
  --tile: #16120d;        /* 磁贴底色 */
  --text: #f5ede0;        /* 主文字 */
  --text-muted: #a89886;  /* 次要文字 */
  --accent: #ff9a3c;      /* 琥珀色主调 */
  --accent-deep: #ff6b35; /* 深橙（hover/重点） */
  --radius: 18px;         /* 磁贴圆角 */
}
```

**改主色？** 只改 `--accent` 一个变量，整站所有琥珀色都跟着变。

**换风格色？** 比如想换成蓝紫：
- `--accent: #7c5cff`
- `--accent-deep: #5b3df0`
- `--accent-glow: rgba(124, 92, 255, 0.35)`
- 背景里的 radial gradient 也调一下（搜 `rgba(255, 154, 60` 替换）

**调整磁贴跨度？** 搜 `.tile-hero { grid-column: span 3; grid-row: span 3; }` 那一段，4 列网格下你能改每个 tile 占多少格。

## 部署

任选一家免费服务，30 秒上线：
- **Cloudflare Pages**：连 GitHub → 选 main 分支 → 自动 HTTPS
- **Vercel / Netlify**：拖 `portfolio/` 整个目录进 dashboard
- **GitHub Pages**：推到仓库 → Settings → Pages

## 浏览器

现代浏览器（Chrome / Edge / Firefox / Safari 近两年）。
