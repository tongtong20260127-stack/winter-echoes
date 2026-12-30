# 《雪落前的回声》v1.9 配音版 — GitHub Pages 上传指南

目标仓库：`tongtong20260127-stack/winter-echoes`

本包的游戏代码、剧情、样式和全部素材与 Vercel v1.9 配音版保持一致。GitHub Pages 会忽略 `vercel.json`，不影响静态网站运行。

## 一次性上传

1. 下载并解压本 ZIP。确认解压后能直接看到 `index.html`、`app.js`、`styles.css` 和 `assets/`，不要再套一层项目文件夹。
2. 打开 GitHub 仓库 `tongtong20260127-stack/winter-echoes`，切换到 `main` 分支。
3. 在仓库根目录选择 **Add file → Upload files**，将解压后的项目内容上传并提交。必须保留 `assets/` 下的子目录结构；不要把图片、音频散落到根目录。
4. 如果网页端不能一次拖入整个文件夹，可先上传根目录文件，再分别进入 `assets/audio/`、`assets/characters/`、`assets/scenes/` 上传对应文件。iPad 上若出现 `This file is hidden`，使用 **choose your files** 选择普通文件，不要拖动文件夹本身。
5. 进入仓库 **Settings → Pages**，选择 **Deploy from a branch**，分支设为 `main`，目录设为 `/(root)`，保存。

## 最终目录结构

```text
winter-echoes/
├── index.html
├── app.js
├── styles.css
├── README.md
├── GITHUB_PAGES_GUIDE.md
├── VERCEL_DEPLOY_GUIDE.txt
├── vercel.json
└── assets/
    ├── favicon.png
    ├── login-hero.jpg
    ├── audio/
    │   ├── track-1.mp3
    │   └── track-2.mp3
    ├── characters/
    │   ├── hu-dongming.png
    │   ├── hu-hanyu.png
    │   ├── liu-jiaqi.png
    │   ├── tongtong.png
    │   ├── zhang-hanbai.png
    │   └── zhang-jiacan.png
    └── scenes/
        ├── activity-room.jpg
        ├── archive-room.jpg
        ├── campus-winter.jpg
        ├── chemistry-lab.jpg
        ├── editorial-room.jpg
        ├── greenhouse.jpg
        └── physics-hall.jpg
```

## 版本说明

- 本版为 v1.9 配音与剧情播放模式。
- 主线、旁白、角色支线对白逐句接入 Web Speech API；角色音色优先按设备可用的中文系统语音分配，并结合音高、语速参数区分。具体音色取决于访问者设备。
- 剧情界面提供「播放完配音后自动到下一篇」和「手动跳过到下一篇」两种模式。
- 自动模式在当前台词朗读完成后推进；遇到剧情选择或知识挑战会等待玩家操作。
- 音乐和游戏进度保存在访问者当前浏览器中。GitHub Pages 是静态托管，不会把不同设备的本地存档自动同步。

部署后网址通常为：`https://tongtong20260127-stack.github.io/winter-echoes/`

如果页面能打开但图片或音乐缺失，请重点检查 `assets` 的目录层级与文件名是否保持原样。
