# 南洋暗影：星港风云 · V2.0

**Nan Yang Shadow / Starport Street** —— 一个 300 KB 单文件 HTML 就能跑起来的开放世界犯罪题材动作 Demo。

![宣传图](assets/poster.png)

> 2028 年，南洋联邦。泡沫破裂后的星港，摩天楼与铁皮屋只隔一条街。
> 一个被冤枉入狱的前特警，一个从贫民窟爬出来的女黑客——
> 他们要在这座城市里，把当年那笔账，连本带利地算清楚。

---

## V2.0 引擎 / 动作 / 画质 重制

| 模块 | V1.0 | V2.0 |
| --- | --- | --- |
| 人物模型 | 方块拼接 chibi 路人（19 部件，1 draw call） | **Quaternius「Ultimate Animated Character Pack」** 14 套带骨骼真人物：西装男女、便装男女、工装、医生、老绅士… 各 23 骨、17 段动作，运行时按身高自动缩放（≈1.86 m），路人 / 敌人 / 主角 / 过场演员全套换装 |
| 人物动作 | 简易摆臂 | 真实蒙皮动画：Idle / Walk / Run / Jump / Punch / Shoot_OneHanded / Death / Victory / Roll / PickUp / SitDown / RecieveHit / SwordSlash，举枪用 Shoot 定格帧，开火有后坐；持枪方向由前臂骨骼方向实时求解（离线 + 实机双重校准） |
| 渲染管线 | ACES + 单级泛光 + 色散 + 暗角 + 颗粒 | **HDR HalfFloat 离屏渲染** → 深度 **SSAO**（12 点半球核 + 3×3 模糊）→ **5 级降采样 / tent 上采样 Bloom 链** → ACES + 青影暖高光分离调色 + 反锐化掩模 + 色散 + 暗角 + 颗粒 |
| 阴影 | 无实时阴影 | **DirectionalLight 2048² PCFSoft 实时投影**：正交 ±62 m 随玩家纹素对齐跟随，路人进 16 m 内自动开启投射；修正正交投影矩阵（默认 ±5 m 的坑） |
| 灯光 | 高环境底光扁平打光 | 压低环境光（2.05→1.35）+ 拉高月光主光（1.85→2.9）+ 粉紫补光（0.32），角色/车漆有明暗层次，投影可读 |
| 天空 | 纯色渐变 | 程序化夜空 Shader：三层闪烁星点 + 银河带 + 双层 fbm 流云 + 方位光污染 + 紫粉地平光 |
| 材质 | 纯色路面 / 一块黄板橱窗 | **湿沥青**：世界坐标噪声 → 积水区粗糙度 0.05 出现镜面反光 + 细颗粒沥青；**橱窗贴图**（窗框中梃暖光）；楼体窗户加中梃、去饱和；人行道改 Standard 材质受影；街区地面砖缝贴图 |
| 路面底色 | 0x1b2230 | 提亮至 0x2b3446，俯视时车道线/人物/阴影均可读 |

![V2.0 街景人群](assets/screenshots/v2-01-street.jpg)

![V2.0 夜空楼群](assets/screenshots/v2-02-sky.jpg)

![V2.0 俯瞰路口](assets/screenshots/v2-03-aerial.jpg)

> 以上为无头 Chromium（SwiftShader 软件渲染）实拍，帧耗时约 3.7 s/帧；真实显卡上满帧运行。


---

## 这是什么

整个城市、300 名路人、140 辆载具、30 款车模、118 段骨骼动画、6 把武器、剧情任务、警匪追逃、三人联机竞技场、GPS 导航、新手引导、内置修改器，全部塞进一个 `game/index.html` 里。

不装引擎、不编译、不下载几十 G 的素材包：打开浏览器就是一座城。

| 项目 | 数据 |
| --- | --- |
| 主程序 | 单文件 HTML，318 KB（V2.0，与本地构建 sha256 一致） |
| 世界规模 | 1300 × 1300 m，11 × 11 路口网格 |
| 路人 | 300 名（分区回收续流，单网格 1 draw call） |
| 载具 | 140 辆（46 停车 + 92 动态车流 + 可用车模 30 款） |
| 角色动画 | Quaternius 14 套真人物模型 · 17 段蒙皮动作（V2.0） |
| 画质 | HDR · SSAO · 5 级泛光 · 实时阴影 · 湿沥青 · 程序化星空（V2.0） |
| 玩法 | 剧情主线 / 竞速 / 警匪星级追逃 / 三人六局竞技场 |

## 在线试玩

方式一，开 GitHub Pages（两步）：

1. 仓库 **Settings → Pages**，Source 选 `Deploy from a branch`，分支 `main`、目录 `/ (root)`。
2. 保存后访问 `https://xgbuhuixiaxue.github.io/starport-street/game/`。

方式二，本地跑（**必须用 http，不能直接双击 html**，ES Module 有 CORS 限制）：

```bash
cd game
python3 -m http.server 8080
# 浏览器打开 http://127.0.0.1:8080/
```

> 需要联网：three.js 与全部模型走 jsDelivr CDN（已做三源回退：fastly → gcore → raw）。
> 想要完全离线，用 Release 里的 Windows 桌面版，资源已内嵌。

## 实机截图

新手引导 + 街景（首次进入自动弹出 13 步交互式教学，顶部是 GPS 导航条）：

![新手引导与街景](assets/screenshots/01-tutorial.png)

300 名路人与动态车流同屏：

![街景人潮](assets/screenshots/02-crowd.png)

全域地图导航（左键设点，路网 BFS 自动规划，路线会同步到小地图与 3D 世界信标）：

![GPS 地图导航](assets/screenshots/03-gps-map.png)

内置修改器（`F4`）：10 个开关 + 14 个快捷按钮：

![修改器](assets/screenshots/04-trainer.png)

## 特性

- **一座真的能逛的城**：11 × 11 路口路网、摩天楼群、铁皮屋贫民区、高架、海岸线，路边有行人、车道有车流、路口有红绿灯。
- **300 名路人 + 140 辆车**：分区回收续流，玩家周围始终有人；每个路人把 19 个部件合并成单网格，1 次 draw call 渲染。
- **电影化画质**：ACES 色调映射 + 泛光 + 轻微色散 + 暗角 + 颗粒，还有重做的星空与体积感雾。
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
| 换弹 / 切枪 | `R` / `Q`、`1`-`6` |
| 上/下车 · 互动 | `F` · `E` |
| 切换主角 · 全域地图 | `Tab` · `M` |
| 三人对战 · 画面设置 | `T` · `P` |
| 地图设导航点 / 清除 | `M` 后左键点地图 / `N` |
| 修改器 / 新手引导 | `F4` / `F1` |
| 操作说明 / 暂停 | `H` / `ESC` |

## 目录结构

```
starport-street/
├── game/
│   └── index.html          # 游戏本体（单文件，302 KB，CDN 依赖）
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

去 **Releases → v1.0.0** 下载 `desktop-build.zip`（155,301,590 字节，约 148 MB），解压后双击 `星港风云.exe`，免安装、断网可玩。

首次运行若弹出 SmartScreen「已保护你的电脑」：点 **更多信息 → 仍要运行**（个人项目未购买代码签名证书，非病毒）。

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
