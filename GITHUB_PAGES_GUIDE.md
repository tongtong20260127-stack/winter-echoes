# Winter Echoes：GitHub Pages 最简部署指南

## 1. 创建仓库

在 GitHub 登录自己的账号，选择 **New repository**：

- Repository name：`winter-echoes`
- Visibility：**Public**（GitHub Free 的 Pages 需要公开仓库）
- README：可以不勾选（本压缩包已经包含 README）
- 点击 **Create repository**

## 2. 一次性上传游戏文件

进入新仓库的 Code 页面：

1. 点击 **Add file → Upload files**。
2. 解压本压缩包。
3. 选中解压后目录中的**全部内容**上传（包括 `index.html`、`styles.css`、`app.js`、`assets`、`.nojekyll`；不要只上传外层文件夹）。
4. 等待上传完成，点击 **Commit changes**。

检查仓库首页能直接看到 `index.html`，并且能看到 `assets` 文件夹。

## 3. 开启 GitHub Pages

进入仓库 **Settings → Pages**：

- Build and deployment → Source：选择 **Deploy from a branch**
- Branch：选择 **main**
- Folder：选择 **/(root)**
- 点击 **Save**

等待 GitHub Actions / Pages 完成发布。首次发布可能需要几分钟。

## 4. 网站地址

此仓库是 Project site，地址格式为：

`https://你的GitHub用户名.github.io/winter-echoes/`

如果账号仍是 `tongtong20260127-stack`，则地址是：

`https://tongtong20260127-stack.github.io/winter-echoes/`

这不是一个全新的独立域名，而是在现有 `用户名.github.io` 域名下增加一个项目路径。GitHub 每个账号通常只有一个 User site，但可以有多个 Project sites。

## 5. 更新游戏

以后修改游戏时，在仓库中上传修改后的文件并覆盖旧文件，提交后 Pages 会自动重新发布。

## 注意

- GitHub Pages 是静态托管；本游戏使用 HTML/CSS/JavaScript，无需服务器或数据库。
- 游戏存档保存在玩家当前浏览器的 localStorage 中，不会自动跨设备同步。
- 仓库公开，游戏源代码和图片、音乐资源也会公开；不要上传个人隐私或真实账号密码。
- `styles.css` 中的冬日校园参考背景图仍引用原先的外部图片地址。如果该图片源在某个网络环境下无法访问，页面仍有渐变背景作为后备，但参考图不会显示。
- 原知识库链接仍指向 `https://tongtong20260127-stack.github.io/`。
- GitHub Pages 在中国大陆的实际访问稳定性需要用普通家庭宽带和手机流量实测；不能仅凭原知识库可访问就保证新项目路径一定可访问。
