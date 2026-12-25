// AI 通识现状资料：按课堂用途分类；日期案例不代表当前最新版本。
const AI_LANDSCAPE_TOOLS = [
  ['AIGC','文字与资料','豆包','问答、起草与改写','把一段活动说明改成适合口播的文字，保留已核实事实。','https://www.doubao.com/about'],
  ['AIGC','文字与资料','DeepSeek','对话与推理','把一个问题拆成步骤，列出需要补充的条件。','https://www.deepseek.com/'],
  ['AIGC','文字与资料','千问','对话与内容生成','比较三种读书会方案，用同一组标准解释差异。','https://qwen.ai/'],
  ['AIGC','文字与资料','Kimi','资料阅读与知识工作','阅读允许使用的资料，整理摘要和待核实事项。','https://www.kimi.com/'],
  ['AIGC','图片与视频','即梦 AI','图片、视频创作入口','先做读书会配图，再尝试把静态画面变为短视频。','https://jimeng.jianying.com/ai-tool/home'],
  ['AIGC','文字与资料','Claude','对话与文件创作','用虚构数据做活动预算草稿，检查计算和假设。','https://www.anthropic.com/news/claude-sonnet-4-5'],
  ['Agent','工作流程','扣子','智能体与工作流搭建','把读取资料、提取事项、生成行动表连接成流程。','https://docs.coze.cn/guides_workflow'],
  ['Agent','工作流程','Dify','AI 应用、Agent 与工作流','基于自己的资料搭一个问答入口，再测试引用是否准确。','https://docs.dify.ai/en/home'],
  ['Vibe Coding','网页与小工具','Cursor','AI 编程工具','说明一个倒计时页面的需求，再检查按钮和时间是否正确。','https://cursor.com/'],
  ['Vibe Coding','网页与小工具','Claude Code','理解代码、编辑文件与运行命令','给现有小游戏增加暂停功能，逐项验证行为。','https://code.claude.com/docs/en/overview'],
  ['Vibe Coding','网页与小工具','扣子编程','AI 编程与工作流开发','用自然语言提出流程需求，再调试输入与输出。','https://docs.coze.cn/guides_ai_powered_workflow_development']
];
const AI_LANDSCAPE_MODELS = [
  ['Qwen / 通义千问','通用语言与多模态模型家族','Qwen3 是一个具体系列；同系列还有不同尺寸和配置。','模型名称：Qwen3.7-Plus、Qwen3.6-Plus、Qwen3.5-Plus、Qwen3.5-Flash。','https://www.alibabacloud.com/help/en/model-studio/text-generation-model'],
  ['DeepSeek','推理、语言与多模态模型家族','R1、V3.2、V4、V4.1-Flash 是不同阶段的具体模型名称。','模型名称：DeepSeek-V4.1-Flash、DeepSeek-V4 Preview、DeepSeek-V3.2、DeepSeek-V3.2-Speciale、DeepSeek-R1。','https://www.deepseek.com/en/news/'],
  ['Claude','语言、推理与代码能力模型家族','Sonnet、Opus、Haiku 等名称对应不同系列。','模型名称：Claude Fable 5.1、Claude Opus 5.5、Claude Sonnet 5.5、Claude Haiku 4.5。','https://platform.claude.com/docs/en/models/overview'],
  ['GPT / OpenAI 模型','语言、推理及多模态能力','官方模型目录区分模型用途、能力与具体版本。','模型名称：GPT-6 Astra、GPT-6.1 Sol、GPT-6 Luna。','https://developers.openai.com/api/docs/models'],
  ['Gemini','Google 多模态模型家族','官方目录列出不同模型的输入、输出与适用能力。','模型名称：Gemini 3.8 Flash、Gemini 3.7 Flash、Gemini 3.5 Flash-Lite、Gemini 3.1 Pro（预览）。','https://ai.google.dev/gemini-api/docs/models'],
  ['Qwen-Image','图像生成与编辑模型','模型面向图像任务，不只是把文字问答换个界面。','做海报配图要看图像能力，不能只看文字模型的表现。','https://qwenlm.github.io/blog/qwen-image/']
];
// 统计窗口：2025-10-07 至 2026-10-06；精选公告，不代表全行业总量。
const AI_LANDSCAPE_EVIDENCE = [
  [
    "2025-10-15",
    "小型模型迭代",
    "Claude Haiku 4.5",
    "Haiku 系列推出 4.5 版本。",
    "日常任务可以比较不同尺寸模型的效果与速度。",
    "https://www.anthropic.com/news/claude-haiku-4-5",
    "model"
  ],
  [
    "2025-10-15",
    "视频创作升级",
    "Veo 3.1 与 Flow 更新",
    "视频模型和 Flow 的编辑、音频能力同步更新。",
    "生成视频之外，还要了解如何修改已有片段。",
    "https://blog.google/innovation-and-ai/products/veo-updates-flow/",
    "tool"
  ],
  [
    "2025-10-29",
    "编程入口变化",
    "Cursor 2.0",
    "推出 Composer、内置浏览器和新的 Agent 界面。",
    "编程工具开始同时提供模型、运行环境和交互入口。",
    "https://forum.cursor.com/t/cursor-2-0-composer-in-app-browser-voice-more/139132",
    "tool"
  ],
  [
    "2025-11-13",
    "通用模型迭代",
    "GPT-5.1 API 发布",
    "开发者获得 GPT-5.1 和新的工具调用能力。",
    "模型版本变化也会影响应用的响应和任务执行。",
    "https://openai.com/index/gpt-5-1-for-developers/",
    "model"
  ],
  [
    "2025-11-18",
    "多模态模型迭代",
    "Gemini 3 发布",
    "Gemini 3 开始进入 Gemini 应用及开发者产品。",
    "同一个应用可以持续更换背后的模型。",
    "https://blog.google/products-and-platforms/products/gemini/gemini-3/",
    "model"
  ],
  [
    "2025-11-19",
    "编程模型迭代",
    "GPT-5.1-Codex-Max",
    "发布面向较长编程任务的 Codex 模型版本。",
    "通用模型之外，编程还有专门的模型分支。",
    "https://openai.com/index/gpt-5-1-codex-max/",
    "model"
  ],
  [
    "2025-11-24",
    "高能力模型迭代",
    "Claude Opus 4.5",
    "Opus 系列升级到 4.5。",
    "熟悉的代码与办公任务值得用新版本重新试一次。",
    "https://www.anthropic.com/news/claude-opus-4-5",
    "model"
  ],
  [
    "2025-12-01",
    "推理与工具使用",
    "DeepSeek V3.2 / Speciale",
    "发布 V3.2 正式版和 V3.2-Speciale。",
    "同一品牌会同时提供不同任务取向的版本。",
    "https://www.deepseek.com/en/news/deepseek-v3-2/",
    "model"
  ],
  [
    "2025-12-11",
    "通用模型迭代",
    "GPT-5.2",
    "GPT 系列继续更新到 5.2。",
    "品牌名称相同，并不意味着一直使用同一模型。",
    "https://openai.com/index/introducing-gpt-5-2/",
    "model"
  ],
  [
    "2025-12-18",
    "编程模型迭代",
    "GPT-5.2-Codex",
    "针对软件工程任务进一步调整 Codex 模型。",
    "通用模型发布后，专用版本还会继续更新。",
    "https://openai.com/index/introducing-gpt-5-2-codex/",
    "model"
  ],
  [
    "2026-01-12",
    "桌面任务入口",
    "Cowork 研究预览",
    "将 Claude 的 Agent 能力带到桌面工作场景。",
    "AI 的入口从对话扩展到处理文件与工作任务。",
    "https://www.anthropic.com/news/introducing-anthropic-labs",
    "tool"
  ],
  [
    "2026-01-27",
    "视觉与 Agent 能力",
    "Kimi K2.5",
    "Kimi 发布 K2.5，扩展 Agent 在办公任务中的应用。",
    "除了问答，还可以比较文档、表格等实际交付物。",
    "https://www.kimi.com/en/help/agent/agent-overview",
    "model"
  ],
  [
    "2026-02-05",
    "长任务与上下文",
    "Claude Opus 4.6",
    "Opus 4.6 更新编程与长任务能力，并提供长上下文测试功能。",
    "能放入更多资料，仍需要核对关键结论。",
    "https://www.anthropic.com/news/claude-opus-4-6",
    "model"
  ],
  [
    "2026-02-05",
    "编程模型迭代",
    "GPT-5.3-Codex",
    "Codex 模型更新到 5.3。",
    "同一月份、甚至同一天，不同团队都可能发布新版本。",
    "https://openai.com/index/introducing-gpt-5-3-codex/",
    "model"
  ],
  [
    "2026-02-15",
    "原生多模态模型",
    "Qwen3.5",
    "发布 Qwen3.5-397B-A17B 和托管版本 Qwen3.5-Plus。",
    "模型名称包含系列、尺寸与托管版本，需要分别辨认。",
    "https://qwen.ai/blog?id=qwen3.5",
    "model"
  ],
  [
    "2026-02-17",
    "通用模型迭代",
    "Claude Sonnet 4.6",
    "Sonnet 系列升级到 4.6。",
    "Opus 与 Sonnet 的更新是不同系列的变化。",
    "https://www.anthropic.com/news/claude-sonnet-4-6",
    "model"
  ],
  [
    "2026-02-19",
    "复杂任务能力",
    "Gemini 3.1 Pro",
    "Gemini 3.1 Pro 以预览形式进入多个产品。",
    "预览版本的功能与稳定性要结合具体入口验证。",
    "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-3-1-pro/",
    "model"
  ],
  [
    "2026-02-27",
    "音乐与图像入口",
    "Gemini 应用 2 月更新",
    "月度公告汇总 Lyria 3 音乐、Nano Banana 2 图像等功能。",
    "一次应用更新也可能同时扩展多种内容形式；这里按一则公告计数。",
    "https://blog.google/innovation-and-ai/products/gemini-app/gemini-drop-february-2026/",
    "tool"
  ],
  [
    "2026-03-04",
    "可用平台扩展",
    "Codex 应用支持 Windows",
    "Codex 桌面应用增加 Windows 支持。",
    "模型之外，能在哪种设备上使用也在变化。",
    "https://openai.com/index/introducing-the-codex-app/",
    "tool"
  ],
  [
    "2026-03-05",
    "通用模型迭代",
    "GPT-5.4",
    "GPT 系列发布 5.4。",
    "旧教程的版本和当前可选模型可能已经不同。",
    "https://openai.com/index/introducing-gpt-5-4/",
    "model"
  ],
  [
    "2026-03-17",
    "轻量模型扩展",
    "GPT-5.4 mini / nano",
    "5.4 系列新增 mini 和 nano。",
    "任务简单时，可以比较更轻量的模型选择。",
    "https://openai.com/index/introducing-gpt-5-4-mini-and-nano/",
    "model"
  ],
  [
    "2026-03-18",
    "模型公开预览",
    "Qwen3.5-Max-Preview",
    "Qwen3.5-Max-Preview 上线 Arena，邀请社区测试。",
    "模型可能先公开预览，再正式发布；两个阶段需要区分。",
    "https://qwen.ai/blog?id=qwen3.5-max-preview",
    "model"
  ],
  [
    "2026-04-16",
    "同系列继续升级",
    "Claude Opus 4.7",
    "Opus 在 4.6 之后继续推出 4.7。",
    "同一家族的迭代间隔可能只有几个月。",
    "https://www.anthropic.com/news/claude-opus-4-7",
    "model"
  ],
  [
    "2026-04-23",
    "任务执行能力",
    "GPT-5.5",
    "发布 GPT-5.5，覆盖代码、资料分析和工具操作等任务。",
    "评价模型时，除了回答还要看能否完成整个任务。",
    "https://openai.com/index/introducing-gpt-5-5/",
    "model"
  ],
  [
    "2026-04-24",
    "上下文与模型升级",
    "DeepSeek V4 Preview",
    "DeepSeek 推出 V4 预览版。",
    "预览版本更新后，资料处理任务需要重新验证。",
    "https://www.deepseek.com/en/news/v4-preview/",
    "model"
  ],
  [
    "2026-05-18",
    "工具自有模型升级",
    "Cursor Composer 2.5",
    "Cursor 发布 Composer 2.5。",
    "工具厂商也会更新自己的模型，产品与模型变化会叠加。",
    "https://prod.cursor.com/changelog/page/6",
    "model"
  ],
  [
    "2026-05-19",
    "实时翻译升级",
    "Qwen3.5-LiveTranslate",
    "更新实时多模态翻译模型。",
    "AI 的变化还包括语音、翻译等专门任务。",
    "https://qwen.ai/blog?id=qwen3.5-livetranslate",
    "model"
  ],
  [
    "2026-05-19",
    "开发工具升级",
    "Google Antigravity 2.0 / AI Studio",
    "I/O 公告介绍新的桌面应用、Managed Agents 与 Android 开发入口。",
    "自然语言制作软件的入口持续增加。",
    "https://blog.google/innovation-and-ai/technology/developers-tools/google-io-2026-developer-highlights/",
    "tool"
  ],
  [
    "2026-05-20",
    "Agent 模型升级",
    "Qwen3.7-Max",
    "Qwen 更新面向编程、办公和长任务的模型。",
    "同一家族从 3.5 到 3.7，任务取向也会调整。",
    "https://qwen.ai/blog?id=qwen3.7",
    "model"
  ],
  [
    "2026-05-20",
    "自动化工作扩展",
    "Cursor Automations 更新",
    "自动化进入 Agents Window，支持多仓库和无仓库任务。",
    "AI 工具的任务范围可以从写代码延伸到日常流程。",
    "https://prod.cursor.com/changelog/page/6",
    "tool"
  ],
  [
    "2026-06-02",
    "编程之外的工作",
    "Codex 工作流与角色扩展",
    "官方介绍面向更多角色与工具工作流的 Codex。",
    "工具名称不变，适用的工作范围可能扩大。",
    "https://openai.com/index/codex-for-every-role-tool-workflow/",
    "tool"
  ],
  [
    "2026-06-05",
    "交互方式变化",
    "Cursor Design Mode 更新",
    "支持多选网页元素和语音描述修改。",
    "描述需求的方式从文字扩展到直接指向页面。",
    "https://cursor.com/changelog/page/4",
    "tool"
  ],
  [
    "2026-06-18",
    "触发与执行扩展",
    "Cursor Automations 再更新",
    "增加 /automate、更多触发方式和计算机操作。",
    "自动化并非设置一次就永远不变，流程需要重新检查。",
    "https://cursor.com/changelog/page/4",
    "tool"
  ],
  [
    "2026-06-30",
    "模型系列升级",
    "Claude Sonnet 5",
    "Sonnet 系列进入第 5 代。",
    "版本跨代后，要重新确认任务表现与使用条件。",
    "https://www.anthropic.com/news/claude-sonnet-5",
    "model"
  ],
  [
    "2026-07-09",
    "多档模型选择",
    "GPT-5.6 系列",
    "发布 Sol、Terra、Luna 等不同取向的模型。",
    "同一系列也需要根据任务选择具体版本。",
    "https://openai.com/index/gpt-5-6/",
    "model"
  ],
  [
    "2026-07-22",
    "模型选择自动化",
    "Cursor Router",
    "Auto 模式改由模型路由器选择适合任务的模型。",
    "有时工具会替你选模型，需要了解选择规则。",
    "https://cursor.com/changelog/page/3",
    "tool"
  ],
  [
    "2026-07-24",
    "高能力模型升级",
    "Claude Opus 5",
    "Opus 系列进入第 5 代。",
    "同一厂商不同系列的更新节奏并不一致。",
    "https://www.anthropic.com/news/claude-opus-5",
    "model"
  ],
  [
    "2026-07-31",
    "跨应用与模型更新",
    "Gemini 应用 7 月更新",
    "月度公告汇总新 Flash 模型、语音和应用连接功能。",
    "熟悉的聊天入口可能新增跨应用工作方式。",
    "https://blog.google/products-and-platforms/products/gemini/gemini-drop-july-2026/",
    "tool"
  ],
  [
    "2026-08-03",
    "办公工具连接",
    "Cursor Google Workspace 插件",
    "新增 Gmail、Drive 和 Calendar 插件。",
    "AI 的工作范围也取决于可以连接哪些工具。",
    "https://prod.cursor.com/changelog/page/2",
    "tool"
  ],
  [
    "2026-08-17",
    "开发平台扩展",
    "Cursor Origin 代码托管",
    "推出代码托管功能的早期测试版。",
    "AI 编程工具逐步覆盖开发过程中的更多环节。",
    "https://prod.cursor.com/changelog/page/2",
    "tool"
  ],
  [
    "2026-08-19",
    "持续任务能力",
    "Cursor Cloud Agents 更新",
    "增加订阅事件、持续目标与长会话改进。",
    "从一次对话走向持续任务，还需要明确触发和完成条件。",
    "https://cursor.com/changelog",
    "tool"
  ],
  [
    "2026-08-27",
    "工具入口变化",
    "Cursor 从空白开始制作",
    "支持不先准备代码仓库就开始构建，并连接发布入口。",
    "制作小工具的准备步骤也在变化。",
    "https://cursor.com/changelog",
    "tool"
  ],
  [
    "2026-09-01",
    "新系列与版本",
    "Claude Fable 5.1 / Mythos 5.1",
    "发布面向代码和知识工作的模型版本。",
    "不仅已有系列在升级，还会出现新的模型名称。",
    "https://www.anthropic.com/claude-fable-and-mythos-5-1",
    "model"
  ],
  [
    "2026-09-10",
    "视觉与接口变化",
    "DeepSeek V4.1-Flash",
    "发布带原生视觉理解的模型，并说明旧模型和 API 调整。",
    "模型替换后，要确认功能与接口兼容性。",
    "https://www.deepseek.com/en/news/deepseek-v4-1-flash/",
    "model"
  ],
  [
    "2026-09-10",
    "项目组织方式",
    "Cursor Projects",
    "Cursor 发布 Projects。",
    "工作入口与组织方式也会随产品更新改变。",
    "https://cursor.com/changelog",
    "tool"
  ],
  [
    "2026-09-22",
    "同系列迭代",
    "Claude Opus 5.5",
    "Opus 系列更新到 5.5。",
    "已经选好的工具，也需要关注背后的模型更换。",
    "https://www.anthropic.com/claude-opus-5-5",
    "model"
  ],
  [
    "2026-09-22",
    "新一代模型扩展",
    "GPT-6 Sol / Luna",
    "GPT-6 家族增加 Sol 和 Luna。",
    "一个新模型家族还会继续增加不同档位。",
    "https://openai.com/index/introducing-gpt-6-sol-and-luna/",
    "model"
  ],
  [
    "2026-09-23",
    "上线与检查工具",
    "Cursor Rollouts / Security Review",
    "推出部署监测和安全检查机器人。",
    "AI 工具覆盖的环节从生成扩展到检查与监测。",
    "https://cursor.com/changelog",
    "tool"
  ],
  [
    "2026-09-28",
    "同系列迭代",
    "Claude Sonnet 5.5",
    "Sonnet 在第 5 代内继续更新。",
    "同一系列的能力和使用成本也会再次调整。",
    "https://www.anthropic.com/claude-sonnet-5-5",
    "model"
  ],
  [
    "2026-09-29",
    "模型再次迭代",
    "GPT-6.1 Sol",
    "GPT 在 6 系列之后推出 6.1 Sol。",
    "发布日期相距很近，也可能是不同的具体模型。",
    "https://openai.com/index/introducing-gpt-6-1-sol/",
    "model"
  ],
  [
    "2026-09-29",
    "新的任务协作入口",
    "OpenAI dots",
    "OpenAI 推出 dots。",
    "模型更新之外，也不断出现新的 AI 产品入口。",
    "https://openai.com/index/introducing-dots/",
    "tool"
  ]
];
function renderAILandscape() {
  return `<section class="ai-landscape" id="ai-course-state" aria-labelledby="ai-state-heading">
    <div class="ai-state-heading"><span>01 / 当前 AI 现状</span><h3 id="ai-state-heading">工具多，模型多，变化快</h3><p>先按任务整理，再认识背后的模型。点击一张卡片，在独立窗口中查看具体例子与官方依据。</p></div>
    <div class="ai-state-cards">${[['tools','工具多','生成内容、执行任务、制作工具，入口各不相同。'],['models','模型多','产品名、模型家族、具体版本，需要分开认识。'],['changes','变化快','能力、入口、成本与版本都在更新，有日期可查。']].map(([id,title,desc],i)=>`<button type="button" data-ai-state="${id}" aria-expanded="false" aria-haspopup="dialog" aria-controls="ai-state-modal"><span>0${i+1}</span><h4>${title}</h4><p>${desc}</p><small>点击查看 ↗</small></button>`).join('')}</div>
    ${renderAIToolModel()}
    <dialog id="ai-state-modal" class="ai-state-modal" aria-labelledby="ai-state-modal-title">
      <div class="ai-state-modal-header"><h3 id="ai-state-modal-title">AI 现状</h3><button type="button" data-close-ai-state aria-label="关闭详情窗口">关闭 ×</button></div>
      <div class="ai-state-modal-content">
    <div class="ai-state-detail" id="ai-state-tools" hidden>
      <h4>先按“你要做什么”分成三个方向</h4><p>AIGC 侧重生成内容，Agent 侧重围绕目标调用工具执行任务，Vibe Coding 侧重用自然语言与 AI 协作制作软件。它们允许交叉：编程 Agent 也能用于 Vibe Coding，固定工作流也不自动等于自主 Agent。</p>
      <div class="ai-state-groups" role="group" aria-label="AI 现状工具方向">${['AIGC','Agent','Vibe Coding'].map((g,i)=>`<button type="button" data-ai-tool-direction="${g}" aria-pressed="${i===0}">${g}</button>`).join('')}</div>
      <div id="ai-state-tool-list">${renderAIStateToolList('AIGC')}</div>
      <p class="ai-state-takeaway">先问：我要得到一份内容、完成一段流程，还是做一个能运行的小工具？再选择入口。</p>
    </div>
    <div class="ai-state-detail" id="ai-state-models" hidden>
      <h4>模型提供能力，工具把能力变成可用的入口</h4><div class="ai-model-relation"><span>厂商 / 团队</span><b>→</b><span>模型家族与版本</span><b>→</b><span>应用 / 工作流 / 编程工具</span></div>
      <p>“模型多”有三层：不同团队训练不同家族；同一家族有不同系列、尺寸与版本；文字、图像、视频等任务也可能采用不同模型。一个工具能接入多个模型，同一个模型也能出现在多个工具中。</p>
      <details class="ai-course-reveal ai-model-benchmarks"><summary>模型评分去哪里看？ · 4 个第三方测评入口</summary><div>
        <p>先按任务选榜单，再查完整模型名与评测日期。以下包含评测平台与研究基准，测法和分数刻度各不相同。</p>
        <div class="ai-model-list">
          <article><span>综合能力 · 速度 · 成本</span><h5>Artificial Analysis</h5><p>比较模型的智能指数、输出速度、延迟与费用，适合同时考虑效果和效率。</p><p class="ai-model-example">查询：在榜单过滤框输入模型名，查看能力分数以及同一行的速度、成本；注意推理档位。</p><a href="https://artificialanalysis.ai/leaderboards/models" target="_blank" rel="noopener noreferrer">打开模型评分榜 ↗</a> · <a href="https://artificialanalysis.ai/evaluations/artificial-analysis-intelligence-index" target="_blank" rel="noopener noreferrer">查看指数说明 ↗</a></article>
          <article><span>用户对比偏好 · 分类榜单</span><h5>Arena（原 LMArena）</h5><p>通过用户对比评价观察模型表现；文字榜提供创意写作、指令遵循、多轮对话等分类。</p><p class="ai-model-example">查询：打开文字榜，选任务分类，查看模型的 Score、Votes 和分数区间。偏好分数不等于事实正确率。</p><a href="https://arena.ai/leaderboard/text" target="_blank" rel="noopener noreferrer">打开文字模型榜 ↗</a> · <a href="https://arena.ai/leaderboard" target="_blank" rel="noopener noreferrer">图像 / 视频等榜单 ↗</a></article>
          <article><span>中文任务 · 分项能力</span><h5>SuperCLUE</h5><p>查看中文综合测评及推理、指令遵循、幻觉控制、任务规划等分项，适合关注中文使用场景。</p><p class="ai-model-example">查询：找到模型完整名称，对照评测日期、总分与任务分项；同时阅读该期报告的范围和排名规则。</p><a href="https://www.superclueai.com/" target="_blank" rel="noopener noreferrer">打开中文测评榜 ↗</a></article>
          <article><span>客观题测试 · 研究基准</span><h5>LiveBench</h5><p>使用有可验证答案的任务进行自动评分，并通过更新题目降低数据污染风险；可查看推理、数学、编程等分项。</p><p class="ai-model-example">查询：打开 Leaderboard，找到模型，比较总体与相关分项；确认榜单版本和任务范围。</p><a href="https://livebench.ai/" target="_blank" rel="noopener noreferrer">打开测试成绩榜 ↗</a> · <a href="https://github.com/LiveBench/LiveBench" target="_blank" rel="noopener noreferrer">查看测试方法 ↗</a></article>
        </div>
        <div class="ai-state-check"><h5>查评分，按这四步走</h5><ol><li>先确定任务：写作、中文资料、编程，还是图像与视频。</li><li>核对完整模型名、版本、推理档位与评测日期，不能只查品牌。</li><li>在同一榜单、同一任务口径下比较；不同榜单的分数不能直接相减。</li><li>用自己的小任务试一次，核对结果与耗时，再决定使用哪个入口。</li></ol><p>榜单评测的是特定条件下的模型或系统，不等于你所在应用的全部使用体验。这里提供实时查询入口，评分以打开榜单时为准。</p></div>
      </div></details>
      <div class="ai-model-list">${AI_LANDSCAPE_MODELS.map(m=>`<article><span>${m[1]}</span><h5>${m[0]}</h5><p>${m[2]}</p><p class="ai-model-example">${m[3]}</p><a href="${m[4]}" target="_blank" rel="noopener noreferrer">官方模型说明 ↗</a></article>`).join('')}</div>
      <div class="ai-state-check"><h5>不必背参数，先看四件事</h5><ul><li>能接收什么：文字、图片、音频，还是文件？</li><li>能输出什么：文字、图像，还是可执行的工具调用？</li><li>能用多少资料：上下文、文件大小和工具限制是什么？</li><li>能否完成我的任务：用同一份小样例，比较结果、耗时与费用。</li></ul></div>
      <p class="ai-state-takeaway">这些是代表性模型家族与历史版本例子，不是“最好模型”排名，也不是最新版清单。</p>
    </div>
    <div class="ai-state-detail" id="ai-state-changes" hidden>
      <h4>把更新放到时间轴上，看见变化的节奏</h4><p>近一年，模型在更新，工具也在更新。按真实日期排列，点击节点或月份，查看具体变化与官方依据。</p>${renderAIChangeChart()}
      <details class="ai-course-reveal"><summary>展开全部节点与官方来源</summary><div class="ai-change-timeline">${AI_LANDSCAPE_EVIDENCE.map(x=>`<article><div><time datetime="${x[0]}">${x[0]}</time><span>${x[1]}</span></div><h5>${x[2]}</h5><p>${x[3]}</p><p class="ai-change-impact"><strong>对使用者的影响：</strong>${x[4]}</p><a href="${x[5]}" target="_blank" rel="noopener noreferrer">查看官方依据 ↗</a></article>`).join('')}</div></details>
      <div class="ai-state-check"><h5>面对变化，保留这四个习惯</h5><ol><li>看日期：区分旧教程、发布公告和当前帮助文档。</li><li>查入口：确认自己的账号能否使用相应功能。</li><li>做小测试：更新后用熟悉的任务重新试一次。</li><li>留标准：用事实准确、满足要求、能够执行来判断结果。</li></ol></div>
      <p class="ai-state-takeaway">方法可以复用，界面与版本需要重新确认。不用追每次更新，先解决你手上的一件事。</p>
    </div>
    </div></dialog>
    <p class="ai-state-source-note">资料核对：2026-10-06 · 每个例子附官方入口或文档，能力与可用性以当前官方说明为准。</p>
  </section>`;
}
function renderAIStateToolList(group,categoryId) {
 const categories=AI_TOOL_CATALOG.filter(c=>c.group===group);
 const category=categories.find(c=>c.id===categoryId)||categories[0];
 const escape=aiCourseEscape;
 return `<p class="ai-state-source-note">按 AI 工具集用途目录整理；以下是目录入口，不是排名。产品可以跨类，办公与开发平台不必然属于自主 Agent。</p>
 <a class="ai-catalog-source" href="https://ai-bot.cn/#term-97" target="_blank" rel="noopener noreferrer">打开 AI 工具集 · AI 智能体分类 ↗</a>
 <div class="ai-catalog-tabs" role="group" aria-label="选择工具用途">${categories.map(c=>`<button type="button" data-ai-catalog-category="${c.id}" data-ai-catalog-group="${group}" aria-pressed="${c===category}">${c.title}</button>`).join('')}</div>
 <div class="ai-catalog-explain"><h5>${category.title}</h5><p>${category.explain}</p><p><strong>入门尝试：</strong>${category.task}</p><p><strong>如何检查：</strong>${category.check}</p><a href="https://ai-bot.cn/#${category.id}" target="_blank" rel="noopener noreferrer">查看这一类的完整目录 ↗</a></div>
 <p class="ai-state-source-note">${category.tools.length} 个工具入口 · 点击名称打开 AI 工具集介绍页，再从介绍页进入产品。功能与可用性以产品当前说明为准。</p>
 <div class="ai-catalog-grid">${category.tools.map(t=>`<a href="${escape(t.url)}" target="_blank" rel="noopener noreferrer"><span aria-hidden="true">${escape(t.name.slice(0,1))}</span><div><strong>${escape(t.name)}</strong><small>查看工具介绍 ↗</small></div></a>`).join('')}</div>`;
}

