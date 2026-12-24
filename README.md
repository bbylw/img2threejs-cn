<div align="center">

<img src="https://raw.githubusercontent.com/img2threejs/img2threejs/main/assets/logo.svg" width="112" height="104" alt="img2threejs logo" />

# img2threejs

**将一张照片重建为可编辑的 Three.js 模型。**

追求最高质量时，推荐使用**原生程序化 Three.js**：在代码中逐部件精修形状与材质，不需要网格供应商，也不需要 Jev。可以从[用一张照片试试](#用一张照片试试)开始。

如果只需要一份快速带纹理的 GLB 草稿，可以使用 **Hyper3D** 或 **Tripo**，两个生成器都是可选的。

[![License: Apache 2.0](https://img.shields.io/badge/License-Apache_2.0-blue.svg)](https://github.com/img2threejs/img2threejs/blob/main/LICENSE)
[![Version](https://img.shields.io/badge/version-2.5.0-green.svg)](https://github.com/img2threejs/img2threejs/blob/main/CHANGELOG.md)
[![npm downloads](https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fimg2threejs%2Fimg2threejs%2Fdownload-stats%2Fbadge-npm.json)](https://www.npmjs.com/package/img2threejs)
[![git clones](https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2Fimg2threejs%2Fimg2threejs%2Fdownload-stats%2Fbadge-clones.json)](https://github.com/img2threejs/img2threejs/tree/download-stats)
[![PRs welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](https://github.com/img2threejs/img2threejs/blob/main/CONTRIBUTING.md)
[![Runtime](https://img.shields.io/badge/runtime-Three.js-000000.svg)](https://threejs.org)
[![Tooling](https://img.shields.io/badge/tooling-Python%203.10%2B%20stdlib-3776ab.svg)](https://github.com/img2threejs/img2threejs/tree/main/forge)
[![Scripts](https://img.shields.io/badge/scripts-forge%20%2F%20scripts-3776ab.svg)](https://github.com/img2threejs/img2threejs/tree/main/scripts)

### [在线画廊](https://img2threejs.io/) · [Playground](https://playground.img2threejs.io/) <sub>（需要登录）</sub>

</div>

### 可选的带纹理 GLB 工作流

- **生成** —— 选择 **Hyper3D** 或 **Tripo**。从 Hyper3D 导出 GLB，或连接 Tripo MCP 账号使用内置生成；生成前先确认积分消耗。
- **渲染** —— 内置工作流需要用 `img2 provision` 配置 Blender 的 `bpy`，或[使用已有运行时](https://github.com/img2threejs/img2threejs/blob/main/docs/TEXTURED.md#requirements)。
- **评审** —— 分享图片前先[授权宿主模型](https://github.com/img2threejs/img2threejs/blob/main/docs/TEXTURED.md#host-model-review-default)（`model:<id>`）。Jev 是可选项。

---

## 用一张照片试试

打开这份修订的可信、可写检出，或从 GitHub 的 **Code → Download ZIP** 解压。在该目录之外新建一个项目，附上一张你有权使用的物体照片，并把下面这段提示词交给 agent，其中 `SKILL.md` 换成真实路径。

> 阅读 /path/to/img2threejs/SKILL.md。把这张照片中的物体重建为可编辑的程序化 Three.js，不使用网格供应商。把渲染结果与照片对比，展示近景，并标注你推断出的细节。

如果 skill 已经安装在 agent 中，只需把第一句换成「使用 img2threejs」，其余保持不变。你不需要命令行，因为每个步骤都由 agent 代你执行。

一次成功的运行会得到可编辑的 JSON 规格、一个返回 `THREE.Group` 的 Three.js 工厂、渲染视图，以及关于不确定性的说明。单张照片看不到背面和内部，这些部分只能保持推断或未知。

从干净环境开始，并且希望自己执行命令？按照[手动步骤](https://github.com/img2threejs/img2threejs/blob/main/docs/INSTALL.md#run-the-first-steps-yourself)操作，它们有自己的 exit-1 停止条件。想了解部件如何构建，可以阅读[构造指南](https://github.com/img2threejs/img2threejs/blob/main/grimoire/build/detail_construction.md)，并尝试[镜头与收音机研究](https://github.com/img2threejs/img2threejs/blob/main/grimoire/build/studies/README.md)。

---

## 功能简介

你给它一张物体的参考图。它会生成一个用 TypeScript 编写的 `THREE.Group` 工厂函数，通过基础几何体、程序化着色器和生成的几何结构重现该物体，并附带运行时层级结构（pivots 枢轴、sockets 插槽、colliders 碰撞体），让结果可以直接用于动画，而不是一块死物。

它可运行于 Hermes、Claude Code、Codex 或 OpenCode 之上，并且与具体 agent 无关：文档中提到「agent 视觉」或「agent 浏览器工具」的地方，都会使用宿主提供的任意能力 —— 原生图像读取、浏览器 MCP、项目预览，或用户提供的截图。

### 主题与细节精度

- **物体与角色。** 每个主题会被分类为 `object`（物体）、`character`（角色）或 `hybrid`（混合）。物体走硬表面流水线；角色则进入具备解剖学意识的轨道（头身比例、面部关键点、姿态），详见 `https://github.com/img2threejs/img2threejs/blob/main/grimoire/character/reconstruction.md`。
- **细节优先分析。** 生成代码之前，流水线会枚举 `detailInventory`（身份定义性小细节清单）：光泽、倒角/圆角、螺丝/铆钉、雕刻或喷涂的线条、轮廓、污渍与磨损。每个细节都必须映射到真实部件或材质条目，严格质量门会在清单补全之前阻止生成。分类法见 `https://github.com/img2threejs/img2threejs/blob/main/grimoire/intake/detail_inventory.md`。
- **针对特定人物/角色的最大相似度。** 可选的「投影优先」路径会把参数化模板拟合到图像关键点，对照片去光、相机匹配渲染，并把参考图投影到网格上。单张图像无法保证 100% 相似度，因此流水线会按区域报告置信度，并在关键处请求更多视角。详见 `https://github.com/img2threejs/img2threejs/blob/main/grimoire/character/likeness_maximization.md`。
- **多视角剪影雕刻。** 可选的 `geometryDescriptor.visualHull` 会把至少两张确定性正交二值剪影求交，得到有界且焊接的体素网格。未观察到的区域会记录为低置信度，而不是凭空补出隐藏细节。结构与运行时检查见 `https://github.com/img2threejs/img2threejs/blob/main/grimoire/scripts.md`。
- **CS2 武器评审门。** 刀具与 Glock-18 路线使用按家族区分的部件契约。评审会记录精确度层级、家族身份、涂装区域与投影覆盖率、逐区域置信度、近似说明以及带版本的评审场景元数据；部件覆盖率与剥图草模门会阻止一张有说服力的纹理代替真实结构。该能力随 CS2 领域插件提供，详见其 `docs/cs2/review-gates.md`。
- **可恢复的本地工作流。** `forge/state.py` 为通用档案与每个已注册领域（仓库内的 `character`，以及来自插件的 CS2、`animated-character` 等）记录一份有序、有证据支撑的摄入与阶段清单。`forge/next.py --state` 从该清单恢复，同时现有的规格、渲染与评审门仍然是权威。
- **材质参考流水线。** 每个可见材质区域都可以被裁剪、分析、解析到版本化的 Three.js 材质注册表、拟合进 `ObjectSculptSpec`、从受控机位渲染，并且只有逐区域对比门通过后才被接受。参见 [`docs/materials/README.md`](https://github.com/img2threejs/img2threejs/blob/main/docs/materials/README.md)。
- **Python 辅助的浏览器渲染。** Python 可以编排相机批次、哈希、清单与确定性诊断，但目标浏览器中的 Three.js 路线仍然是渲染权威。参见 [`grimoire/build/python_threejs_render_bridge.md`](https://github.com/img2threejs/img2threejs/blob/main/grimoire/build/python_threejs_render_bridge.md)。

---

## 工作原理

一条分阶段的雕刻流水线会把参考图变成规格，然后逐个阶段生成并做视觉评审 —— `草图 → 结构 → 形态 → 材质 → 表面 → 光照 → 交互 → 优化` —— 自我修正，直到每个身份定义性特征都达到阈值。确定性的 Python 脚本负责校验与门控；模型的 token 只花在视觉判断和代码上。

几何门在浏览器之前运行：秃斑、自交、手性错误、连接悬空或 UV 绑定失效都会在点上被发现，因此不会把一次渲染浪费在已知错误的几何上。路由也可以拒绝：置信度低于 `0.82` 时，轨道会解析为 `request-input`，而不是猜测主题属于武器还是角色。

**完整流水线图、门控、自我修正逻辑、脚本参考与 token 效率设计**：[docs/ARCHITECTURE.md](https://github.com/img2threejs/img2threejs/blob/main/docs/ARCHITECTURE.md)

---

## 快速开始

需要 **Node.js ≥ 18、Git 与 Python ≥ 3.10**，以及 Claude Code、Codex、OpenCode 或 Hermes 之一。安装器支持 macOS 与 Linux。

### 1. 安装基础 skill

按照 [`docs/INSTALL.md` 第 1 节](https://github.com/img2threejs/img2threejs/blob/main/docs/INSTALL.md#1-install-the-skill)安装，或把它里面的[给 agent 的提示词](https://github.com/img2threejs/img2threejs/blob/main/docs/INSTALL.md#paste-this-to-your-agent)交给 agent 代劳。使用具名档案的 Hermes 用户还需要按该节说明把 skill 链接到对应档案。完成后**重启 agent**，再进入[第 4 步](#4-在-agent-中运行重建)。

需要特定发布版本或提交，而不是最新版？参见[安装固定版本](https://github.com/img2threejs/img2threejs/blob/main/docs/INSTALL.md#install-a-pinned-release)。想要手动安装、单 agent 安装，或者遇到了问题？[`docs/INSTALL.md`](https://github.com/img2threejs/img2threejs/blob/main/docs/INSTALL.md) 覆盖了预期输出、[故障排查](https://github.com/img2threejs/img2threejs/blob/main/docs/INSTALL.md#6-when-something-is-off)、卸载以及其他 agent（例如 Cursor）。

**已经安装过？** 用 [`docs/INSTALL.md` 第 4 节](https://github.com/img2threejs/img2threejs/blob/main/docs/INSTALL.md#4-update-an-existing-install)中与你的安装方式对应的那一行进行更新。

### 2. 安装插件 harness

默认安装选择 character、cs2、interior 与 pixi2d，Jev 需要显式开启。也可以只选一个明确的子集；缺失的领域绝不能静默变成通用流程。插件使用独立的 `img2` harness（`~/.img2`），只需配置一次。[`docs/INSTALL.md` 第 3 节](https://github.com/img2threejs/img2threejs/blob/main/docs/INSTALL.md#3-required-plugins-and-runtime-preflight)说明了配置方式以及它会改动机器上的哪些内容。

一个全新的、显式的 `procedural-generic` 独立运行可以不依赖插件；这与完整安装以及你请求的任何插件领域是分开的。

### 3. 插件选择与就绪检查

通用物体与静态 `procedural-character` 档案是内置的。动画角色与其他插件领域需要先完成 [harness 配置](https://github.com/img2threejs/img2threejs/blob/main/docs/PLUGINS.md#install)，再通过独立的 `img2` harness 安装。请求的领域缺失会停止运行，skill 绝不会用通用流程替代。

| 插件 / 来源 README | 增加的能力 | 访问方式 | harness 配置后的安装命令 |
|---|---|---|---|
| [character](https://github.com/img2threejs/plugin-character) | 角色绑定与动画：从 GLB 提取骨架、蒙皮调理、片段测量、动作设计，以及十二项绑定检查门。 | 公开 | `img2 add character --yes` |
| [cs2](https://github.com/img2threejs/plugin-cs2) | Counter-Strike 2 武器与手套皮肤重建：摄入契约、权威分类、表面/材质配方，以及阻断式评审门。 | 公开 | `img2 add cs2 --yes` |
| [environment](https://github.com/img2threejs/plugin-environment) | 通过 img2 harness 安装和管理私有环境插件。需要获得授权的 GitHub 访问权限。 | **私有 —— 需要授权的 Git 访问** | `img2 add environment --yes` |
| [hello-cube](https://github.com/img2threejs/plugin-hello-cube) | 把图像变成确定性的 Three.js 立方体（契约演练器）。 | 公开 | `img2 add hello-cube --yes` |
| [img2glb](https://github.com/img2threejs/plugin-img2glb) | 通过托管的 TRELLIS 空间把图像变成 GLB 网格。 | 公开 | `img2 add img2glb --yes` |

上表由线上目录生成（`scripts/ci/plugin_table.py`）。`img2 plugins` 会列出全部插件；每个插件的输入要求、依赖与工具配置请打开其链接的 README。

除非你请求其领域，否则插件是可选的。目录包含可选扩展，路由集合在 harness 的 `plugins.lock.json` 中单独锁定。配置过程会在 `$IMG2_HOME/runtime/selectors.json` 中记录一个显式子集（默认 character、cs2、interior 与 pixi2d）。路由前请运行[预检](https://github.com/img2threejs/img2threejs/blob/main/docs/INSTALL.md#3-required-plugins-and-runtime-preflight)，它要求所选领域插件处于锁定版本，并在不探测 Jev 的前提下解析路由依赖。宿主路由与相似度评审都不需要 Jev；只有显式的 Jev 决策者才需要固定版本的 Jev 和可用授权。未选择的能力会标注为 `not installed by choice`。

已安装的领域插件会贡献自己的检查清单步骤、证据收集、规格增强（质量下限只升不降）以及阻断式评审门。没有安装任何插件时，基础能力包含 `generic` 与 `character` 档案。插件缺失的档案（`cs2`、`animated-character`）会直接报错并说明当前安装了什么，绝不会静默降级。基础 skill 本身不是插件，因此**不要用 `img2 add` 安装本仓库**。

**私有 `environment` 插件：** 需要可访问其仓库的 GitHub 账号与可用的 Git 凭据。公开的 [`img2-environment`](https://www.npmjs.com/package/img2-environment) 安装器可以初始化 harness，但不会授予该访问权限。Hermes 用户需要按[`docs/INSTALL.md` 第 3 节](https://github.com/img2threejs/img2threejs/blob/main/docs/INSTALL.md#3-required-plugins-and-runtime-preflight)手动链接每个插件。为什么运行看不到已安装插件，以及插件如何进入流水线：[`docs/PLUGINS.md`](https://github.com/img2threejs/img2threejs/blob/main/docs/PLUGINS.md)。要编写插件，请遵循 [WRITING_A_PLUGIN.md](https://github.com/img2threejs/img2/blob/main/docs/WRITING_A_PLUGIN.md)。

**路由集成：仅路由。** 在路由或创建子任务前先阅读 [`grimoire/intake/routing.md`](https://github.com/img2threejs/img2threejs/blob/main/grimoire/intake/routing.md)。路由只决定有资格的归属方，并可以用各自获批的 harness 锁定版本初始化待处理子状态。两种结果都不会构建或接受任何东西，待处理子任务也不是构建或交付物。普通路由默认使用宿主模型，不需要安装、登录 Jev，也不需要终端。缺少答案时返回 `questions-ready`，你用当前宿主模型从绑定的图像作答后继续。本地 `authorizationId` 只绑定本次路由请求，不包含构建、评审、修复或交付权限。本版本中，集成式构建策略、评审、修复与完成对所有用户都不可用，即使显式提供 Jev 或调用方策略也一样；相关命令会返回 `routing-only` 并以退出码 3 结束，因此不要为了解锁它们而请求登录。独立的带纹理 `likeness.py` 是另一条路径，其显式 Jev 路径仍然需要现有的图像披露与付费调用同意。

宿主使用量显示为 `0/0` 表示不可用或未验证，而不是实测为零；正数计数来自自我报告。回执展示与导出不是实测扣费；token 预算限制的是你提供的计数器，而不是宿主花费。单次决策的 v1 上限仍为 64,000 token，227,239 token 的龙案例仍会超限。参见[决策者说明](https://github.com/img2threejs/img2threejs/blob/main/grimoire/intake/routing.md#51-explicit-no-account-routing-decider)。

| 插件 | 增加的能力 | 输出类型 | 触发条件 |
|---|---|---|---|
| `interior` | 一个封闭的米制 Blender 房间，PBR/导出与构图交接 | `3d-scene` | 一个封闭的 `scene-container`；原生几何、材质/部件捕获与语义评审仍是独立门 |
| `character` | 冻结姿态一致的绑定角色与阻断式绑定门 | `rigged-3d` | 显式的绑定意图，以及每个子任务获批的运行时/绑定证据；一次窄范围实时探测不等于整体合格 |
| `cs2` | 基础子任务内的 CS2 皮肤规格增强 | `spec-augmentation`，最终为 `3d-object` | 权威来源/分类批准，加上机械与语义终态门 |
| `pixi2d` | 既有 PixiJS 宿主中的可编辑美术 | `2d-scene` | 显式 `--expected-output 2d`；绝不从 3D 降级 |
| `jev` | 可选的图像感知路由建议 | 无；仅建议 | 显式登录，以及每次运行的四项用途披露/付费调用同意 |

`interior`、`pixi2d` 与 `jev` 不在上面的生成目录表中。请用 `img2 plugins` 与 `img2 doctor` 确认本地可用性，因为路由不会安装任何东西。Jev 是可选的。只有当你选择 Jev 时，才由你而不是 agent 登录，并为图像披露与付费调用授予每次运行的同意，命令见[路由指南](https://github.com/img2threejs/img2threejs/blob/main/grimoire/intake/routing.md)。绝不要把密钥粘贴到聊天中。缺少同意会挂起显式 Jev 路由，已认证的拒绝与故障是两回事；两者都不允许向另一个接收方披露。可执行的回退命令会在任何回退工作之前被拒绝，独立的 OMP 回退适配器也会拒绝。

CS2 0.3.0 使用成对且不兼容的终态请求门 ABI。核心会把不可变的单次运行描述符绑定到已认证评审中，全局定位符仅用于发现。CS2 证据助手会在策略加载或捕获之前返回 `routing-only`。保留的 [CS2 证据协议](https://github.com/img2threejs/img2threejs/blob/main/docs/PLUGINS.md#cs2-run-request-protocol)在本版本中不是受支持的 CLI 工作流，也不是终态验收路径。

已观察到的证据范围很窄：真实的 Chrome 场景放置/构图/测量与 CS2 捕获/重放夹具，四视角的 bpy 室内几何审计，925 组角色姿态顶点比较，以及 Pixi 权威/重放探测。合成自引用不能证明身份或美术质量。本版本不声称经过留出真实图像/专家资格验证、重新进行的 Jev 实时交付或发布验收。初始化子任务与已完成子任务行仍然只是进度；构图与独立场景验收是分开的。命令、确切的信任边界与集成状态：[`grimoire/intake/routing.md`](https://github.com/img2threejs/img2threejs/blob/main/grimoire/intake/routing.md)；插件侧契约：[`docs/PLUGINS.md`](https://github.com/img2threejs/img2threejs/blob/main/docs/PLUGINS.md#routed-plugins-and-the-advisory-boundary)。

### 4. 在 agent 中运行重建

安装 skill 后重启 agent（或开启新会话），然后把[用一张照片试试](#用一张照片试试)中的提示词交给它。在 Claude Code 中，你也可以附上一张图片或给出路径，并按名称调用 skill。

> /img2threejs Rebuild the object in ./reference.png as a procedural Three.js model. Keep its proportions, silhouette and colours. Follow the quality gates. Report the output files, render-review evidence and any inferred regions.

在其他宿主中，让 agent 用已安装的 `img2threejs` skill 处理该图像。对单张图像中的单个物体请求可编辑、程序化或纯代码模型时，会走[单图程序化入口](https://github.com/img2threejs/img2threejs/blob/main/SKILL.md#single-image-procedural-entry)：使用 `--profile procedural-generic`，在运行记录中写明方法决策，并区分观察、推断与未知。方法卡与检索限制用于指导决策，它们不测量物体。[机械配方](https://github.com/img2threejs/img2threejs/blob/main/grimoire/build/mechanical_fits.md)使用手动检查与静态样例，不验证紧固件配合或连续间隙。仅允许本地测量的私有图片绝不会展示给模型。无法执行的检查会报告为未测量。

在[独立预检](https://github.com/img2threejs/img2threejs/blob/main/grimoire/intake/procedural_decisions.md#standalone-preflight)下，请分别报告无关领域的预检失败：它们不会阻止独立的 `init` 或 `next`。请求的领域保留自己的预检，并且绝不会回退到通用流程。通用查找使用内置的 `core_3d`；显式 `--collection` 只选择检索语料。缺少必需的本地工具时停止，这条路径不会安装、修复或调用供应商。普通默认行为与供应商选择保持不变。

插件工作流需要显式指定档案，例如：

> 使用 img2threejs 与已安装的 cs2 领域处理 ./reference.png。遵循 cs2 档案及其按家族区分的重建与评审门。

> 使用 img2threejs 与已安装的 character 插件处理 ./reference.png。遵循 animated-character 档案。在绑定门通过之前，不要声称已经可以动画。

agent 会校验图像、撰写评估与规格、逐阶段生成工厂，并评审渲染对比。仅安装本身不会做这些事。要恢复多会话重建，让 agent 从项目目录中保存的状态继续，或者按[手动步骤](https://github.com/img2threejs/img2threejs/blob/main/docs/INSTALL.md#run-the-first-steps-yourself)自己操作。

### 5. 审计与维护安装

[基础 skill 的 `doctor` 报告](https://github.com/img2threejs/img2threejs/blob/main/docs/INSTALL.md#4-update-an-existing-install)会显示哪些 agent 链接到了该 skill。[harness 检查](https://github.com/img2threejs/img2#troubleshooting)覆盖已注册插件及其运行时。请用渲染对比与相应领域检查来评估视觉相似度与动画质量。

[插件更新检查](https://github.com/img2threejs/img2threejs/blob/main/docs/INSTALL.md#4-update-an-existing-install)在有更新时会以退出码 1 结束。本地 `--link` 检出是实时的，更新会保留它们。参见[安装故障排查](https://github.com/img2threejs/img2threejs/blob/main/docs/INSTALL.md#6-when-something-is-off)与[插件替换规则](https://github.com/img2threejs/img2#refs-replacement-and-common-refusals)。

### 进一步驱动

上面那句简短指令把判断权交给了 skill。当你已经清楚主题中「正确」的定义时，用一句简短的追加说明改变其中一个部分。如果物体有带棱纹的旋钮，可以试试：

> 把旋钮的棱纹数量翻倍。其他部分保持不变，再给我看近景。

根据主题，可以追加类似下面的一行：

- **特定人物或角色** —— `最大化相似度：将参数化模板拟合到关键点，去光并相机匹配参考图，再将其投影。告诉我是哪些区域是推断出来的。`
- **动物或生物** —— `这是一个生物而非人形 —— 使用四足身体结构方案与身体单元比例系统。`
- **高饱和的阳极氧化或糖果漆面** —— `这层涂层是糖果漆，不是宝石金属。保留色相；别让环境把它夺走。`
- **成本上限** —— `保持低投入，跳过展示合成器；我只想要评估渲染。`

### 选择工作流

- **原生程序化 Three.js** —— 请求可编辑代码、程序化几何或不使用网格供应商，即使已经配置生成器也会选择这条工作流。你可以对照照片精修单个部件，并用 [Blender 形状工作台](https://github.com/img2threejs/img2threejs/blob/main/grimoire/build/detail_construction.md#optional-blender-shape-bench-evaluate-and-transfer-a-section)测量复杂截面。
- **Hyper3D（可选）** —— 在 [Hyper3D](https://hyper3d.ai/) 中生成模型并导出 GLB。角色项目可以把该文件当作[测量参考](#用于-glb-参考路线的可复制提示词)。
- **Tripo（可选）** —— 内置带纹理工作流使用 Tripo MCP，每次生成都会消耗积分。生成前确认成本，然后用 Blender 的 `bpy` 检查并渲染模型。分享图片评审前先[授权宿主模型](https://github.com/img2threejs/img2threejs/blob/main/docs/TEXTURED.md#host-model-review-default)。参见[带纹理 GLB 指南](https://github.com/img2threejs/img2threejs/blob/main/docs/TEXTURED.md)。

如果你不指定，img2threejs 会在已配置生成器时选择带纹理 GLB，否则选择程序化 Three.js。配置生成器并不授权付费调用。

[标准提示词](https://github.com/img2threejs/img2threejs/blob/main/docs/standard-prompts/README.md)是四段可复制提示词，每段对应一种任务。

### 用于 GLB 参考路线的可复制提示词

从 **GLB 参考**而不是照片重建角色是另一条路线，有自己的门 —— GLB 是测量工具，绝不随成品发布。三段提示词覆盖它，各占一个复制块：

| 提示词 | 适用场景 | 不适用场景 |
|---|---|---|
| [构建](https://github.com/img2threejs/img2threejs/blob/main/docs/GLB_CHARACTER_PROMPT.md) | 你有一个 GLB，但还没有构建任何表面 | 没有 GLB，或者构建已经完成、只是看起来不对 |
| [打磨](https://github.com/img2threejs/img2threejs/blob/main/docs/GLB_CHARACTER_POLISH_PROMPT.md) | 构建已完成，但结果不像 GLB | 表面从未构建过 —— 那是重跑构建，不是打磨 |
| [动画](https://github.com/img2threejs/img2threejs/blob/main/docs/GLB_CHARACTER_ANIMATION_PROMPT.md) | 人物静止时看起来正确，并且已通过构建门 | 表面尚未通过门，或者 `joint_loops.py` 失败 —— 那是表面问题，调权重解决不了 |

它们会把 GLB 真正携带的每个参数 —— 尺寸、比例、逐段宽度与质心、基础色、粗糙度与金属度 —— 强制设为测量值，并附上证明它落地的检查。有三件事**不是** 1:1，每段提示词都会说明：绑定与动画通常不在资产中（`skinCount: 0`、`animationCount: 0`）；纹理图像与法线贴图按本 skill 的纯代码契约刻意不复制；比节点单元尺寸更细的东西根本无法携带。

**这些是参考资料，不是保证。** 它们写得足够通用，其中的测量数字来自一个角色，用来说明该测量什么，而不是照抄的数值。请按你的情况只运行匹配的那一段，而不是依次运行三段；每段都注明了用错时机的代价。

逐脚本参考、完整脚本表与预期产物，见 [docs/ARCHITECTURE.md](https://github.com/img2threejs/img2threejs/blob/main/docs/ARCHITECTURE.md)。

每个脚本参数的权威参考是 [`grimoire/scripts.md`](https://github.com/img2threejs/img2threejs/blob/main/grimoire/scripts.md)，逐门契约是 [`grimoire/review/gates_reference.md`](https://github.com/img2threejs/img2threejs/blob/main/grimoire/review/gates_reference.md)。

---

## 为什么它能省 token

大多数「图像转 3D」的 agent 循环都在浪费 token：它们让模型去做机械性的工作 —— 每个阶段重读整个模型、给像素打分、手工校验 JSON、重复执行已经做过的步骤。img2threejs 把这一切都推进确定性脚本里，只在真正需要判断力的地方消耗模型 token。

- **脚本负责执行，模型负责判断。** Python 脚本处理校验、门控、规格编写、PBR 提取、对比图打包以及流水线状态。它们从不给视觉打分。模型的 token 只花在一件事上：看一张并排对比图，并决定通过还是不通过。
- **标准库校验。** 核心 Python 校验助手使用 Python 3.10+ 标准库。安装器、渲染工具与可选工作流各有自己的[依赖要求](https://github.com/img2threejs/img2threejs/blob/main/docs/INSTALL.md)。
- **阶段门控生成。** 代码生成器只输出当前已解锁的构建阶段。模型不会在每次迭代中重新生成或重读整个模型 —— 每一步都很小且范围明确。
- **快速失败，在代码生成之前。** 一道严格质量门会在生成任何一行 Three.js 代码之前挡住过于浅显的规格，因此你永远不会把 token 浪费在渲染一个从一开始就规格不足的模型上。
- **每次评审只看一张图。** 每个阶段都基于恰好一张打包好的对比图（参考图与渲染图并排）评审，而不是一堆零散的截图。
- **文本输出，而非二进制。** 结果是一份可 diff 的 TypeScript 代码，外加一份 JSON 规格 —— 体积小、可审阅、可纳入版本控制，而不是几兆字节的网格文件。

最终效果：你依然能从一张图得到忠实的 3D 模型，但昂贵的模型上下文被保留给视觉判断与代码，而不是簿记工作。关于每个阶段、每个循环的完整 token 拆解，请参阅 [docs/TOKEN_COST.md](https://github.com/img2threejs/img2threejs/blob/main/docs/TOKEN_COST.md)。

---

## 可选工具

### 可选的参考保真工具

仅依赖标准库的核心可以使用一层隔离的证据工具，而不引入运行时依赖：SAM2 部件遮罩、Depth Anything V2 相对深度先验、MediaPipe 面部/姿态关键点、Chrome DevTools 诊断、Three.js 场景检查、Playwright 跨浏览器回退，以及版本感知的 Context7 检索。这些工具从不批准阶段，也不会静默提供几何。安装、路由、来源规则与确切命令：[`docs/integrations/reference_fidelity_tooling.md`](https://github.com/img2threejs/img2threejs/blob/main/docs/integrations/reference_fidelity_tooling.md)。

### 可选的 GLB 基线角色流水线

[`integrations/glb_character_pipeline`](https://github.com/img2threejs/img2threejs/tree/main/integrations/glb_character_pipeline) 从**作为测量工具的多部件 GLB 及其漫反射贴图**重建角色，并输出演示实际发布的那种程序化 TypeScript —— 运行时不会抓取 `.glb` 或 `.bin`。它带有自己的 `pyproject.toml`/`uv.lock`，因此只依赖标准库的 `forge` 核心保持零依赖，并通过 `IMG2THREEJS_SHOWCASE_ROOT` 作用于配套的 showcase 检出。

它**仅**在构建有 GLB 可测量时适用 —— 其他情况请完全跳过，改用核心的图像驱动流水线。它能精确复现 `girl-character` 发布的 `crossSections.ts`（748 个环，86,240 个环点）。方法与逐阶段理由：[`PIPELINE.md`](https://github.com/img2threejs/img2threejs/blob/main/integrations/glb_character_pipeline/PIPELINE.md)。

---

## 你会得到什么

- 一份 `ObjectSculptSpec` JSON：完整的部件树、材质、重复系统、插槽，以及每个阶段被记录的评审历史。
- 一个 TypeScript `createObjectNameModel(spec, options)` 工厂函数，返回 `THREE.Group`，并通过 `root.userData.sculptRuntime` 暴露节点、插槽、碰撞体与销毁组。
- 角色构建还会得到 `root.userData.rig`：骨骼、一个共享 `Skeleton`、骨骼顺序与索引映射，以及由「每个蒙皮网格是否真的完成绑定」计算出的 `bound` 标记。
- 一份渲染图，外加记录每个阶段保真度的对比图。

逐脚本参考与完整产物列表，见 [docs/ARCHITECTURE.md](https://github.com/img2threejs/img2threejs/blob/main/docs/ARCHITECTURE.md)。

---

## 路线图

**当前版本 · v2.5.0 —— 可编辑的程序化细节**

从[一张照片](#用一张照片试试)开始，用原生 Three.js 构建[近景细节](https://github.com/img2threejs/img2threejs/blob/main/grimoire/build/detail_construction.md)。[镜头与收音机研究](https://github.com/img2threejs/img2threejs/blob/main/grimoire/build/studies/README.md)展示了如何改一个尺寸、重建模型并从多个角度复查。

**最新 GitHub 发布 · [v2.4](https://github.com/img2threejs/img2threejs/releases/tag/v2.4)** · 2026-12-14

- **带纹理 GLB** —— Tripo 按次计费，Blender 负责检查、归一化并渲染网格。
- **图像评审** —— 选择并授权宿主模型，把渲染结果与照片对比。Jev 可选。
- **路由** —— 选择运行时，并查看某条路由被拒绝的原因。路由任务在选择后保持待处理。
- **浏览器导出** —— 在世界空间检查几何，或在局部空间比较网格缓冲区。

要在发布之前使用当前源码，请[锁定完整提交 SHA](https://github.com/img2threejs/img2threejs/blob/main/docs/INSTALL.md#install-a-pinned-release)。安装器期望三段式发布标签；对于两段式的 `v2.4` 标签，请使用[发布提交](https://github.com/img2threejs/img2threejs/blob/main/ROADMAP.md#version-labels)。

**已发布：**

- **v1.0** —— 物体流水线：分阶段雕刻、渲染对比参考图的评审循环、可交互就绪的层级结构。
- **v1.1** —— 细节优先分析：强制性的细节清单、严格质量门。
- **v1.2** —— 人形角色生成器：解剖学轨道、比例锁定与特征放置阶段。
- **v1.3** —— 质量与效率：Divine Eye 确定性评审框架、输入完整性与几何真实性门控、基于参考的纹理与渐变分析、CIEDE2000 色彩数学。
- **v1.4 —— 武器更新** —— CS2 图像匹配重建：来源感知摄入、投影优先的表面处理、按武器家族区分的适配器与结构性评审门。
- **v1.4.1** —— CS2 加固：显式部件覆盖、专用 Glock-18 装配契约、剥图草模证据与更严格的几何完整性检查。
- **生物生成器** —— 4 种身体结构方案（四足 / 鸟类 / 翼龙 / 蛇形）、`animalAnatomy` 规格、脊柱放样几何、ΔE00 色彩门。
- **v1.5 —— 角色更新** —— 从组件树派生骨架并绑定到 `SkinnedMesh` 几何；测地线蒙皮；毛发作为五阶段子系统，带头皮暴露硬门；手性门；内部差异评审；`tapered-sweep` 图元；带阻断式验收门的材质流水线；可恢复的工作流状态。未包含：`hairProfile` 编译器、IK、姿态扫描门与衣物。
- **v2.0 —— 插件更新** —— 领域注册表、基于拉取且只升不降的规格增强、带来源的发射目标插槽、按插件生效的阻断门，以及 img2 harness（`img2 install/add/doctor`）。CS2 独立为 `plugin-cs2`，`animated-character` 由 `plugin-character` 提供；静态 `character` 领域仍内置在核心中。原本计划随程序化世界一起发布的「插件生态与 API」，先作为独立大版本发布。
- **v2.0.1**（2026-11-05）—— 档案预检与插件配置指引，帮助用户在构建前发现缺失插件。

**未来主题** —— 均未确定日期或版本号。

- **角色拆分** —— 仓库内的静态 `character` 领域并入 `plugin-character`，基础能力不再命名任何领域，v2.0 的插件拆分收尾。
- **环境** —— 建筑、房间、街道、植被、地形感知与多物体重建。
- **游戏流水线** —— Unity 与 Unreal 导出器、Blender 桥接、LOD 与碰撞网格生成。
- **动画** —— 自动绑定、自动蒙皮权重、Mixamo 兼容、面部绑定。

**暂定规划目标**

- **AI Studio**（未排期）—— Web UI、批处理、可视化提示词构建器、云端渲染。
- **v3.0 —— 程序化世界更新** —— 多视角重建、程序化城市生成、语义化世界理解。

**完整路线图** —— 各版本详情、四阶段长期规划与已追踪的能力缺口：**[ROADMAP.md](https://github.com/img2threejs/img2threejs/blob/main/ROADMAP.md)**。技术规格说明：[docs/UPGRADE_PLAN.md](https://github.com/img2threejs/img2threejs/blob/main/docs/UPGRADE_PLAN.md)。

---

## 关于局限性的坦诚说明

单张照片无法建立深度或隐藏表面。skill 只在可见形状支持时使用对称性，标注推断出的细节，并且可以停下来要求更多证据。请预期风格化的角色，以及在硬表面物体上最好的结果。

---

## Star 历史

如果 img2threejs 对你有用，点个 star 能帮更多人发现它。

<a href="https://www.star-history.com/#img2threejs/img2threejs&Timeline">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=img2threejs/img2threejs&type=timeline&legend=top-left&theme=dark" />
    <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=img2threejs/img2threejs&type=timeline&legend=top-left" />
    <img alt="img2threejs 的 GitHub star 历史折线图" src="https://api.star-history.com/chart?repos=img2threejs/img2threejs&type=timeline&legend=top-left" width="600" />
  </picture>
</a>

---

## 支持项目

img2threejs 是自由开源软件。如果它为你节省了时间，或进入了你的项目，可以考虑支持后续开发：

[![ko-fi](https://ko-fi.com/img/githubbutton_sm.svg)](https://ko-fi.com/O8A625YLSR)

VietQR / MoMo / PayPal 也可以 —— 见[捐赠页](https://img2threejs.io/donate.html)。

---

## 赞助商

按代码重建首先是一种推断工作负载，其次才是图形工作负载：每次重跑门、每次渲染对比参考图、每次材质拟合都会消耗 token。以下赞助方为这个循环付费。

- **[MiniMax](https://platform.minimax.io/subscribe/token-plan)** —— 多模态基础模型公司与 token-plan API 平台。
- **[Atlas Cloud](https://www.atlascloud.ai/console/coding-plan)** —— 全模态 AI 推理平台，一个 API 覆盖视频、图像与 LLM。
- **[Tripo](https://www.tripo3d.ai/)** —— 图像/文本转 3D 资产，支持高细节网格、PBR 纹理与自动绑定。
- **[Hyper3D](https://hyper3d.ai/)** —— Rodin 生成式 3D，支持 ControlNet 引导与局部编辑。
- **[Infistar](https://www.infistar.cc/register?aff=5HFLFPHZ&ref_source=link)** —— 统一多模型 API，200+ 模型、一个密钥（推荐链接）。

赞助购买的是算力，不是覆盖结论：这里按赞助方自己的说法描述其产品，仓库中的任何门、默认值或基准都不会向某一方倾斜。想让你的 logo 出现在这一行？请开 issue 或写信到 <hoainho.work@gmail.com>。

---

## 贡献

欢迎贡献 —— 尤其是程序化材质配方、新的门控、宿主覆盖以及演示。欲了解项目走向，请参阅 [CONTRIBUTING.md](https://github.com/img2threejs/img2threejs/blob/main/CONTRIBUTING.md) 与[路线图](https://github.com/img2threejs/img2threejs/blob/main/ROADMAP.md)。

## 许可证

Apache License 2.0。详见 [LICENSE](https://github.com/img2threejs/img2threejs/blob/main/LICENSE)。

### 图像署名

EOS M6 渲染中的 180 mm 镜头（`assets/eos-m6-lens-studio.png`）参考了 [Lucasbosch 的照片](https://commons.wikimedia.org/wiki/File:Canon_EF_180mm_f3.5L_Macro_USM_front_angled.jpg)建模。改编后的镜头美术及其渲染以 [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) 提供。这些条款仅覆盖该美术及其渲染，不改变软件许可证。[署名与修改说明](https://github.com/img2threejs/img2threejs-showcase/blob/8f79d4fe6bfe1af02e44bff94e25b62f629b6111/src/eos-m6-lens-studio/CREDITS.md#attribution-for-the-macro-artwork)。
