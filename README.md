# Zekun 小程序示例集

一套完整的小程序能力示例工程，覆盖**基础组件、扩展组件、开放接口、框架能力**四大类共 **137 个页面**，附带运行时序图与架构分析文档。

> **定位说明**
>
> 本仓库是**小程序示例集 / 宿主接入参考**，用于展示小程序运行时的能力边界与工程组织方式。
> 代码基于一套既有的小程序示例工程整理而成，已移除品牌标识、内网地址与业务数据，
> 并补充了时序图与分析文档。仓库不声称这些示例页面的原始设计为原创。
>
> 配套的**宿主（原生 App）工程**已完成整理，包含扫码启动、包下载、性能归因等宿主侧实现。

---

## 目录

- [功能覆盖](#功能覆盖)
- [工程结构](#工程结构)
- [核心设计](#核心设计)
- [文档](#文档)
- [如何运行](#如何运行)
- [已做的整理](#已做的整理)
- [已知限制](#已知限制)
- [License](#license)

---

## 功能覆盖

四个 Tab，对应四个分包：

### 组件（31 页）

基础控件全量示例：`icon`、`image`、`map`、`view`、`cover-view`、`cover-image`、`text`、`button`、`swiper`、`scroll-view`、`input`、`picker`、`picker-view`、`radio`、`checkbox`、`label`、`switch`、`slider`、`form`、`textarea` 等。

### 扩展组件（27 页）

`maui-*` 系列业务组件：`button`、`checkbox`、`radio`、`image`、`popup`、`toast`、`sidebar`、`navbar`、`list` 等。

### 接口（67 页）

按 9 个分类组织：

| 分类 | 示例 |
|---|---|
| 开放接口 | 发起支付、授权、设置、自定义 API |
| 基础 | 应用级事件、系统信息、用户登录、`canIUse`、`base64` 转换 |
| 路由 | 页面跳转、跳转第三方小程序、打开第三方应用、退出 |
| UI | 下拉刷新、模态框、Toast、Loading、导航栏、胶囊样式、TabBar |
| 设备 | 网络、陀螺仪、扫码、振动、联系人、电量、屏幕亮度、蓝牙、剪贴板 |
| 网络 | 请求、WebSocket、上传/下载、下载任务 |
| 媒体 | 图片、视频、录音、压缩、文件操作、网络字体 |
| 定位 | 地理位置 |
| 数据 | 本地存储、指标上报、日志上报、自定义埋点 |

### 框架（8 页）

`Behavior`、`relations`、`SJS` 模板、自定义组件、国际化。

---

## 工程结构

```
zekun/
├── app.js               入口：App 注册、i18n、更新检查
├── app.json             4 主包页 + 4 分包
├── project.config.json  工程配置
├── i18n/                zh-CN / en-US / ar / ur
├── behaviors/           Behavior 复用
├── component/           自定义组件
├── image/               资源
└── page/
    ├── common/          公共模板与样式
    ├── util/            工具 + 混入注册
    ├── mixins/          页面混入（API 代理切面）
    ├── tabbar/          4 个 Tab 容器页
    ├── component/       分包 · 组件    31 页
    ├── ui/              分包 · 扩展组件 27 页
    ├── API/             分包 · 接口    67 页
    └── framework/       分包 · 框架     8 页

docs/
├── SEQUENCE.md          运行时序图（启动 → i18n → 更新检查 → 导航）
└── ANALYSIS.md          架构分析：分包策略、i18n、复用机制、改进建议
```

---

## 核心设计

**① 分包按「能力分类」切分**
主包只放 4 个 Tab 列表页，133 个具体示例页全部进分包，按需下载。

**② Tab 列表数据驱动**
4 个 Tab 共用同一套手风琴结构，新增示例只需加一条数据 + 登记分包页面。

**③ 三层国际化**
本地词条 → 远程增量（`mergeLocaleMessage`）→ ICU 选择语法（`{gender, select, ...}`）。

**④ 两套复用机制**
组件用 `Behavior`，页面用自定义混入，补齐 `Page()` 不支持 behaviors 的缺口。

**⑤ API 代理切面**
`page/mixins/api-proxy.js` 在 `ma.*` 调用前统一拦截，集中处理日志与错误。

详见 [docs/ANALYSIS.md](docs/ANALYSIS.md)。

---

## 文档

| 文档 | 内容 |
|---|---|
| [docs/SEQUENCE.md](docs/SEQUENCE.md) | 启动 → i18n → Tab 刷新 → 更新检查 → 页面导航，含 Mermaid 时序图与错误路径 |
| [docs/ANALYSIS.md](docs/ANALYSIS.md) | 分包策略、Tab 组织、i18n 三层机制、Behavior vs 混入、8 项改进建议 |

---

## 如何运行

```bash
# 1. 用小程序开发者工具打开 zekun/ 目录
# 2. 修改 project.config.json 里的 appid 为你自己的
# 3. 需要 Macle 小程序运行时（iOS/Android 宿主）才能渲染 .maml/.mass
```

**注意**：`.maml` / `.mass` 是私有格式（对应常见小程序的 `.wxml` / `.wxss`），不是微信小程序标准格式，**无法直接用微信开发者工具运行**。需要配套的运行时引擎。

配套宿主工程见同目录的 iOS 宿主示例。

---

## 已做的整理

| 项目 | 处理 |
|---|---|
| 品牌标识符（目录名、类名、CSS 类名、方法名） | `macle` → `zekun`，31 个文件 |
| 品牌文案（中英文） | 全部替换 |
| 内网域名 | 改为 `example.com` 占位地址 |
| 内网 IP（`10.x.x.x`） | 改为占位地址 |
| 工程 appid | 改为占位值 |
| 无关子项目（业务小程序、Android 宿主、小示例） | 移除，仅保留示例主体 |
| 文档 | 新增时序图与架构分析 |

**校验**：137 个页面声明全部有对应文件，66 个 `usingComponents` 引用全部有效，16 处本地图片引用全部存在，JSON 全部合法。

---

## 已知限制

- 需要 Macle 运行时才能渲染，无法独立运行
- `ar` / `ur` 词条缺少 RTL 布局支持（见 ANALYSIS.md §4.4）
- Tab 导航数据与 `app.json` 分包清单需两处同步维护
- 启动时远程词条请求阻塞首屏，无超时降级

---

## License

MIT —— 见 [LICENSE](LICENSE)。示例页面源码的使用请遵循原工程授权。
