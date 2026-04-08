# Prank Reveal Web

一个无害、纯前端的戏剧化整蛊揭晓网页，适配手机和电脑浏览器。

## 页面流程

1. 打开页面，显示大字提示：
   `点击屏幕，将为你揭露西政最沙雕的人`
2. 点击页面后，提示文字淡出
3. 中央照片缓慢浮现，从模糊到清晰
4. 照片完全展示后，触发前端碎屏特效
5. 页面停留在最终画面
6. 点击 `重新播放` 可重复整蛊

## 项目结构

- `index.html`：页面结构
- `styles.css`：样式、布局、动画
- `script.js`：流程控制、碎屏特效、重播
- `images/friend-photo.png`：当前使用的朋友照片
- `images/friend-photo.svg`：占位图，可随时替换
- `start_server.py`：本地启动脚本
- `.nojekyll`：方便 GitHub Pages 部署

## 本地运行

### 方式一

```bash
cd /Users/levixu/Documents/PythonTest/prank_reveal_web
python3 start_server.py
```

### 方式二

```bash
cd /Users/levixu/Documents/PythonTest/prank_reveal_web
python3 -m http.server 8000
```

打开浏览器访问：

```text
http://127.0.0.1:8000
```

如果手机和电脑在同一个 Wi‑Fi 下，也可以用终端里显示的局域网地址访问。

## 你需要替换哪张图片

当前项目已经接入的图片在这里：

- `images/friend-photo.png`

占位图在这里：

- `images/friend-photo.svg`

最简单的替换方法：

1. 把你的朋友照片放进 `images/` 文件夹
2. 建议命名为：

```text
friend-photo.jpg
```

3. 修改 `index.html` 中这句：

```html
<img class="friend-photo" id="friendPhoto" src="./images/friend-photo.png" alt="揭晓照片">
```

改成：

```html
<img class="friend-photo" id="friendPhoto" src="./images/friend-photo.jpg" alt="揭晓照片">
```

## GitHub Pages 部署

这是一个纯静态网页项目，可以直接部署到 GitHub Pages。

上传这些文件到仓库根目录：

- `index.html`
- `styles.css`
- `script.js`
- `images/`
- `.nojekyll`

然后在 GitHub 仓库里：

1. 打开 `Settings`
2. 进入 `Pages`
3. 选择：
   - `Source`: `Deploy from a branch`
   - `Branch`: `main`
   - `Folder`: `/ (root)`
4. 保存

几分钟后会生成公开网址，任何网络都能访问。
