# Winter Echoes v1.14 · GitHub Pages 上传指南

仓库：`tongtong20260127-stack/winter-echoes`  
目标地址：`https://tongtong20260127-stack.github.io/winter-echoes/`

## 上传 v1.14

1. 解压完整 ZIP。
2. 将解压目录中的**全部内容**上传并覆盖仓库 `main` 分支根目录；不要把外层文件夹再套进仓库。
3. 必须同时上传 `index.html`、`app.js`、`styles.css`、`sw.js`、`locales-content.js`、`locales-ui.js`、配置/说明文件和完整 `assets/` 文件夹。
4. 保留 `assets/audio/`、`assets/characters/`、`assets/scenes/` 的原有层级和文件名。不要只更新 `app.js`，否则页面会缺少语言包。
5. 在仓库 `Settings → Pages` 中确认发布来源为 `Deploy from a branch`、分支 `main`、目录 `/(root)`。

## 三语功能与兼容性

- 启动页与游戏顶部均可选择中文、English、日本語；语言选择保存在当前浏览器。
- 主线、支线、知识题、图鉴、人物资料和界面均随语言切换。已有账号与游戏进度数据结构保持不变。
- 配音通过浏览器/设备的 Web Speech API 朗读，并设置为 `zh-CN`、`en-US` 或 `ja-JP`。实际可用音色取决于设备系统语音；若缺少相应语言的声音包，浏览器可能回退或无法提供该语种声音。
- Service Worker 缓存版本为 v1.14，新增的两个语言脚本也会加入核心文件缓存。更新后首次打开请保持联网并正常刷新一次。
- 不要清除 Safari 网站数据，否则可能删除保存在本机的玩家档案和进度。

---

## 历史版本资料：v1.11 GitHub Pages 上传指南

仓库：`tongtong20260127-stack/winter-echoes`
目标地址：`https://tongtong20260127-stack.github.io/winter-echoes/`

> 本指南用于将 v1.11 修复版上传到 GitHub Pages。当前 ZIP 已包含完整网站与素材。

## 1. 上传根目录文件

解压 ZIP 后，将以下文件放在仓库 `main` 分支根目录，不要再套一层同名文件夹：

- `index.html`
- `app.js`
- `styles.css`
- `sw.js`
- `README.md`
- `GITHUB_PAGES_GUIDE.md`
- `VERCEL_DEPLOY_GUIDE.txt`

## 2. 上传素材目录

保持 ZIP 中的目录层级和文件名：

- `assets/`：`favicon.png`、`login-hero.webp`
- `assets/scenes/`：`activity-room.webp`、`archive-room.webp`、`campus-winter.webp`、`chemistry-lab.webp`、`editorial-room.webp`、`greenhouse.webp`、`physics-hall.webp`
- `assets/characters/`：六张透明 WebP 角色立绘
- `assets/audio/`：`track-1.mp3`、`track-2.mp3`

旧版 JPG 背景文件已被 WebP 替换。更新时请删除仓库中旧的同名 JPG，不要让新旧版本混在一起。

## 3. 最终目录结构

```text
winter-echoes/
├── index.html
├── app.js
├── styles.css
├── sw.js
├── README.md
├── GITHUB_PAGES_GUIDE.md
├── VERCEL_DEPLOY_GUIDE.txt
└── assets/
    ├── favicon.png
    ├── login-hero.webp
    ├── audio/
    │   ├── track-1.mp3
    │   └── track-2.mp3
    ├── characters/
    │   └── 六张角色 WebP 立绘
    └── scenes/
        └── 七张校园场景 WebP 背景
```

## 4. GitHub Pages 设置

进入仓库 `Settings → Pages`，发布来源选 `Deploy from a branch`，分支选 `main`，目录选 `/(root)`。部署完成后访问上方目标地址。

## 5. v1.11 变更

- 音乐顺序为曲目 2 → 曲目 1 → 循环。
- 场景背景使用双层图片交叉切换，新图加载完成后才替换旧图。
- 人物立绘在需要切换前进行预载；六张透明角色图改用 WebP，合计从约 3.83 MB 缩减至约 0.69 MB；下一章资源会在浏览器空闲时低优先级预热。
- 平板设备减少持续背景动画和模糊滤镜，以降低滚动、换页和剧情切换时的卡顿。

## 6. 图片缓存说明

- Service Worker 使用相对路径注册，因此可以在 Vercel 根路径和 GitHub Pages 的 `/winter-echoes/` 子路径下工作。
- `sw.js` 的作用范围只限于本项目目录，不会影响同域名下的其他 GitHub Pages 项目。
- 首次访问仍需下载启动页所需资源；剧情场景图会在进入故事/切换章节时按需加载。成功加载的图片会写入浏览器缓存，后续访问优先复用缓存。
- 浏览器首次安装 Service Worker 后，建议正常联网刷新一次，再测试重复访问和离线图片缓存。
- 正常更新版本不会清除玩家的 `localStorage` 档案与剧情进度。

更新角色立绘格式后，如仓库仍保留以下旧 PNG，可以在上传 WebP 后删除它们（它们已不再被代码引用）：
- `assets/characters/hu-dongming.png`
- `assets/characters/hu-hanyu.png`
- `assets/characters/liu-jiaqi.png`
- `assets/characters/tongtong.png`
- `assets/characters/zhang-hanbai.png`
- `assets/characters/zhang-jiacan.png`


## v1.12 更新注意

- 将解压后的全部文件覆盖上传到仓库 `main` 根目录，保留 `assets/audio`、`assets/characters`、`assets/scenes` 目录结构。
- 确认 `app.js`、`styles.css`、`sw.js`、`README.md` 均已替换；本版本 `sw.js` 缓存版本为 v1.12。
- 六张人物立绘使用 `.webp`，不要恢复旧 `.png` 引用。
- 不要清除 Safari 网站数据，以免删除本地游戏存档。
