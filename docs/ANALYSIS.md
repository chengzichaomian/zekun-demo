# 架构分析

本文分析 `zekun/` 这套小程序示例集的工程设计，包括分包策略、Tab 组织、i18n 机制、混入与 Behavior 两套复用方案，以及可改进之处。

---

## 1. 整体结构

```
zekun/
├── app.js              入口：App 注册、i18n 初始化、更新检查
├── app.json            全局配置：4 个主包页面 + 4 个分包
├── project.config.json 工程配置
├── i18n/               4 种语言词条
├── behaviors/          组件级复用（Behavior）
├── component/          自定义组件（detail / relations 等）
├── image/              图标与图片资源
└── page/
    ├── common/         公共模板（head/foot）与样式（weui）
    ├── util/           工具与混入注册
    ├── mixins/         页面级复用（混入）
    ├── tabbar/         4 个 Tab 容器页
    ├── component/      分包：基础组件示例（31 页）
    ├── ui/             分包：扩展组件示例（27 页）
    ├── API/            分包：接口示例（67 页）
    └── framework/      分包：框架能力示例（8 页）
```

### 规模

| 指标 | 数值 |
|---|---|
| 页面总数 | 137（主包 4 + 分包 133） |
| 文件总数 | 823 |
| `.js` / `.json` / `.maml` / `.mass` / `.sjs` | 197 / 185 / 182 / 182 / 31 |
| 语言包 | 4（含 2 种 RTL 语言） |

---

## 2. 分包设计

`app.json` 把能力示例拆成 4 个分包：

```jsonc
{
  "pages": [                       // 主包：只有 4 个 Tab 容器
    "page/tabbar/component/index",
    "page/tabbar/ui/index",
    "page/tabbar/api/index",
    "page/tabbar/framework/index"
  ],
  "subPackages": [
    { "root": "page/component", "pages": [ ... 31 页 ] },
    { "root": "page/ui",        "pages": [ ... 27 页 ] },
    { "root": "page/API",       "pages": [ ... 67 页 ] },
    { "root": "page/framework", "pages": [ ...  8 页 ] }
  ]
}
```

**为什么这样切**

| 考虑 | 说明 |
|---|---|
| 首屏速度 | 主包只有 4 个列表页，冷启动下载量最小 |
| 按需加载 | 用户点进「设备 → 蓝牙」才下载 `page/API` 分包 |
| 能力隔离 | 组件、扩展组件、接口、框架四类互不依赖，可独立更新 |
| 主包上限 | 小程序主包通常有体积上限，分包是唯一出路 |

**分包粒度选择的取舍**

- 粗粒度（本工程）：4 个分包，每个包含一整类能力。优点是配置简单；缺点是单个分包较大。
- 细粒度：把 `page/API` 再按「开放接口/基础/路由/UI/设备/网络/媒体/定位/数据」拆成 9 个分包。加载更快，但 `app.json` 复杂度显著上升。

示例工程选粗粒度是合理的——它的目的是**覆盖能力**，不是做性能最优解。

---

## 3. Tab 组织：数据驱动的列表页

4 个 Tab 页面结构一致，`page/tabbar/api/index.js` 最典型：

```js
Page({
  data: {
    list: [
      {
        id: 'device',
        name: '设备',
        open: false,
        pages: [
          { zh: '蓝牙', url: 'bluetooth/bluetooth', id: 'bluetooth' },
          // ...
        ],
      },
      // ... 共 9 个分类
    ],
  },
  kindToggle(e) {
    // 手风琴：展开当前、收起其余
  },
});
```

**优点**

- 新增一个示例页只需：建目录 + 在 `list` 里加一条 + 在 `app.json` 分包 `pages` 里登记
- 手风琴展开逻辑只有一份，4 个 Tab 复用同一套结构

**问题**：每个 Tab 页把导航数据**硬编码在 `data` 里**，与 `app.json` 的分包页面清单形成**两处重复维护**。漏改任一处的表现是「列表里有但点进去 404」或「页面存在但列表里看不到」。

改进方式是把导航数据抽到 `page/tabbar/nav-config.js`，并写一个校验脚本比对两处（本仓库的 `tools/` 下已有类似校验思路）。

---

## 4. i18n 机制

### 4.1 初始化流程

```js
// app.js
let locales = { defaultLocale: 'zh-CN' };
initI18n(locales);
const i18n = getI18nInstance();

App({
  onLaunch() {
    ma.getSystemInfo({
      success: (result) => {
        i18n.setLocale(result.language);          // 跟随系统语言
        ma.setTabBarItem({ index: 0, text: i18n.t('component') });
        // ...
      },
    });
    // 启动时拉远程词条，补充本地词条
    ma.request({
      url: '...',
      success(res) { i18n.mergeLocaleMessage('zh-CN', res.data); },
    });
  },
});
```

### 4.2 三层词条来源

```
i18n/zh-CN.json        本地词条（随包发布）
        ↓ 加载
i18n 实例
        ↑ 合并
远程 JSON（启动时拉取）  动态词条（不发版修正文案）
```

`mergeLocaleMessage` 是**合并**而非覆盖，因此远程只需下发增量。

### 4.3 词条能力

`i18n/zh-CN.json` 展示了三种高级用法：

