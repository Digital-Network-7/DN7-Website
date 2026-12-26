export const repository = 'https://github.com/Digital-Network-7'
export const issueTracker = repository + '/DN7-Website/issues'
export const languages = ['zh', 'en']
export const pages = ['home', 'guide', 'updates']
export const routes = { home: '', guide: 'guide/', updates: 'updates/' }
export function path(lang, page = 'home') {
  return (lang === 'zh' ? '/' : '/en/') + routes[page]
}

export const plans = [
  { name: 'Free', month: '0', year: '0', speed: 10, order: 3, networks: 1 },
  {
    name: 'Pro',
    month: '2.99',
    year: '29.90',
    offer: { month: '0.99', year: '9.90', endsAt: '2027-07-01T00:00:00+08:00' },
    speed: 30,
    order: 2,
    networks: 2,
  },
  { name: 'Ultra', month: '9.90', year: '99', speed: 30, order: 1, networks: 5 },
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
  const priority = t('优先', 'Priority')
  return {
    locale: t('zh-CN', 'en'),
    title: {
      home: t('DN7 第七网络 · 浏览器里的服务器工作台', 'DN7 · Your server workspace in the browser'),
      guide: t('本地运行指南 · DN7 第七网络', 'Run DN7 locally · Setup guide'),
      updates: t('开发日志 · DN7 第七网络', 'Development log · DN7'),
    },
    description: {
      home: t(
        '使用 DN7 Agent 管理公网和内网服务器，按授权查看 Linux 运行状态。按需使用 SSH 终端和 SFTP。了解本地构建和个人方案。',
        'Manage public and private servers with DN7 Agent. Monitor Linux hosts with permission and use SSH or SFTP on demand. Explore the local build and personal plans.',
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
    app: t('内测应用', 'App (limited access)'),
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
      '用 DN7 Agent 查看公网和内网服务器的运行状态。需要时，打开 SSH 终端或用 SFTP 传输文件。',
      'Monitor public and private servers with DN7 Agent. Open an SSH terminal or transfer files with SFTP when you need to.',
    ),
    availability: t(
      '在线工作台仅供内测，暂不对外开放注册。',
      'The hosted workspace is in private testing. Public registration is closed.',
    ),
    preview: t('工作台预览', 'Workspace preview'),
    demo: t('示例数据', 'Sample data'),
    views: [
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
          '设备树按组列出 SSH 主机和 Agent 设备，桌面详情显示已核对的主机指纹。',
          'A grouped inventory of SSH hosts and Agents, with a reviewed fingerprint on the desktop.',
        ),
      },
      {
        id: 'terminal',
        label: t('SSH 终端', 'SSH terminal'),
        compact: 'SSH',
        icon: 'terminal',
        alt: t(
          'SSH 终端显示用户手动查询运行时长与磁盘用量的结果。',
          'An SSH terminal showing the results of manual uptime and disk queries.',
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
    ],
    routeHeading: t('先配对，再看状态。', 'Pair a server. Check its health.'),
    routeLead: t(
      '推荐安装 DN7 Agent。只需要命令行或文件传输时，也可单独使用 SSH 和 SFTP。以下为本地联调能力。',
      'We recommend DN7 Agent. For terminal or file access alone, you can also use SSH and SFTP. These features are available in the local test environment.',
    ),
    browser: t('浏览器', 'Browser'),
    target: t('SSH 主机', 'SSH host'),
    agent: 'Agent',
    routes: [
      {
        name: t('Agent 服务器管理', 'Server management with Agent'),
        tag: 'AGENT',
        description: t(
          'Agent 主动连接 Server。核对完整配对 ID 后，可查看在线和待命状态。开启采集后，可查看 Linux 主机的 CPU、内存、磁盘和网络速率。',
          'Agent contacts Server. Match the pairing ID on both screens to view online and standby status. Opt in to see CPU, memory, disk usage and network rates on Linux.',
        ),
        files: t(
          '历史性能、访问流量、告警和端口管理将由 Agent 提供。安装可撤销，失去授权后不会通过 SSH 补采。',
          'Performance history, traffic reports, alerts and port controls are planned for Agent. Revoke the installation at any time. DN7 never switches to SSH to collect metrics.',
        ),
      },
      {
        name: t('按需使用 SSH 与 SFTP', 'SSH and SFTP on demand'),
        tag: 'SSH',
        description: t(
          '普通 SSH 设备只提供终端和文件操作。先核对主机指纹，再分别授权终端和文件任务。断线后不会自动重发按键。',
          'An SSH-only host provides terminal and file operations. Review the host key before granting separate access to terminal and file tasks. A reconnect never replays keystrokes.',
        ),
        files: t(
          '关闭终端后，已授权的 SFTP 任务仍可继续。上传只创建新文件，响应中断时可先查结果。',
          'An approved SFTP job can continue after the terminal closes. Uploads create new files only. You can check the outcome after a connection drops.',
        ),
      },
    ],
    trust: t(
      '本地测试中的 Relay 能读取终端和文件内容。请使用专用测试主机和临时凭据。',
      'The local test Relay can read terminal and file content. Use dedicated test hosts and disposable credentials.',
    ),
    roadmap: t(
      '正式通道计划由客户端与设备端加密内容，Relay 仅转发密文。连接时刻、流量和路由仍可见，安全性也依赖你运行的客户端及其更新。',
      'The planned transport encrypts content between the client and device. Relays will forward ciphertext but can still observe timing, volume and routes. Protection depends on the client build and its updates.',
    ),
    plansTitle: t('个人方案', 'Personal plans'),
    plansIntro: t(
      '支持月付或年付的方案正在规划中。系统分配中继线路，实际速率随节点负载变化。',
      'Monthly and annual plans are proposed. DN7 assigns a relay automatically. Actual speeds vary with node load.',
    ),
    plansNote: t(
      '方案与价格为规划值，单位为人民币。当前测试构建未开放付费订阅。',
      'Proposed prices in Chinese yuan. Paid subscriptions are unavailable in the current test build.',
    ),
    proOffer: (discount, regular, through, from) =>
      t(
        `Pro 优惠价 ${discount}，有效至${through}（含）。${from}起恢复原价 ${regular}（北京时间）。`,
        `The discounted Pro rate of ${discount} applies through ${through}. The regular rate of ${regular} resumes on ${from} (Beijing time).`,
      ),
    monthly: t('月付', 'Monthly'),
    yearly: t('年付', 'Yearly'),
    period: t('计费周期', 'Billing period'),
    month: t('月', 'mo'),
    year: t('年', 'yr'),
    access: t('个人权益', 'Plan features'),
    networks: t('私有网络', 'Private networks'),
    networkPolicy: t(
      '私网规划中，每网设备数不限。Free 仅可在中国大陆建网，Pro 和 Ultra 还可在境外建网。创建时选定区域，同一网络只能加入同区设备。',
      'Planned private networks have no device limit. Free covers mainland China. Pro and Ultra also support networks outside mainland China. Choose a region at creation. Only devices in that region can join.',
    ),
    bandwidth: t('带宽', 'Bandwidth'),
    bandwidthLabels: { 10: t('高速', 'High speed'), 30: t('极速', 'Ultra speed') },
    scheduling: t('调度', 'Scheduling'),
    schedulingLabels: { 1: priority, 2: priority, 3: t('常规', 'Standard') },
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
        t('私网能连接哪些设备？', 'Which devices can share a private network?'),
        t(
          '私网功能仍在开发。规划中只有授权且通过同区核验的 Agent 可以互通，区域创建后不可更改。降级只冻结超出新方案或区域不符的网络，保留配置。',
          'Private networks are in development. Only authorized Agents verified in the same region can communicate. The region is fixed at creation. A downgrade will freeze only excess or ineligible networks and preserve their settings.',
        ),
      ],
      [
        t('DN7 地址可以接收公网邮件吗？', 'Can a DN7 address receive public email?'),
        t(
          '公网收信仍关闭。本地收件箱需另外配置私有投递接口。使用已验证的辅助邮箱注册后，还需绑定验证器并确认保存了恢复码。',
          'Public delivery is closed. The local inbox requires a private delivery adapter. After verifying an external address, bind an authenticator and confirm your saved recovery codes.',
        ),
      ],
      [
        t('添加主机后，为什么没有连接按钮？', 'Why is Connect missing from my host?'),
        t(
          '先关联 SSH 身份。Server 还需授权当前账户、设备和身份，且设备与身份版本均须匹配。WebApp 只连接构建时批准的中继地址。SFTP 权限单独配置。',
          'Link an SSH identity first. Server must authorize your account and the current versions of both the device and identity. WebApp connects only to relay addresses approved at build time. SFTP has its own permissions.',
        ),
      ],
      [
        t('SSH 主机指纹变了，怎么办？', 'What if the SSH host fingerprint changes?'),
        t(
          '先暂停连接。通过独立可信渠道核对主机、端口、登录身份和完整指纹。工作台显示运维人员预先配置的值。无法确认时取消操作。确认信任后，仍需单独发起终端或文件请求。',
          'Pause the connection. Verify the host, port, login identity and full fingerprint through an independent trusted channel. The workspace shows a value supplied by an operator. Cancel if anything is unclear. After confirming trust, start the terminal or file operation separately.',
        ),
      ],
      [
        t('如何让另一台设备退出登录？', 'How do I sign out a different browser?'),
        t(
          '打开账户中的“账户安全”，选中另一份登录，核对浏览器、系统和时间，再选择“撤销登录”。该登录下的终端和文件授权会失效。选择“退出其他登录”并验证当前密码，可保留本机登录，退出其余所有登录。',
          'Open Account security in your account. Check the browser, platform and time before choosing Revoke login. That login loses its terminal and file access. To keep only the current login, choose Sign out other logins and confirm your current password.',
        ),
      ],
      [
        t('修改 DN7 密码会影响 SSH 身份吗？', 'Does changing my DN7 password change SSH access?'),
        t(
          '先保存暂存下载。“修改密码”会退出所有浏览器，包括当前浏览器，并结束相关终端和文件授权。已保存的主机、身份引用和 Agent 配对仍会保留。主机本身的 SSH 密码或密钥不会随之更改。',
          'Save any staged downloads first. Change password signs out every browser, including this one, and ends the associated terminal and file access. Saved hosts, identity references and paired Agents remain. The SSH password or key on the host stays unchanged.',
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
    verifyStack: t('按固定版本复验八个项目', 'Reproduce the eight-project checks'),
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
        '2026-12-26',
        'WebApp',
        '1b51c61efaa92417d00513d761aeba3b07806a4b0b4f725749cc27d5dcfe66b0',
        t('在工作台阅读测试邮件', 'Read local mail in the workspace'),
        t(
          '浏览器联调覆盖验证器、收件、纯文本阅读与移除结果核对。附件保持隔离。',
          'Browser checks cover authenticator setup, private receipt, plain text and removal reconciliation. Attachments remain quarantined.',
        ),
      ],
      [
        '2026-12-26',
        'Server',
        '11176668d88a5a3c62a2f15a02aeda0897ebf62bc28226e70a8a7056e45e7b1c',
        t('将个人邮箱纳入 Server', 'Bring personal inboxes into Server'),
        t(
          '按永久账户和地址版本核对投递。读信要重新核对会话与授权，公网收信和注册保持关闭。',
          'Local delivery checks the permanent account and address revision. Reading requires a live session and a separate unlock. Public receipt and registration remain closed.',
        ),
      ],
      [
        '2026-12-24',
        'Server',
        'a5eb1f5dc2005b87c9afd51ef7b4f61238c6c12ca0968519ff923ace8f3a2117',
        t('在备份副本上演练升级', 'Rehearse a database upgrade'),
        t(
          '停机复制测试数据，在副本上核对两个账户、三份登录和关联资产。旧程序会拒绝新版数据库，恢复较早的备份可能带回当时的权限。',
          'A test upgrade preserves two accounts, three logins and their saved records. The older binary refuses the newer database. Restoring an old backup can reinstate earlier permissions.',
        ),
      ],
      [
        '2026-12-24',
        'MiniApp',
        '422213f9b9506e66da53254a90e286f4d57083c441f0b2deadcaab1768d4e44b',
        t('移动端复核主机指纹', 'Review mobile host key decisions'),
        t(
          '移动端逻辑已在 Node 中连接临时服务，验证复核、重新读取和撤回后的访问变化。微信环境和真机仍待验证。',
          'The portable client checks a host fingerprint, rereads the decision and handles withdrawal against temporary services in Node. WeChat and physical device testing are pending.',
        ),
      ],
      [
        '2026-12-24',
        'WebApp',
        '885b986f0ac64efaad8b4dbbb3b19894899fa48a17ed41ee6fac6b413197626c',
        t('管理浏览器登录', 'Manage browser logins'),
        t(
          '可以单独撤销另一份登录，或验证当前密码后退出其余登录。两个浏览器分别验证了终端撤销、修改密码后重新登录及文件下载。',
          'Revoke one other login or confirm your current password to sign out the rest. Two isolated browser profiles exercise terminal retirement, sign-in after a password change and file download.',
        ),
      ],
      [
        '2026-12-24',
        'WebApp',
        '55d58f1771cdb3edf54d3076aac6f411c7e18572c8252b3ef45aa21d4ba39b76',
        t('连接前核对 SSH 主机指纹', 'Review SSH host keys before connecting'),
        t(
          '需要复核的设备会显示预配置指纹。撤回信任后，终端和传输同时停止。即使再次信任相同指纹，旧标签也不能据此恢复授权。',
          'Devices with review enabled show the proposed fingerprint. Withdrawing trust stops terminals and transfers. Trusting the same key again does not authorize an earlier tab.',
        ),
      ],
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
