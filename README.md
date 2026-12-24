# 南洋暗影：星港风云 · V3.0 白昼次世代版

**Nan Yang Shadow / Starport Street** —— 一个 320 KB 单文件 HTML 就能跑起来的开放世界犯罪题材动作 Demo。

![宣传图](assets/poster.png)

> 2028 年，南洋联邦。泡沫破裂后的星港，摩天楼与铁皮屋只隔一条街。
> 一个被冤枉入狱的前特警，一个从贫民窟爬出来的女黑客——
> 他们要在这座城市里，把当年那笔账，连本带利地算清楚。

---

## V3.0 白昼次世代版（V3.1）

| 模块 | V2.0 夜城 | V3.0 白昼 |
| --- | --- | --- |
| 天空 | 程序化夜空（星点 / 银河 / 流云） | **程序化白昼天空 Shader**：天穹渐变 + 太阳光晕精灵 + 三层 fbm 积云（受光面 / 暗部）+ 卷云丝 |
| 光照 | 冷调月光 + 粉紫补光 | **±10 月高度角暖白太阳主光**（方向 `(-190, 760, 150)`），中性环境光去蓝紫偏色，白昼蓝灰雾 |
| 阴影 | 2048² PCFSoft | **4096² PCFSoft** 实时投影，随玩家纹素对齐跟随 |
| 环境光遮蔽 | SSAO 强度 0.60 | **SSAO 强度 0.74**（墙角、车底、人缝更有体积感） |
| 楼宇 / 路面 | 深蓝夜景配色 | 浅混凝土 + 灰蓝玻璃幕墙、白天玻璃反光、浅灰人行道；曝光 1.30 → 1.06，泛光阈值 0.85 → 0.92 |
| 车辆 | 车漆标准 PBR | **清漆车漆**：clearcoat 0.95 + metalness 0.46 + roughness 0.26 + envMapIntensity 1.55，白天反射天空与楼宇 |
| 动作衔接 | 每次切动作 `reset()`，脚步相位跳变 | **循环动作（待机 / 走路 / 冲刺 / 蹲伏）切换不 reset、保持脚步相位连续**，交叉淡化 0.20–0.26 s；单次动作（射击 / 倒地 / 跳跃 / 近战）才从头起播；移动速度平滑系数 0.72 |
| 路人 | 300 名 | **400 名**（分区回收续流，全部使用 Quaternius 骨骼真人物） |
| 武器 | 6 把 | **8 把**：新增 **D50 手炮**、**M249 轻机枪** |
| 流畅度 | 固定渲染分辨率 | **动态分辨率**：帧耗 > 24 ms 自动阶梯降低内部渲染分辨率 |

![V3.1 白昼街景 · 400 路人与清漆车漆](assets/screenshots/v3-01-street.jpg)

![V3.1 白昼俯瞰 · 路口人流与车流](assets/screenshots/v3-02-aerial.jpg)

![V3.0 蓝天白云 · 仰拍楼群与太阳](assets/screenshots/v3-03-sky.jpg)

> 以上为无头 Chromium（SwiftShader 软件渲染）实拍，帧耗时约 3.7 s/帧；真实显卡上满帧运行。

---

## 这是什么

整个城市、400 名路人、140 辆载具、30 款车模、14 套骨骼真人物、17 段蒙皮动作、8 把武器、剧情任务、警匪追逃、三人联机竞技场、GPS 导航、新手引导、内置修改器，全部塞进一个 `game/index.html` 里。

不装引擎、不编译、不下载几十 G 的素材包：打开浏览器就是一座城。

| 项目 | 数据 |
| --- | --- |
| 主程序 | 单文件 HTML，320,707 字节（V3.1，与本地构建 sha256 一致） |
| 世界规模 | 1300 × 1300 m，11 × 11 路口网格 |
| 路人 | 400 名（分区回收续流） |
| 载具 | 140 辆（48 停车 + 92 动态车流 + 可用车模 30 款） |
| 角色动画 | Quaternius 14 套真人物模型 · 17 段蒙皮动作 |
| 画质 | 白昼天空 · HDR · SSAO · 5 级泛光 · 4096² 实时阴影 · 清漆车漆（V3.0） |
| 武器 | 8 把（M9 / MP7 / S12 / AK-12 / MR-700 / RPG-7 / D50 / M249） |
| 玩法 | 剧情主线 / 竞速 / 警匪星级追逃 / 三人六局竞技场 |

## 在线试玩

- **豆包在线网页版**：<https://4mngsbfpb14sd.doubao.link/app/app_17mfgpaffa6>
- **GitHub Pages**（需仓库 Settings → Pages 开启，分支 `main`、目录 `/ (root)`）：`https://xgbuhuixiaxue.github.io/starport-street/game/`
- **本地跑**（必须用 http，不能直接双击 html，ES Module 有 CORS 限制）：

```bash
cd game
python3 -m http.server 8080
# 浏览器打开 http://127.0.0.1:8080/
```

> 网页版需要联网：three.js 与全部模型走 jsDelivr CDN（已做三源回退：fastly → gcore → raw）。
> 想要完全离线，用 Release 里的 Windows 桌面版，资源已内嵌。

## 实机截图

新手引导 + 街景（首次进入自动弹出 13 步交互式教学，顶部是 GPS 导航条）：

![新手引导与街景](assets/screenshots/01-tutorial.png)

路人与动态车流同屏：

![街景人潮](assets/screenshots/02-crowd.png)

全域地图导航（左键设点，路网 BFS 自动规划，路线会同步到小地图与 3D 世界信标）：

![GPS 地图导航](assets/screenshots/03-gps-map.png)

内置修改器（`F4`）：10 个开关 + 14 个快捷按钮：

![修改器](assets/screenshots/04-trainer.png)