```jsonc
{
  "test2": "测试消息二, {label}, {label2}",           // 命名参数插值
  "nested": "嵌套消息: {test}",                        // 引用已有 key
  "nested2": "嵌套消息二: {obj.nested.value}",          // 对象路径取值
  "selectTest": "{gender, select, male {男} female {女} other {其他}}"  // ICU 复数/选择
}
```

`select` 这种 ICU MessageFormat 语法用于处理**性别、数量**等需要按变量分支的文案，比在代码里写 `if/else` 更易维护。

### 4.4 RTL 支持

语言包包含 `ar`（阿拉伯语）与 `ur`（乌尔都语），两者均为**从右到左**书写。RTL 不只是翻译文本，还需要布局镜像。

⚠️ **我在代码里没有找到 RTL 布局切换逻辑**（如 `dir="rtl"` 或镜像样式）。这意味着 `ar`/`ur` 词条大概率只做了文本翻译，**布局仍是 LTR**，视觉上会出现数字方向、图标位置错误。这是一个真实缺陷。

---

## 5. 两套复用方案：Behavior vs 混入

工程里同时存在两种页面/组件复用机制，容易混淆，这里辨析清楚：

| 机制 | 位置 | 适用对象 | 合并方式 |
|---|---|---|---|
| **Behavior** | `behaviors/behavior.js` | **组件**（`Component()`） | `behaviors: [subBehavior]` |
| **混入（mixin）** | `page/mixins/*.js` | **页面**（`Page()`） | `require('./page/util/mixins')` 后调用 `mixins` |

### Behavior

```js
// behaviors/behavior.js
module.exports = Behavior({
  behaviors: [subBehavior],        // 支持 Behavior 嵌套
  properties: { myBehaviorProperty: { type: String, value: '...' } },
  data: { myBehaviorData: '我是behavior' },
  created() { /* ... */ },
  attached() { /* ... */ },
});
```

Behavior 是**组件级**的标准复用单元，有完整的生命周期（`created`/`attached`/`ready`/`moved`）。

### 混入

```js
// app.js 中注册
require('./page/util/mixins');

// page/mixins/api-proxy.js
// 代理 API，在回调前做统一处理
```

混入是**页面级**的扩展，常用于统一切面逻辑（如本工程的 API 代理：所有 `ma.*` 调用前先走一层拦截）。

### 两者为什么不能混用

Behavior 依赖 `Component()` 的构造过程，`Page()` 不支持 `behaviors` 字段。本工程用自定义混入补上页面侧的复用能力——这是**运行时能力缺失时的常规做法**，但也意味着**页面混入与组件 Behavior 的语义不完全一致**，新同学容易用错。

---

## 6. API 代理切面

`page/mixins/api-proxy.js` 实现了对 `ma.*` 的统一拦截：

```js
proxyZekunApi() {
  // 在回调前进行特定处理
},
unproxyZekunApi() { /* 还原 */ },
```

**用途**：

- 统一注入日志、耗时统计
- 统一处理错误码
- 测试时 mock 掉真实调用

这是**横切关注点（cross-cutting concern）**的典型解法。相比在每个页面手写 try/catch，切面只有一处。

**风险**：代理层改动会影响全部 67 个 API 示例页，缺乏隔离。生产环境应加开关。

---

## 7. 可改进之处

以下是分析中发现的实际问题，按严重程度排列：

### 🔴 高

**① `app.js` 的远程请求阻塞启动**

```js
ma.request({
  url: '...',                     // 串行，在 onLaunch 中
  success(res) { i18n.mergeLocaleMessage('zh-CN', res.data); },
});
```

无超时、无失败降级、无缓存。弱网时首屏被拖慢。

建议：改为异步不阻塞，或加 3 秒超时 + 本地缓存上次结果。

**② 缺少 RTL 布局支持**

有 `ar`/`ur` 词条但没有镜像布局，两种语言实际不可用。

**③ Tab 导航数据与 `app.json` 两处维护**

易出现「列表有、页面无」或反之。

### 🟠 中

**④ `setTabBarItem` 重复调用**

`onLaunch` 与 `api/index.js` 的 `onShow` 都刷一遍 Tab 文案，多一次渲染。

**⑤ 隐私信息**

原工程中散布着内网域名与 IP（已在本次整理中替换为占位地址）。`project.config.json` 的 `appid` 仍是真实应用 ID，若该 ID 可用于正式环境，应替换。

**⑥ 错误处理偏弱**

多数 `fail` 分支只 `console.log`，用户无感知。

### 🟡 低

**⑦ 语言包 key 命名不统一**

同时存在 `test`、`window.title`、`cancelEvent` 三种风格。

**⑧ 注释语言混杂**

中英文注释并存。

---

## 8. 这套设计的借鉴价值

抛开缺陷，本工程有三个值得学习的地方：

1. **分包粒度服务于「能力分类」而非「页面数量」**
   组件 / 扩展组件 / 接口 / 框架四类，与文档组织方式一致，新人按分类找东西。

2. **列表页数据驱动**
   4 个 Tab 共用一套手风琴结构，新增示例的边际成本极低。这是「示例工程」的正确抽象。

3. **三层词条 + ICU 语法**
   本地词条、远程增量、ICU 选择语法，覆盖了实际国际化的绝大多数需求。

---

## 9. 相关文档

- 运行时序图：[SEQUENCE.md](./SEQUENCE.md)
- 宿主侧时序与接入指南：见配套的宿主工程 `docs/`
