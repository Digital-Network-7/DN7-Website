<p align="center">
  <a href="https://github.com/Digital-Network-7"><img src="assets/dn7.svg" alt="DN7" width="72" height="72"></a>
</p>
<h1 align="center">DN7 官网</h1>
<p align="center">
  <a href="README.md">English</a> · <strong>简体中文</strong>
</p>

第七网络的产品介绍站。默认展示 Agent 对公网和内网服务器的监控，介绍按需 SSH、SFTP 及分区私网规划。访客可以切换浏览器工作台预览、对比规划中的个人方案、查阅本机运行指南，并通过开发日志追踪实际提交。站点输出为静态文件，无账户采集、支付或 DN7 Server 连接。

## 本机运行

准备 Node.js 24.17 或更高的 24.x 版本和 npm。

```sh
npm ci --ignore-scripts
npm run dev
```

打开[中文首页](http://127.0.0.1:4174/)或[英文首页](http://127.0.0.1:4174/en/)。预览只监听本机回环地址。修改源文件后重新执行 `npm run build`，刷新浏览器即可查看新内容。

| 内容                           | 简体中文    | English        |
| ------------------------------ | ----------- | -------------- |
| 工作台与个人方案               | `/`         | `/en/`         |
| 本地上手、工作台答疑与组件文档 | `/guide/`   | `/en/guide/`   |
| 开发日志                       | `/updates/` | `/en/updates/` |

[共用内容文件](src/content.mjs)集中维护价格、调度顺位和双语文案。[构建模板](src/render.mjs)输出完整 HTML，CSS 负责预览切换和月付、年付切换。浏览器脚本提供大图查看、保留页面锚点的语言切换和复制命令。关闭 JavaScript 仍可阅读指南、切换预览和比较方案。

## 个人方案

官网只显示带宽和调度的档位名称。下表在括号中列出[方案配置](src/content.mjs)中的带宽值和繁忙时的调度顺序。

| 方案  | 带宽            | 调度             |
| ----- | --------------- | ---------------- |
| Free  | 高速（10 Mbps） | 常规（第三顺序） |
| Pro   | 极速（30 Mbps） | 优先（第二顺序） |
| Ultra | 极速（30 Mbps） | 优先（第一顺序） |

## 验证

```sh
npm run check
npm test
npm run build
npx playwright install chromium firefox
npm run e2e
DN7_BROWSER=firefox npm run e2e
```

静态测试检查输出范围、双语页面、内部链接、锚点、价格、品牌文件和预览图尺寸。浏览器测试覆盖键盘操作、320 至 1440 像素布局、图片放大、复制命令、禁用脚本及自动化无障碍检查。设置 `DN7_BROWSER=chrome` 可以在隔离浏览器上下文使用本机 Chrome。测试无需真实账户或外部服务。

## 重新生成产品预览

SVG 母版和触控图标取自 [DN7 Design](https://github.com/Digital-Network-7/DN7-Design/tree/a08b6b35335f706abfa816cbaae995790c5f0d684acc158c2e7e0434ffdfbe59)。当前截图使用 [DN7 WebApp](https://github.com/Digital-Network-7/DN7-WebApp/tree/885b986f0ac64efaad8b4dbbb3b19894899fa48a17ed41ee6fac6b413197626c) 渲染，设备、文件目录、监控指标和终端输出全为合成样例。请勿使用个人工作台的截图。

先安装同级 WebApp 的依赖，保持端口 5173 空闲，再在当前仓库运行以下命令。

```sh
npm run capture -- ../DN7-WebApp --check
npm run capture -- ../DN7-WebApp
npm test
npm run build
```

带 `--check` 的命令在内存中验证中英文桌面与窄屏画面，保留现有图片。省略该参数时，工具会先验证完整的 16 张预览，再写入文件。示例指纹由虚构的设备编号生成，桌面端展示已复核配置，窄屏展示分组设备列表。

[预览工具](scripts/capture.mjs)生成临时构建，测试浏览器在本地提供全部 API 与 WebSocket 消息，整个流程不登录服务器。提交前请核对桌面与窄屏共十六张 PNG。持续集成直接使用已核对的图片。

## 构建产物

`npm run build` 将六个页面和静态资源写入 `dist/`。站点按域名根目录设计，需要目录索引支持。分发时使用新的输出目录，并以[构建清单](scripts/build.mjs)为准。预览进程只供本地开发，持续集成仅执行检查。

[DN7 WebApp](https://github.com/Digital-Network-7/DN7-WebApp) · [DN7 Design](https://github.com/Digital-Network-7/DN7-Design) · [全部项目](https://github.com/Digital-Network-7) · [反馈问题](https://github.com/Digital-Network-7/DN7-Website/issues)
