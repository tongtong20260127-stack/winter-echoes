# v1.6 上传到 GitHub Pages 指南

仓库：`tongtong20260127-stack/winter-echoes`

## 1. 解压

下载 ZIP 并解压。打开解压后的 `winter-echoes-game` 文件夹。**不要把 ZIP 文件本身上传到仓库**，GitHub Pages 不会自动解压它。

## 2. 更新仓库根目录文件

打开 GitHub 仓库的 `main` 分支根目录，选择 `Add file → Upload files`，上传并提交以下文件：

- `index.html`
- `app.js`
- `styles.css`
- `README.md`
- `GITHUB_PAGES_GUIDE.md`

这些文件要直接位于仓库根目录，不能再套一层 `winter-echoes-game/`。

## 3. 补齐 assets 目录

如果仓库里还没有这些目录，可以先用 `Add file → Create new file` 创建占位文件：

- `assets/UPLOAD-HERE.txt`
- `assets/characters/UPLOAD-HERE.txt`
- `assets/audio/UPLOAD-HERE.txt`
- `assets/scenes/UPLOAD-HERE.txt`

提交后，GitHub 就会显示这些目录。随后分别进入对应目录，点击 `Add file → Upload files`，上传相应文件。完成后可以删除这些 `UPLOAD-HERE.txt` 占位文件：

### `assets/` 根目录

- `favicon.svg`

### `assets/characters/`

- `zhang-jiacan.png`
- `hu-dongming.png`
- `zhang-hanbai.png`
- `liu-jiaqi.png`
- `hu-hanyu.png`
- `tongtong.png`

### `assets/audio/`

- `track-1.mp3`
- `track-2.mp3`

### `assets/scenes/`

- `activity-room.svg`
- `archive-room.svg`
- `campus-winter.svg`
- `chemistry-lab.svg`
- `editorial-room.svg`
- `greenhouse.svg`
- `physics-hall.svg`

**关键：** 上传每一批文件之前，先进入它们应该所在的目录。不要把所有图片和音频都放在仓库根目录。若整个 `assets` 文件夹拖放时又显示 `This file is hidden`，改用 `choose your files` 逐批选普通文件，不要拖放整个文件夹。文件名大小写和目录层级必须保持一致。

GitHub 官方文档说明，网页端单次最多上传 100 个文件，单个文件上限为 25 MiB；本项目的音频文件均低于该限制。可参考：<https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository>

## 4. 确认目录结构

上传完成后，仓库应当类似这样：

```text
winter-echoes/
├── index.html
├── app.js
├── styles.css
├── README.md
├── GITHUB_PAGES_GUIDE.md
└── assets/
    ├── favicon.svg
    ├── characters/
    │   ├── zhang-jiacan.png
    │   ├── hu-dongming.png
    │   ├── zhang-hanbai.png
    │   ├── liu-jiaqi.png
    │   ├── hu-hanyu.png
    │   └── tongtong.png
    ├── audio/
    │   ├── track-1.mp3
    │   └── track-2.mp3
    └── scenes/
        ├── activity-room.svg
        ├── archive-room.svg
        ├── campus-winter.svg
        ├── chemistry-lab.svg
        ├── editorial-room.svg
        ├── greenhouse.svg
        └── physics-hall.svg
```

## 5. 检查 Pages 设置

在仓库中打开 `Settings → Pages`。将发布来源设为 `Deploy from a branch`，分支选 `main`，目录选 `/(root)`，保存。等 GitHub Pages 完成部署后，访问：

`https://tongtong20260127-stack.github.io/winter-echoes/`

如果页面打开但图片或音乐缺失，优先检查第 4 步的目录结构和文件名，不要改动 HTML 中的 `./assets/...` 相对路径。

## 6. 旧版本与存档

 v1.6 保留原来的 11 章主线、角色支线、知识图鉴、音乐与本地存档。旧存档登录时会自动补上潼潼的默契字段；通常不需要删除账号或清空浏览器存档。
