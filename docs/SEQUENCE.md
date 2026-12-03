# 小程序运行时序图

本文描述 **小程序侧**（`zekun/` 目录）从冷启动到运行时态的完整调用链。

> **与宿主侧时序图的关系**
>
> | 视角 | 内容 | 位置 |
> |---|---|---|
> | 宿主（原生） | 扫码 → 拉体验包 → 下载 → 启动 → 性能上报 | 宿主工程 `docs/SEQUENCE.md` |
> | 小程序（本文） | 启动 → i18n 初始化 → 更新检查 → Tab 渲染 → 页面导航 | 本文件 |
>
> 宿主的「启动」步骤结束后，控制权才交给小程序引擎执行本文的流程。两者首尾相接。

---

## 0. 全景图

```mermaid
sequenceDiagram
    autonumber
    participant Host as 宿主 App
    participant Engine as 小程序引擎
    participant App as app.js
    participant I18n as i18n 模块
    participant Update as UpdateManager
    participant Tab as TabBar
    participant Page as 页面

    Host->>Engine: 加载包并创建运行上下文
    Engine->>App: App() 注册，执行 onLaunch
    App->>I18n: initI18n({defaultLocale:'zh-CN'})
    App->>I18n: getI18nInstance()
    App->>Engine: require('./page/util/mixins')

    rect rgb(245, 248, 255)
    Note over App,I18n: 启动阶段：语言与远程词条
    App->>Engine: ma.getSystemInfo()
    Engine-->>App: { language }
    App->>I18n: setLocale(result.language)
    App->>Engine: ma.request(远程词条 JSON)
    Engine-->>App: 词条数据
    App->>I18n: mergeLocaleMessage('zh-CN', res.data)
    end

    rect rgb(245, 255, 248)
    Note over App,Engine: TabBar 文案随语言刷新
    App->>Engine: ma.setTabBarItem({index:0..3, text})
    end

    rect rgb(255, 250, 245)
    Note over App,Update: 版本更新检查
    App->>Engine: ma.getUpdateManager()
    App->>Update: onCheckForUpdate / onUpdateReady / onUpdateFailed
    Update-->>App: hasUpdate?
    opt 有新版本
        App->>Engine: ma.showModal 询问是否重启
        App->>Update: applyUpdate()
    end
    end

    Engine->>Tab: 渲染首个 Tab 页面
    Tab->>Page: 执行 Page({...}) 的 onLoad / onShow
    Page->>Engine: setData → 视图更新
```

---

## 1. 阶段一：App 注册与 i18n 初始化

**代码位置**：`zekun/app.js`

```mermaid
sequenceDiagram
    participant App as app.js
    participant I18n as i18n
    participant Mixin as page/util/mixins.js

    App->>App: initI18n({ defaultLocale: 'zh-CN' })
    Note right of App: 词条来自 i18n/zh-CN.json<br/>en-US.json / ar.json / ur.json
    App->>I18n: getI18nInstance()
    I18n-->>App: i18n 单例
    App->>Mixin: require('./page/util/mixins')
    Note right of Mixin: 为 Page 注入混入能力
    App->>I18n: i18n.onLocaleChange(callback)
    App->>App: App({ onLaunch, onHide, globalData })
```

**要点**

- `initI18n` / `getI18nInstance` 是**全局函数**，由运行时注入，不是模块导出。
- 混入能力（`mixins`）通过 `require` 的副作用完成注册，必须先于任何 `Page()` 调用。
- 语言包支持 **4 种语言**：`zh-CN`、`en-US`、`ar`（阿拉伯语，RTL）、`ur`（乌尔都语，RTL）。

---

## 2. 阶段二：语言与远程词条

```mermaid
sequenceDiagram
    participant App as app.js
    participant Engine as 引擎
    participant I18n as i18n
    participant Remote as 远程词条服务

    App->>Engine: ma.getSystemInfo()
    Engine-->>App: { language: 'zh-CN' | 'en-US' | ... }
    App->>I18n: setLocale(result.language)
    App->>Remote: ma.request({ url: 远程词条 })
    alt 请求成功
        Remote-->>App: res.data（词条对象）
        App->>I18n: mergeLocaleMessage('zh-CN', res.data)
        Note right of I18n: 远程词条覆盖/补充本地词条
    else 请求失败
        Remote-->>App: fail
        Note over App: 静默忽略，沿用本地词条
    end
```

**为什么启动时就 request 远程词条**

小程序包体积有限，词条不可能全部内置。启动时拉一次远程词条，可以让运营在不发版的情况下修正文案。

**风险点**：这一请求是**串行阻塞在 onLaunch 里**的，且没有超时与失败降级提示。网络差时会拖慢首屏。改进方式见 `docs/ANALYSIS.md` 的「改进建议」。

---