## 特性

- **一座真的能逛的城**：11 × 11 路口路网、摩天楼群、铁皮屋贫民区、高架、海岸线，路边有行人、车道有车流、路口有红绿灯。
- **400 名路人 + 140 辆车**：分区回收续流，玩家周围始终有人；每个路人都是带骨骼的真实蒙皮角色。
- **白昼次世代画质**：HDR 半浮点 → 深度 SSAO → 5 级降采样 Bloom → ACES 调色 + 反锐化 + 色散 + 暗角 + 颗粒，蓝天白云 + 太阳 + 4096² 实时阴影。
- **实体碰撞**：人车分离、碾压、连环爆炸、弹道命中部位判定。
- **电影化过场动画**：镜头运动 + 黑边 + 对话字幕，主线任务里穿插。
- **三人竞技场（对标 CS 团队死斗）**：按 `T` 开局，可自选武器、可单挑、可加 2 个人机，**六局定胜负**。
- **GPS 地图导航**：按 `M` 打开全域地图，左键设点、右键清除，路网 BFS 自动规划，屏幕顶部有转向箭头与距离，3D 世界里立着光柱信标。
- **新手引导**：13 步交互式教学，全部靠真实操作推进，`F1` 重播。
- **内置修改器**：`F4` 调出，10 个开关 + 14 个快捷按钮（无敌 / 无限弹药 / 一枪毙命 / 加钱 / 传送 / 刷车 / 刷敌人…）。

## 操作

| 操作 | 按键 |
| --- | --- |
| 移动 / 冲刺 / 跳 | `WASD` / `Shift` / `空格` |
| 开火 / 机瞄 / 近战 | `左键` / `右键` / `V` |
| 蹲伏（更稳） | `C` |
| 换弹 / 切枪 | `R` / `Q`、`1`-`8`、滚轮 |
| 上/下车 · 互动 | `F` · `E` |
| 切换主角 · 全域地图 | `Tab` · `M` |
| 三人对战 · 画面设置 | `T` · `P` |
| 地图设导航点 / 清除 | `M` 后左键点地图 / `N` |
| 修改器 / 新手引导 | `F4` / `F1` |
| 操作说明 / 暂停 | `H` / `ESC` |

**武器槽位**：`1` M9 手枪 · `2` MP7 冲锋枪 · `3` S12 战术霰弹 · `4` AK-12 突击步枪 · `5` MR-700 精确步枪 · `6` RPG-7 火箭筒 · `7` D50 手炮 · `8` M249 轻机枪

## 目录结构

```
starport-street/
├── game/
│   └── index.html          # 游戏本体（单文件，320 KB，CDN 依赖）
├── desktop/
│   ├── app/
│   │   ├── main.js         # Electron 主进程（单实例锁 / F11 全屏 / 外链拦截）
│   │   ├── preload.js      # 只暴露 STARPORT_DESKTOP 标识，零 Node 权限
│   │   ├── package.json
│   │   └── index.html      # 与 game/index.html 同构
│   └── README.md           # 桌面版打包说明
├── assets/
│   ├── poster.png
│   ├── poster-web.jpg
│   └── screenshots/        # 实机截图
├── docs/
│   └── 操作说明.md
└── LICENSE
```

## Windows 桌面版

去 **Releases → v3.0.0** 下载 `StarportStreet_V3.0_Desktop_win64.zip`（161,253,568 字节，约 154 MB），解压得到 `星港风云_桌面版_V3.0` 文件夹，双击里面的 `星港风云.exe`，免安装、断网可玩（全部模型贴图已内嵌进 `app.asar`）。

- 同一 Release 里的 `StarportStreet_V3.0_Web.html` 就是单文件网页版（320 KB，需联网加载 CDN 模型），与 `game/index.html` 内容一致。
- 内置 Chromium（Electron 45），不需要浏览器、不需要联网；窗口 1600×900，`F11` / `Alt+Enter` 全屏。
- 首次运行若弹出 SmartScreen「已保护你的电脑」：点 **更多信息 → 仍要运行**（个人项目未购买代码签名证书，非病毒）。
- 只有「三人联机竞技场」的线上对战需要联网（单机 + 2 个人机无需网络）。

历史版本：v2.0.0（夜城版）、v1.0.0（原始版）均在 Releases 页。

想自己打一个？见 [`desktop/README.md`](desktop/README.md)。

## 技术栈

- **three.js r160**（ES Module + jsDelivr 三源回退）
- **原生 JS**，无构建工具、无打包器，一个 `<script type="module">` 跑完
- **GLTFLoader + SkeletonUtils**：模型与骨骼动画加载、克隆
- **PeerJS**：三人联机竞技场（P2P）
- **Electron 45**（可选桌面壳）

## 素材署名

模型与动画全部来自公开 CC0 / MIT 资源，游戏代码为原创：

- 角色与骨骼动画：[Quaternius「Ultimate Animated Character Pack」](https://quaternius.com)（CC0，经 `Yametech12/ghostname-3d-assets` 镜像分发）
- 车辆：[Kenney 3D Car Kit](https://kenney.nl)（CC0）、[kayquer/rally](https://github.com/kayquer)、[zuujis](https://github.com/zuujis)
- 枪械与道具：[NoLimitNexus/game-models](https://github.com/NoLimitNexus/game-models)
- 引擎：[three.js](https://threejs.org)（MIT）、[PeerJS](https://peerjs.com)（MIT）

## 免责声明

本项目为**粉丝自制的技术演示（Fan-made Demo）**，与 Rockstar Games、Take-Two 无任何关联，不含任何 GTA 系列素材。「对标 GTA6」指玩法类型与规模上的自我要求，不是模仿或复刻其资产。

代码以 MIT 协议开源，模型素材遵循各自原始协议。
