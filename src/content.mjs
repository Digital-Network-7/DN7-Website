export const repository = 'https://github.com/Digital-Network-7'
export const issueTracker = repository + '/DN7-Website/issues'
export const languages = ['zh', 'en']
export const pages = ['home', 'guide', 'updates']
export const routes = { home: '', guide: 'guide/', updates: 'updates/' }
export function path(lang, page = 'home') {
  return (lang === 'zh' ? '/' : '/en/') + routes[page]
}

export const plans = [
  { name: 'Free', month: '0', year: '0', speed: 10, order: 3 },
  { name: 'Pro', month: '0.99', year: '9.90', speed: 30, order: 2 },
  { name: 'Ultra', month: '9.90', year: '99', speed: 30, order: 1 },
]

export const commands = {
  server: [
    'git clone https://github.com/Digital-Network-7/DN7-Server.git',
    'cd DN7-Server',
    'sh scripts/core.sh prepare',
    'cargo fetch --locked',
    'cargo run --frozen -- --data-dir .local --origin http://localhost:5173',
  ].join('\n'),
  web: [
    'git clone https://github.com/Digital-Network-7/DN7-WebApp.git',
    'cd DN7-WebApp',
    'npm ci --ignore-scripts',
    'npm run dev',
  ].join('\n'),
}
export function content(lang) {
  const zh = lang === 'zh'
  const t = (a, b) => (zh ? a : b)
  return {
    locale: t('zh-CN', 'en'),
    title: {
      home: t('DN7 第七网络 · 浏览器里的服务器工作台', 'DN7 · Your server workspace in the browser'),
      guide: t('本地运行指南 · DN7 第七网络', 'Run DN7 locally · Setup guide'),
      updates: t('开发日志 · DN7 第七网络', 'Development log · DN7'),
    },
    description: {
      home: t(
        '管理 SSH 主机与身份，使用多标签终端、SFTP 文件传输和 Agent 设备监控。浏览 DN7 的本地测试构建、运行指南与个人方案。',
        'Use SSH terminals, SFTP transfers and Agent monitoring in one browser workspace. Explore the local build and personal plan options.',
      ),
      guide: t(
        '在 macOS 或 Linux 上从源码启动 DN7 Server 与 WebApp，创建测试账户并了解如何验证终端和设备配对。',
        'Start DN7 Server and the Web App from source on macOS or Linux. Create a test account and find the local SSH and Agent checks.',
      ),
      updates: t(
        '通过公开仓库、测试记录和协议文档，追踪 DN7 终端、设备配对和工作台的开发进展。',
        'Follow the development of the DN7 terminal, Agent pairing and device workspace through public code, test tools and contracts.',
      ),
    },
    nav: {
      home: t('工作台', 'Workspace'),
      plans: t('个人方案', 'Plans'),
      guide: t('快速上手', 'Get started'),
      updates: t('开发日志', 'Dev log'),
    },
    skip: t('跳到正文', 'Skip to content'),
    menu: t('菜单', 'Menu'),
    navigate: t('主导航', 'Main navigation'),
    switchLanguage: t('English', '简体中文'),
    languageLabel: t('切换到英文', 'Switch to Simplified Chinese'),
    name: t('第七网络', 'Digital Network Seven'),
    source: t('查看源码', 'Source code'),
    start: t('本地运行', 'Run locally'),
    docs: t('项目文档', 'Project docs'),
    support: t('反馈问题', 'Report a problem'),
    close: t('关闭', 'Close'),
    expand: t('放大预览', 'Enlarge preview'),
    category: t('第七网络 · 服务器工作台', 'Digital Network Seven'),
    connections: t('连接路径', 'Connections'),
    heading: t(['一个标签页', '管理多台服务器'], ['One tab for', 'your servers']),
    intro: t(
      '在浏览器里切换 SSH 会话、收发文件，随时查看内网设备的运行状态。',
      'Switch SSH sessions, transfer files and check on private devices from one browser workspace.',
    ),
    availability: t('当前提供本地测试构建', 'Local test build available'),
    preview: t('工作台预览', 'Workspace preview'),
    demo: t('示例数据', 'Sample data'),
    views: [
      {
        id: 'terminal',
        label: t('SSH 终端', 'SSH terminal'),
        compact: 'SSH',
        icon: 'terminal',
        alt: t(
          'SSH 终端显示主机的运行时长和磁盘使用量。',
          'An SSH terminal showing host uptime and disk usage.',
        ),
      },
      {
        id: 'files',
        label: 'SFTP',
        icon: 'folder',
        alt: t(
          'SFTP 目录显示文件夹、文件大小和上传下载操作。',
          'The SFTP panel shows folders, file sizes and transfer controls.',
        ),
      },
      {
        id: 'agent',
        label: t('资源监控', 'Agent status'),
        compact: t('监控', 'Agent'),
        icon: 'activity',
        alt: t(
          'Agent 设备面板显示待命状态、CPU、内存、根文件系统和网络速率。',
          'Agent details showing standby status, CPU, memory, root filesystem usage and network rates.',
        ),
      },
      {
        id: 'devices',
        label: t('设备管理', 'Devices'),
        icon: 'server',
        alt: t(
          '按组整理 SSH 主机，查看地址、身份、用户名和标签。',
          'A grouped SSH inventory with host, identity, username and tags.',
        ),
      },
    ],
    routeHeading: t('两种接入方式，一棵设备树。', 'Two ways into one device tree.'),
    routeLead: t(
      '从主机地址开始，或让内网设备上的 Agent 主动连接 Server。',
      'Start with an SSH address or let an Agent on a private device reach out to DN7 Server.',
    ),
    browser: t('浏览器', 'Browser'),
    target: t('SSH 主机', 'SSH host'),
    agent: t('内网设备', 'Private host'),
    routes: [
      {
        name: t('多标签 SSH', 'Tabbed SSH'),
        tag: 'SSH',
        files: t(
          'SFTP 单独授权。关闭终端后文件任务仍可继续。上传只创建新文件，结果不明时可以先查状态。',
          'SFTP has separate permissions. Transfers can continue after you close a terminal. Uploads create new files only. If a result is unclear, check its status.',
        ),
        description: t(
          'Server 核对账户、设备和登录身份，签发一次性会话票据。浏览器通过获准的 Relay 连接目标主机，断线后不会重发按键。',
          'Server checks the account, device and identity, then issues a single-use ticket. An approved Relay connects to the SSH host. The browser never replays keystrokes after a disconnect.',
        ),
      },
      {
        name: t('Agent 配对与监控', 'Agent pairing and monitoring'),
        tag: 'AGENT',
        description: t(
          '核对两端的完整配对 ID 后确认绑定。查看在线与待命状态，按需采集 Linux 资源指标。可更换或撤销安装。',
          'Match the full pairing ID on both screens. Check whether a device is online or on standby, and opt in to Linux metrics. You can replace or revoke an installation.',
        ),
      },
    ],
    trust: t(
      'Relay 会处理终端内容和传输的文件。请只在你信任的环境中运行，使用测试账户和专用测试主机。',
      'Relay processes terminal sessions and transferred files. Use the local build in a trusted environment with test accounts and dedicated test hosts.',
    ),
    roadmap: t('通过 Agent 打开远程终端仍在规划中。', 'Remote shells through Agent are planned.'),
    plansTitle: t('个人方案', 'Personal plans'),
    plansIntro: t(
      '按月或按年订阅，系统自动分配中继线路。',
      'Monthly or annual billing, with automatic relay selection.',
    ),
    plansNote: t(
      '方案与价格为规划值，单位为人民币。当前测试构建未开放付费订阅。',
      'Proposed prices in Chinese yuan. Paid subscriptions are unavailable in the current test build.',
    ),
    monthly: t('月付', 'Monthly'),
    yearly: t('年付', 'Yearly'),
    period: t('计费周期', 'Billing period'),
    month: t('月', 'mo'),
    year: t('年', 'yr'),
    access: t('个人权益', 'Plan features'),
    speed: t('高速带宽', 'High-speed bandwidth'),
    priority: t('繁忙时调度顺位', 'Traffic priority under load'),
    orders: t(['第一顺位', '第二顺位', '第三顺位'], ['First', 'Second', 'Third']),
    guideTitle: t('从本机开始。', 'Start on your machine.'),
    guideLead: t(
      '先在本地运行 Server 和 WebApp。你可以注册测试账户、整理设备和身份。SSH、SFTP 与 Agent 需要单独的联调环境。',
      'Run Server and the Web App locally to register a test account and organize hosts and identities. SSH, SFTP and Agent integration checks use separate environments.',
    ),
    prerequisites: t(
      '准备 macOS 或 Linux、支持 SHA-256 仓库的 Git、rustup、C 编译工具，以及 Node.js 24.17 或更高的 24.x 版本与 npm。使用空目录并保持 5173 与 18700 端口空闲。',
      'Use macOS or Linux, Git with SHA-256 repository support, rustup, a C toolchain, Node.js 24.17 or later in the 24.x series, and npm. Start in an empty directory with ports 5173 and 18700 free.',
    ),
    guideSteps: [
      {
        name: t('启动控制服务', 'Start the control plane'),
        body: t(
          '在第一个终端执行。首次运行将获取锁定的 Core 版本，并在 Server 项目下创建私有的 .local 数据目录。保持进程运行。',
          'Run these commands in the first terminal. Setup retrieves the pinned Core checkout. Server creates a private .local data directory in its project. Leave it running.',
        ),
        code: commands.server,
      },
      {
        name: t('启动浏览器工作台', 'Launch the browser workspace'),
        body: t(
          '在第二个终端进入同一个初始目录，保持两个仓库同级。开发服务器会转发同源 API 请求。',
          'Open a second terminal in the same starting directory so both repositories sit side by side. The development server proxies same-origin API requests.',
        ),
        code: commands.web,
      },
      {
        name: t('创建测试账户', 'Create a test account'),
        body: t(
          '打开本机工作台并注册。先创建 SSH 身份，再创建设备并关联身份。只使用测试资料。身份记录仅保存元信息，请勿填入真实的 SSH 密码或私钥。',
          'Open the local workspace and register. Create an SSH identity, then add a host and link that identity. Use test values. Profiles store metadata only. Never enter an actual SSH password or private key.',
        ),
        link: 'http://localhost:5173',
      },
    ],
    questionsTitle: t('工作台常见问题', 'Workspace questions'),
    questions: [
      [
        t('添加主机后，为什么没有连接按钮？', 'Why is Connect missing from my host?'),
        t(
          '先关联 SSH 身份。Server 还需授权当前账户、设备和身份，且设备与身份版本均须匹配。WebApp 只连接构建时批准的中继地址。SFTP 权限单独配置。',
          'Link an SSH identity first. Server must authorize your account and the current versions of both the device and identity. WebApp connects only to relay addresses approved at build time. SFTP has its own permissions.',
        ),
      ],
      [
        t('Agent 在线和待命各表示什么？', 'What do online and standby mean?'),
        t(
          '在线表示 Server 最近收到设备心跳。待命已确认表示中继通道已就绪。两种状态都不会授予 SSH 或文件访问权限。',
          'Online means Server received a recent heartbeat. Standby means the relay channel is ready. Neither status grants shell or file access.',
        ),
      ],
      [
        t('重新连接会重复上次的命令吗？', 'Will a reconnect repeat my last command?'),
        t(
          '选择重新连接后，工作台复核授权并打开新标签。旧标签保留在当前页面供查阅，按键和快捷指令不会重发。先检查远端任务状态，再决定是否继续。',
          'Reconnect checks access again and opens a new tab. You can still read the old tab in the current page. Keystrokes and snippets are never replayed. Check the remote task before deciding what to do next.',
        ),
      ],
      [
        t('如何使用快捷指令？', 'How do I use snippets?'),
        t(
          '在侧栏保存单行文本。服务器以可读文本保存指令，请勿填写密钥或密码。在已连接的终端选择粘贴快捷指令，核对目标和全文后确认。工作台不会附加回车，某些终端程序仍会立即响应输入。',
          'Save one line from the sidebar. Server stores snippets as readable text, so leave out secrets. Choose Paste snippet in a connected terminal, then check the target and full text before confirming. No Enter key is sent. Some programs can still act on input immediately.',
        ),
      ],
      [
        t('怎么查看本月用量？', 'Where can I check my monthly usage?'),
        t(
          '打开账户查看按 UTC 自然月统计的已确认用量。预留和待核实的流量单独列出。计量未启用或本月暂无任务记录时，用量留空。',
          'Open your account to check confirmed usage for the UTC calendar month. Reserved and pending bytes appear separately. Usage stays blank when metering is off or there are no records this month.',
        ),
      ],
    ],
    verification: t('继续验证', 'Continue testing'),
    verificationLead: t(
      '本地账户不会自动获得远程访问权限。按组件说明搭建受限测试环境，使用一次性凭据。',
      'A local account has no automatic remote access. Follow the component guides to set up an isolated environment with disposable credentials.',
    ),
    resources: [
      ['WebApp', t('浏览器工作台及 SSH、SFTP 联调', 'Web App, SSH and SFTP checks')],
      ['Server', t('账户、设备与会话授权', 'Account, device and session authorization')],
      [
        'Relay',
        t('受限 OpenSSH 终端联调', 'Isolated OpenSSH checks'),
        t('/blob/main/tools/lab/README.zh-CN.md', '/tree/main/tools/lab'),
      ],
      [
        'Agent',
        t('本机配对与可撤销的设备安装', 'Local pairing and revocable installations'),
        t('/blob/main/tools/local/README.zh-CN.md', '/tree/main/tools/local'),
      ],
      ['Core', t('SSH、SFTP 和 Agent 协议', 'SSH, SFTP and Agent contracts')],
    ],
    copy: t('复制命令', 'Copy commands'),
    copied: t('已复制', 'Copied'),
    copyFail: t('请手动选择命令复制', 'Select and copy the commands manually'),
    changesTitle: t('开发日志', 'Development log'),
    changesLead: t(
      '这里记录已在隔离环境中验证的工作。查看对应代码，了解测试范围与当前限制。',
      'Follow the work verified in local test environments. Each entry links to the relevant code and its test scope.',
    ),
    changes: [
      [
        '2026-12-24',
        'WebApp',
        '382a8fc4bb21a99891671653a848c578302d8155bc032cdb8339c2f8e006cf35',
        t('分开查看已确认与预留流量', 'Separate confirmed usage and reservations'),
        t(
          '账户按 UTC 自然月显示上传、下载和高速用量。预留和待核实的流量单独列出，可展开核对精确字节数。',
          'The account view reports uploads, downloads and high-speed usage for the UTC calendar month. Reservations appear separately. Expand the breakdown to see exact byte counts.',
        ),
      ],
      [
        '2026-12-24',
        'WebApp',
        'afab08f85f1a31ed618ba88048d422ef6712060b389ecd43d74a5f995a2310ff',
        t('断开后另开标签重连', 'Reconnect in a new tab'),
        t(
          '手动重连时重新核对账户、设备和身份，保留原标签的输出。窄屏提供终端快捷键，同名标签按序号区分。',
          'Reconnect checks the account, device and identity again and keeps the old output in its tab. Narrow screens gain touch keys and tabs with the same name get distinct numbers.',
        ),
      ],
      [
        '2026-12-24',
        'WebApp',
        '91c96780e581652dec0d747782fb1f6acce57498a85e8260ba250b0144837b08',
        t('先核对，再粘贴快捷指令', 'Review a snippet before pasting'),
        t(
          '个人指令库支持保存与搜索单行文本。在当前终端核对主机、身份和全文后才能粘贴。切到后台或会话结束时，预览自动失效。',
          'Save and search single-line snippets. Review the host, identity and full text before pasting into the current terminal. The preview expires on leaving the page or ending the session.',
        ),
      ],
      [
        '2026-12-24',
        'WebApp',
        'a0485c56863625ca69afbfaa0952744d3164e413b47c41996db271ceea09de77',
        t('在终端旁浏览和传输文件', 'Browse files alongside your terminal'),
        t(
          'Chrome 和 Firefox 均已通过真实 OpenSSH SFTP 联调。测试逐字节核对空文件和多块数据，验证旧标签页无法覆盖同名文件，并检查取消后没有发布新文件。',
          'Chrome and Firefox passed local OpenSSH SFTP checks. Empty and multi-chunk files matched byte for byte. A stale tab could not overwrite a file, and a cancelled upload left no new file.',
        ),
      ],
      [
        '2026-12-23',
        'WebApp',
        '9707672ef8de1b67f126b04ee1021161def28af79b0b79cc466c8889c1b73615',
        t('Agent 进入设备树', 'Agents join the device tree'),
        t(
          '核对名称与完整配对 ID 后再确认。Chrome 和 Firefox 已验证两次真实安装的替换与撤销流程，更新安装时保留原设备 ID。',
          'Confirm the device name and full pairing ID before binding. Chrome and Firefox checks cover two local installations, replacement with a stable device ID, and revocation.',
        ),
      ],
      [
        '2026-12-23',
        'WebApp',
        '240efb52fded69687ded3a31afd773e2603bbfc3e3a67efac25119e9d1e077e8',
        t('从网页登录到 SSH 终端', 'From sign-in to an SSH terminal'),
        t(
          '在真实浏览器中连接受限 OpenSSH 会话，验证中文输出、中断、调整窗口和设备资料变更后自动撤销授权。',
          'The browser opens a restricted OpenSSH session. Tests cover UTF-8 output, interrupts, terminal resizing and automatic revocation after a device edit.',
        ),
      ],
      [
        '2026-12-23',
        'Core',
        'b3310a670f03ea0d3e3880190c32f097838a3177526867d751cb9a85af41bfd3',
        t('Agent V1 控制协议', 'Agent V1 control protocol'),
        t(
          '定义配对、注册、心跳和撤销流程。独立的 Rust 和 TypeScript 测试校验相同的消息样例。',
          'The protocol defines pairing, registration, heartbeat and revocation. Rust and TypeScript tests check the same message fixtures.',
        ),
      ],
    ],
    viewCode: t('查看提交', 'View commit'),
    back: t('返回工作台预览', 'Back to the preview'),
  }
}