## 3. 阶段三：TabBar 文案刷新

```mermaid
sequenceDiagram
    participant App as app.js
    participant Tab as page/tabbar/*/index.js
    participant Engine as 引擎
    participant I18n as i18n

    App->>Engine: ma.setTabBarItem({index:0, text: i18n.t('component')})
    App->>Engine: ma.setTabBarItem({index:1, text: i18n.t('ui')})
    App->>Engine: ma.setTabBarItem({index:2, text: i18n.t('api')})
    App->>Engine: ma.setTabBarItem({index:3, text: i18n.t('framework')})

    Note over Tab: 切到 API Tab 时
    Tab->>I18n: getI18nInstance()
    Tab->>Engine: ma.setTabBarItem（再次刷新 4 个 Tab）
```

**注意**：`onLaunch` 与 `api/index.js` 的 `onShow` **都会**调用 `setTabBarItem` 刷一遍文案。这是为了覆盖「用户在小程序内切换语言后回到 Tab」的场景，但存在重复调用。

---

## 4. 阶段四：版本更新检查

```mermaid
sequenceDiagram
    participant App as app.js
    participant Update as UpdateManager
    participant Engine as 引擎

    App->>Engine: ma.getUpdateManager()
    Engine-->>App: updateManager
    App->>Update: onCheckForUpdate(cb)
    Update-->>App: { hasUpdate: boolean }
    App->>Update: onUpdateReady(cb)
    App->>Update: onUpdateFailed(cb)

    opt onUpdateReady 触发
        App->>Engine: ma.showModal({ title:'更新提示', content:'...是否重启应用？' })
        Engine-->>App: { confirm: true }
        App->>Update: applyUpdate()
        Note right of Update: 应用新版本并重启
    end
```

**三个回调的分工**

| 回调 | 触发时机 | 本工程的处理 |
|---|---|---|
| `onCheckForUpdate` | 检查完成 | 打印 `hasUpdate` |
| `onUpdateReady` | 新版本已下载完成 | 弹窗询问是否重启 |
| `onUpdateFailed` | 下载失败 | 打印日志 |

---

## 5. 阶段五：页面导航

```mermaid
sequenceDiagram
    participant User as 用户
    participant Tab as api/index.js
    participant Engine as 引擎
    participant Page as 子页面

    User->>Tab: 点击分类（如「设备」）
    Tab->>Tab: kindToggle(e)
    alt 点击的是分类标题
        Tab->>Tab: list[i].open = !list[i].open<br/>其余分类置为 false（手风琴）
    else 点击的是具体条目
        Tab->>Engine: ma.navigateTo({ url: 'pages/' + url })
        Engine->>Page: 创建页面实例
        Page->>Page: onLoad(options)
        Page->>Page: onShow()
    end
```

**分包加载**：`pages/API/pages/xxx` 属于分包 `page/API`，首次 `navigateTo` 时才下载。

---

## 6. 性能上报链路（小程序侧发起）

小程序通过 `ma.*` 系列 API 触发上报，最终由宿主的 `EventReporter` 接收：

```mermaid
sequenceDiagram
    participant Page as 页面
    participant Engine as 引擎
    participant Host as 宿主 EventReporter
    participant Server as 上报服务

    Page->>Engine: ma.reportPerformance / reportLog / reportEvent
    Engine->>Host: MacleSdkDelegate onEventReport:eventName:eventParam:
    Host->>Host: 缓存阶段事件
    Note over Host: 首页首帧完成时结算 5 项指标
    Host->>Server: POST eventReportUrl
```

对应页面：`page/API/pages/report-performance`、`report-log`、`report-event`。

---

## 7. 错误路径

| 场景 | 表现 | 代码位置 |
|---|---|---|
| 远程词条请求失败 | 无提示，沿用本地词条 | `app.js` |
| 更新下载失败 | 仅打印日志 | `app.js` `onUpdateFailed` |
| 分包加载失败 | `navigateTo` fail | 各 Tab 页 |
| 语言包缺失对应 key | 显示 key 本身 | `i18n/*.json` |
| Tab 页重复 `setTabBarItem` | 无明显问题，但多一次渲染 | `app.js` + `api/index.js` |

---

## 8. 文件索引

| 阶段 | 文件 |
|---|---|
| App 注册 / i18n | `zekun/app.js` |
| 全局配置 | `zekun/app.json`、`zekun/project.config.json` |
| 词条 | `zekun/i18n/{zh-CN,en-US,ar,ur}.json` |
| 混入机制 | `zekun/page/util/mixins.js`、`zekun/page/mixins/*.js` |
| Behavior | `zekun/behaviors/{behavior,subBehavior}.js` |
| Tab 页面 | `zekun/page/tabbar/{component,ui,api,framework}/index.js` |
| 上报页面 | `zekun/page/API/pages/report-*` |
