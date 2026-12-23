# 桌面版（Electron）打包说明

仓库里的 `desktop/app/` 是完整的 Electron 主进程工程；`index.html` 由工作流从 `game/index.html` 同步过来。

> 注意：仓库内的 `index.html` 是「CDN 依赖版」，打包出来运行**需要联网**。
> Release 里分发的 148 MB 包里用的是「离线内嵌版」（内嵌 `vendor.js` + `assets.js`，资源全部本地化），断网可玩。

## 自己打一个

```bash
cd desktop
npm init -y
npm i -D electron@45 @electron/packager@20 resedit

# 若 electron 二进制下载失败（直连 GitHub 被卡），手动拉镜像：
# https://cdn.npmmirror.com/binaries/electron/45.8.2/electron-v45.8.2-win32-x64.zip
# 解压到 node_modules/electron/dist，并写入 path.txt

npx electron-packager ./app 星港风云 \
  --platform=win32 --arch=x64 \
  --asar --icon=./icon.ico \
  --app-version=1.0.0 \
  --app-copyright "Fan-made Demo · Not affiliated with Rockstar Games"
```

产物在 `星港风云-win32-x64/`，改名后直接 zip 分发即可。

## 主进程做了什么

- 单实例锁：重复启动只把已有窗口提到前台
- 无菜单栏、1600 × 900 窗口、深色底 `#04070d` 防白闪
- `F11` / `Alt+Enter` 全屏
- 外链一律交给系统浏览器，禁止窗口内跳转到非 `file:` 页面
- `contextIsolation: true` + `sandbox: true` + 无 `nodeIntegration`，preload 只暴露 `STARPORT_DESKTOP` 标识
- `SP_E2E=1` 时自动跑一遍验收脚本（模型数量 / 引导 / 修改器 / 地图）后退出，用于发布前回归