document.addEventListener('click',event=>{
  const card=event.target.closest('[data-ai-state]');
  if(card){
    const modal=document.getElementById('ai-state-modal');
    document.querySelectorAll('.ai-state-detail').forEach(p=>p.hidden=true);
    document.getElementById('ai-state-'+card.dataset.aiState).hidden=false;
    modal.querySelector('h3').textContent=card.querySelector('h4').textContent;
    card.setAttribute('aria-expanded','true');
    modal.showModal();
    modal.scrollTop=0;
    modal.dataset.previousOverflow=document.body.style.overflow;
    document.body.style.overflow='hidden';
  }
  if(event.target.closest('[data-close-ai-state]'))document.getElementById('ai-state-modal').close();
  const backdrop=document.getElementById('ai-state-modal');
  if(event.target===backdrop){const box=backdrop.getBoundingClientRect();if(event.clientX<box.left||event.clientX>box.right||event.clientY<box.top||event.clientY>box.bottom)backdrop.close();}
  const category=event.target.closest('[data-ai-catalog-category]');
  if(category)document.getElementById('ai-state-tool-list').innerHTML=renderAIStateToolList(category.dataset.aiCatalogGroup,category.dataset.aiCatalogCategory);
  const direction=event.target.closest('[data-ai-tool-direction]');
  if(direction){document.querySelectorAll('[data-ai-tool-direction]').forEach(b=>b.setAttribute('aria-pressed',String(b===direction)));document.getElementById('ai-state-tool-list').innerHTML=renderAIStateToolList(direction.dataset.aiToolDirection);}
});

// Native dialog handles Escape and returns keyboard focus to the opening card.
document.addEventListener('close',event=>{
  if(event.target.id!=='ai-state-modal')return;
  document.body.style.overflow=event.target.dataset.previousOverflow||'';
  document.querySelectorAll('[data-ai-state]').forEach(b=>b.setAttribute('aria-expanded','false'));
  document.querySelectorAll('.ai-state-detail').forEach(p=>p.hidden=true);
},true);
