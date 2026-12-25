function renderAIMainstreamTools(data){
 const families=[
 {name:'腾讯体系',focus:'工作台 · 知识库 · 会议',tools:[
 ['WorkBuddy','交办办公任务，处理文件并生成文档、表格或 PPT。','https://cloud.tencent.com/product/workbuddy'],
 ['ima','整理知识资料，基于知识库提问与写作。','https://ima.qq.com/'],
 ['腾讯文档','多人协作文档与表格，结合 AI 功能整理内容。','https://docs.qq.com/'],
 ['腾讯会议','转写会议、提炼纪要，整理会后事项。','https://meeting.tencent.com/']
 ],task:'把会议资料整理为摘要和待办，再交给团队协作。',start:'资料先整理进 ima；需要交付文件时了解 WorkBuddy；开会时查看腾讯会议。'},
 {name:'字节体系',focus:'飞书协作 · 豆包工作 · 表格',tools:[
 ['豆包工作','围绕办公资料处理任务，生成成果并带入飞书协作。','https://www.feishu.cn/content/article/7680041109057178898'],
 ['飞书文档 / 多维表格 AI','整理文字、处理表格字段，把资料变成可协作的内容。','https://www.feishu.cn/hc/zh-CN/articles/257240089464-快速了解飞书-ai'],
 ['飞书智能纪要','将会议内容整理为记录和摘要。','https://www.feishu.cn/hc/zh-CN/articles/257240089464-快速了解飞书-ai'],
 ['飞书 aily / 妙搭','围绕业务搭建智能体、工作流或应用。','https://www.feishu.cn/hc/zh-CN/articles/257240089464-快速了解飞书-ai']
 ],task:'从一份活动资料出发，做方案草稿，再用多维表格管理分工。',start:'已有飞书资料，从文档或多维表格 AI 开始；多步骤任务再了解豆包工作。'},
 {name:'阿里巴巴体系',focus:'钉钉办公 · AI 表格 · AI 采购',tools:[
 ['钉钉千问办公','从钉钉中的 AI 办公入口开始处理工作任务。','https://m.dingtalk.com/'],
 ['钉钉 AI 听记 / AI 会议','记录会议与交流内容，辅助会后整理。','https://m.dingtalk.com/'],
 ['钉钉 AI 表格','组织数据、管理事项，搭建自动化业务流程。','https://table.dingtalk.io/'],
 ['Accio','用 AI 查找产品与供应商，辅助选品、采购需求整理与方案比较。','https://www.accio.com/']
 ],task:'把一次会议整理成纪要，将待办放入 AI 表格持续跟进。',start:'团队已用钉钉，优先查看其 AI 办公入口；采购选品或供应商调研可了解 Accio。'}
 ];
 const chats=[
 ['豆包','字节跳动','日常问答、起草与改写','把一个想法说清楚，先得到可修改的文字草稿。','把下面的活动说明改成 150 字口播稿，面向第一次参加的人；不添加原文没有的事实。','https://www.doubao.com/chat/'],
 ['DeepSeek','深度求索','讨论问题、拆解思路与推理','把一个问题拆成步骤，比较方案并找出缺少的条件。','我准备组织一次读书会，请列出需要确认的条件、两种组织方案和各自的适用情况。','https://chat.deepseek.com/'],
 ['Kimi','月之暗面','阅读资料、搜索与知识工作','带着资料提问，整理摘要、出处与待确认内容。','阅读我提供的资料，列出 5 个要点，并标注对应出处；找不到依据的地方请写待确认。','https://www.kimi.com/']
 ];
 return `<section class="ai-course-section" id="ai-course-tools"><div class="ai-course-section-heading"><span>02 / 当前常用主流 AI 工具</span><h3>办公看体系，对话选入口</h3><p>国内工具为主：办公认识腾讯、字节、阿里巴巴三大体系；对话先认识豆包、DeepSeek、Kimi。</p></div>
 <button type="button" class="ai-course-btn" data-open-course-tools aria-haspopup="dialog" aria-controls="ai-course-tools-modal" aria-expanded="false">查看常用 AI 工具 ↗</button>
 <dialog id="ai-course-tools-modal" class="ai-state-modal" aria-labelledby="ai-course-tools-modal-title"><div class="ai-state-modal-header"><h3 id="ai-course-tools-modal-title">当前常用主流 AI 工具</h3><button type="button" data-close-course-tools aria-label="关闭常用 AI 工具窗口">关闭 ×</button></div><div class="ai-state-modal-content ai-mainstream-content">
 <p class="ai-mainstream-intro">先从熟悉的工作平台入手。只想问问题、写草稿，先选对话工具；需要结合团队资料、会议和表格协作，再看办公体系。</p>
 <div class="ai-mainstream-tabs" role="group" aria-label="选择常用工具类别"><button type="button" data-mainstream-tab="office" aria-pressed="true" aria-controls="ai-mainstream-office">办公三大家族</button><button type="button" data-mainstream-tab="chat" aria-pressed="false" aria-controls="ai-mainstream-chat">主流对话工具</button></div>
 <section id="ai-mainstream-office" aria-labelledby="ai-mainstream-office-title"><h4 id="ai-mainstream-office-title">办公三大家族：从资料到协作</h4><p class="ai-mainstream-intro">这里按产品体系整理。先看你的资料在哪里、要交付什么，再选择相应功能。</p><div class="ai-mainstream-grid">${families.map((x,i)=>`<article><span class="ai-mainstream-number">0${i+1} · 办公体系</span><h4>${x.name}</h4><p class="ai-mainstream-focus">${x.focus}</p><div class="ai-mainstream-products">${x.tools.map(([name,desc,url])=>`<div><a href="${aiCourseEscape(url)}" target="_blank" rel="noopener noreferrer">${name} ↗</a><p>${desc}</p></div>`).join('')}</div><details><summary>从哪里开始？</summary><p>${x.start}</p></details><p class="ai-mainstream-task"><strong>试一个任务</strong>${x.task}</p></article>`).join('')}</div></section>
 <section id="ai-mainstream-chat" aria-labelledby="ai-mainstream-chat-title" hidden><h4 id="ai-mainstream-chat-title">三个主流对话入口：先用起来</h4><p class="ai-mainstream-intro">下面是课堂的试用侧重点。三个工具的能力有交叉，可以用同一份资料、同一个要求比较结果。</p><div class="ai-mainstream-grid">${chats.map(x=>`<article><span class="ai-mainstream-number">${x[1]}</span><h4>${x[0]}</h4><p class="ai-mainstream-focus">${x[2]}</p><p>${x[3]}</p><div class="ai-mainstream-chat-prompt"><strong>课堂试一句</strong><p>${x[4]}</p></div><a class="ai-course-btn" href="${x[5]}" target="_blank" rel="noopener noreferrer">打开 ${x[0]} ↗</a></article>`).join('')}</div><div class="ai-mainstream-compare"><strong>比较三件事：</strong>内容有依据吗？格式符合要求吗？追问后能调整吗？</div></section>
 <p class="ai-course-muted">资料核对：2026-10-06。点击产品名称查看官方入口或说明；具体功能以你的账号与当前版本为准。</p>
 <details class="ai-course-reveal"><summary>需要时再看：选工具的三个问题</summary><div><ol><li>资料在哪里：个人文件、知识库，还是团队文档？</li><li>要交付什么：回答、文档、表格，还是持续办理的流程？</li><li>怎样验收：核对事实、计算、格式和分工是否符合要求。</li></ol><p>模型家族与更新记录，可点击前一节的“模型多”和“变化快”查看。</p></div></details>
 </div></dialog></section>`;
}
function aiCourseEscape(value){return String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function aiCourseLecture(pages){return `<details class="ai-course-reveal ai-course-lecture"><summary>补充讲义 · PPT 第 ${pages.join('、')} 页</summary><div>${pages.map(n=>`<article><strong>第 ${n} 页</strong>${AI_COURSE_SLIDES[n-1].lines.map(x=>`<p>${aiCourseEscape(x)}</p>`).join('')}</article>`).join('')}</div></details>`;}
function aiCoursePrompt(text){return `<details class="ai-course-reveal"><summary>尝试之后，再看参考提示词</summary><div><p class="ai-course-prompt">${aiCourseEscape(text)}</p><button type="button" class="ai-course-btn" data-course-copy>复制提示词</button><span role="status" class="ai-course-copy-status"></span></div></details>`;}
function aiCourseTimer(id,seconds){return `<div class="ai-course-timer" data-course-timer="${id}" data-seconds="${seconds}"><div><span>动手时间</span><output aria-label="剩余时间">${String(seconds/60).padStart(2,'0')}:00</output></div><button type="button" data-course-clock="start">开始计时</button><button type="button" class="ai-course-btn" data-course-clock="reset">重置</button><span class="ai-course-clock-status" role="status">准备好后开始</span></div>`;}
function aiCourseToolDirectory(data){return `<details class="ai-course-reveal"><summary>完整对话工具目录 · ${data.tools.length} 个入口</summary><div class="ai-course-directory">${data.tools.map(t=>`<details><summary>${aiCourseEscape(t.name)} <small>${aiCourseEscape(t.tagline)}</small></summary><div><p>${aiCourseEscape(t.capability)}</p><p><strong>初次尝试：</strong>${aiCourseEscape(t.firstTry.replaceAll('招商','活动').replaceAll('园区','团队').replaceAll('推介','介绍'))}</p><p><strong>核对：</strong>${aiCourseEscape(t.check)}</p><a target="_blank" rel="noopener noreferrer" href="${aiCourseEscape(t.url)}">官方入口 ↗</a></div></details>`).join('')}<p class="ai-course-muted">保留原有工具入口。具体版本、账号功能和费用以当前官方说明为准。</p></div></details>`;}
function renderFullAICourse(data){
 const opening=renderAIOpening();
 return `<div class="view-header"><div class="breadcrumb"><a data-goto="overview">总览</a> / AI 通识</div><h2>AI通识：成为语言的魔法师</h2><p class="desc">先提问、再体验，学会选工具、交代任务和核对结果。</p></div>${opening}
 ${renderAIMainstreamTools(data)}
 ${renderAIPractice()}
 ${renderAIPrinciples(data)}
 <section class="ai-course-section" id="ai-course-summary"><div class="ai-course-section-heading"><span>05 / 总结与答疑 · 建议 8 分钟</span><h3>把方法用在一件真实的小事上</h3></div><div class="ai-course-takeaways">${['先按任务选工具，不追每个新名字。','按当前缺口，切换老师、助理、伙伴、娃。','懂一点原理，记住类比的边界。','AI 出草稿，你核对、决定并负责使用。'].map((x,i)=>`<p><b>${i+1}</b>${x}</p>`).join('')}</div>
 <details class="ai-course-reveal"><summary>课后练习：做一件小事，留下自己的方法</summary><div><ol><li>选一个真实任务：邮件、读书会方案、资料摘要或配图。</li><li>整理允许使用的背景资料，明确交付形式。</li><li>记录一次有效追问和一次修改。</li><li>用原文、实际试用或独立来源检查重要结果。</li></ol><p>团队可以共享好用提示词，并约定哪些内容能交给 AI、哪些必须人工核对。</p></div></details>
 <details class="ai-course-reveal"><summary>下一次：从“会用”到“做出作品”</summary><div><p>继续练习完整方案、海报或短视频：准备素材 → 写初稿与分镜 → 生成与修改 → 导出 → 核对。</p><p>完成后，到“场景实操”核对作品。</p><button class="ai-course-btn" data-goto="aigc">查看 AIGC 内容创作 →</button></div></details>
 <div class="ai-course-qa"><div><h4>还有哪个问题，你想继续问？</h4><p>回看开场：你现在能问出什么新的问题？写下你的问题。</p></div></div>
 ${aiCourseLecture([27,28,29,30])}</section>`;
}
function renderAICostarSharing(){
 const elements=[
 ['C','Context · 背景','AI 需要知道哪些事实？','发布会 5 天后举行；预算与场地未确认；团队没有经验；明早要交框架。','缺少背景，容易给出不符合现有资源的通用方案。'],
 ['O','Objective · 目标','这一次要完成什么？','只做框架：主要板块、所需资源与岗位、三个优先追问的问题。','目标不清，容易写成完整策划案，反而淹没当前要做的事。'],
 ['S','Style · 风格','内容按什么表达方式组织？','采用工作简报风格：分点说明，围绕筹备事项组织，少用宣传口号。','风格决定表达方式，让框架更容易用于工作讨论。'],
 ['T','Tone · 语气','说话采用什么态度？','专业、直接、审慎；未确认的条件明确标注，不作肯定承诺。','语气决定措辞态度；审慎措辞仍需要配合事实核对。'],
 ['A','Audience · 受众','这份结果给谁看？','给发布会负责人看，帮助其确认目标、资源与待决策事项。','同一份内容，负责人关注决策，执行同事关注具体行动。'],
 ['R','Response · 输出形式','最后要交付什么样的结果？','一张框架表，加三个按优先级排列的追问；事实、建议与待确认项分开。','输出形式明确，结果才便于比较、修改和继续分工。']
 ];
 const prompt='【背景 Context】我们要筹备5天后的产品发布会，预算未批、场地未定，团队没有经验。负责人要求明早先交框架。人数、产品信息和活动目标尚未提供。\n【目标 Objective】请给出发布会主要板块、每个板块需要的资源与岗位，以及最需要向负责人确认的三个问题。只做框架，不展开完整策划案。\n【风格 Style】采用工作简报风格，分点组织、简洁具体，避免宣传口号。\n【语气 Tone】专业、直接、审慎；不对未确认条件作肯定承诺。\n【受众 Audience】供发布会负责人阅读，用于确认目标、资源与待决策事项。\n【输出 Response】先用表格列出“板块、要完成的事、所需资源与岗位、待确认项”，再列三个按优先级排列的追问。已知事实、建议和待确认内容分开；不要编造预算金额、人数、场地或已落实的人员。';
 return `<dialog id="ai-costar-modal" class="ai-state-modal" aria-labelledby="ai-costar-title"><div class="ai-state-modal-header"><h3 id="ai-costar-title">第一幕分享 · CO-STAR</h3><button type="button" data-close-costar aria-label="关闭第一幕分享">关闭 ×</button></div><div class="ai-state-modal-content"><p class="ai-costar-intro">从“能问一句”到“交代清楚”：先观察自己的初稿，再补充要求，用结果验证修改是否有效。</p>
 <div class="ai-costar-tabs" role="group" aria-label="第一幕分享步骤">${['看初稿，找缺口','补全 CO-STAR','修改后再试','对照结果，分享'].map((name,i)=>`<button type="button" data-costar-step="${i+1}" aria-pressed="${i===0}" aria-controls="ai-costar-step-${i+1}">${i+1} · ${name}</button>`).join('')}</div>
 <section id="ai-costar-step-1" class="ai-costar-step"><h4>让助手帮你找缺口</h4><p>不用先判断哪里不好。输入你的提问，看看哪些条件值得补充，再进入六要素修改。</p>${renderAIPromptCoach()}<button class="ai-course-btn" data-costar-step="2">带着疑问，补全六要素 →</button></section>
 <section id="ai-costar-step-2" class="ai-costar-step" hidden><h4>CO-STAR：六个要素，六个具体问题</h4><p>先围绕同一个发布会补齐要求。六要素是一份检查清单，可以用自然语言表达，不必每次机械套用六个标题。</p><div class="ai-costar-grid">${elements.map(x=>`<article><span>${x[0]}</span><h5>${x[1]}</h5><strong>${x[2]}</strong><p>${x[3]}</p><p class="ai-costar-reason">${x[4]}</p></article>`).join('')}</div><p class="ai-course-callout"><strong>风格与语气怎么区分？</strong>风格是写法，如工作简报、故事、新闻稿；语气是态度，如正式、亲切、审慎。CO-STAR 的 R 是输出形式，不是角色。</p><details class="ai-course-reveal"><summary>需要时再看：老师、助理、伙伴、娃如何配合？</summary><div><p>四种模式帮助判断需要 AI 怎样协作。本幕可让 AI 当“助理”整理框架、当“伙伴”一起找缺口；它们不替代 CO-STAR 的六个要素。</p>${renderQuadrant()}<p class="ai-course-muted">“娃”指提供本次任务所需的背景，不等于训练模型或保证永久记忆。</p>${renderTrainingQuiz('modes')}</div></details><button class="ai-course-btn" data-costar-step="3">用六要素修改自己的提问 →</button></section>
 <section id="ai-costar-step-3" class="ai-costar-step" hidden><h4>保留任务，只修改交代方式</h4><p>沿用你刚才的工具与场景，把缺少的要求补上，再生成第二版。记录换了哪些要求，方便解释结果差异。</p><div class="ai-course-compare"><p><strong>要求较少的提问示例</strong>帮我写一个 5 天后的产品发布会方案。</p><p><strong>修改的方向</strong>交代预算与场地未知 → 限定只做框架 → 明确负责人阅读 → 指定表格与追问。</p></div><details class="ai-course-reveal"><summary>展开 CO-STAR 参考提示词 · 可复制</summary><div><p class="ai-course-prompt">${aiCourseEscape(prompt)}</p><button type="button" class="ai-course-btn" data-course-copy>复制提示词</button><span role="status" class="ai-course-copy-status"></span></div></details><p><strong>结果还不满意？</strong>针对一个缺口追问：“保留已有框架，将无依据的条件改为待确认；三个追问按对后续安排的影响排序，并说明原因。”</p><p class="ai-course-muted">六要素控制表达与范围；“不编造”和事实核对是额外的质量要求。示例供修改，不代表 AI 的实际生成结果。</p><button class="ai-course-btn" data-costar-step="4">带着两版结果来分享 →</button></section>
 <section id="ai-costar-step-4" class="ai-costar-step" hidden><h4>分享一处修改，说明一条因果关系</h4><div class="ai-costar-share"><strong>我的初稿出现了 ______。</strong><p>我在 CO-STAR 的 ______ 要素补充了 ______。</p><p>第二版在 ______ 处发生了变化；对应内容是 ______。</p><p>还有 ______ 未解决，需要向负责人确认或继续核对。</p></div><p>请 1—2 组展示两版结果。其他同学检查：变化是否对应补充的要求，还是仅仅换了措辞？</p><div class="ai-costar-checks"><strong>第一幕交付检查</strong><ul><li>主要板块清楚，资源与岗位可继续讨论。</li><li>三个追问有优先级，能帮助负责人补齐关键条件。</li><li>没有把未批预算、未定场地或未知人数写成事实。</li><li>结果便于负责人阅读，并能进入下一幕的岗位安排。</li></ul></div><label class="ai-course-draft">留下你的修改记录<textarea placeholder="初稿问题：
补充的 CO-STAR 要素与要求：
第二版的具体变化：
仍需确认："></textarea></label><details class="ai-course-reveal"><summary>延伸理解：补充背景，为什么可能改变回答？</summary><div><p>同一个发布会任务，补充背景、目标、读者与输出要求，会改变模型接收到的上下文，从而影响生成内容。Transformer 的注意力机制计算信息之间的关联，可以帮助理解模型怎样利用上下文。</p><p>但这不代表模型能自动验证预算、场地等事实，也不保证它遵守所有要求。重要条件仍须回查资料、向负责人确认。</p></div></details><p class="ai-course-callout">第一幕解决“把任务说清楚”；第二幕承接整体框架，用 ROSES 把一个岗位的任务推进到动作、节点、交接与验收。</p></section>
 </div></dialog>`;
}
function renderAIPractice(){return `<section class="ai-course-section" id="ai-course-practice"><div class="ai-course-section-heading"><span>03 / 三幕实操</span><h3>5 天后的发布会，你是筹备组的一员</h3><p>这是虚构课堂任务。预算没批、场地没定、团队没有经验。三幕共用同一场景：先动手，再交流，最后展开分享。</p></div>
 <div class="ai-act-nav" role="group" aria-label="选择实操幕次">${['接令组队','个人岗位','团队整合'].map((x,i)=>`<button type="button" data-ai-act="${i+1}" aria-pressed="${i===0}" aria-controls="ai-act-${i+1}">第${['一','二','三'][i]}幕 · ${x}</button>`).join('')}</div>
 <section class="ai-act" id="ai-act-1"><span class="ai-course-label">第一幕 · CO-STAR：把任务说清楚</span><h4>“明早先给我一个框架。”</h4><p>晚上九点，你刚被拉进筹备群。发布会 5 天后举行，预算没批、场地没定，团队没有经验。负责人明早要看框架，其他条件还不明确。</p><div class="ai-course-task"><strong>先用自己的话提问，得到第一版框架</strong><ol><li>发布会分哪几大板块？</li><li>需要哪些资源和人？</li><li>最需要向负责人追问哪三件事？</li></ol><p>先保存你的提问和 AI 的初稿，暂时不用参考模板。预算、人数、场地没有确认，不能当成已知条件。</p></div>${aiCourseTimer('one',600)}<label class="ai-course-draft">记录第一版提问与一个不满意的地方<textarea placeholder="我的提问：
初稿最不满意的地方：
最需要追问负责人的三件事："></textarea></label>
 <div class="ai-costar-entry"><div><strong>动手之后：用 CO-STAR 改一版</strong><p>看初稿 → 找缺口 → 补六要素 → 重试 → 分享变化</p></div><button type="button" class="ai-course-btn" data-open-costar aria-haspopup="dialog" aria-controls="ai-costar-modal" aria-expanded="false">打开第一幕分享 ↗</button></div>
 ${renderAICostarSharing()}<p class="ai-course-muted">第一幕先练“交代清楚任务”。第二幕再用 ROSES 组织岗位方案与步骤。</p><button class="ai-course-btn" data-ai-act="2">进入第二幕 →</button></section>
 ${renderAIRoses()}
 ${renderAIClever()}
 <p class="ai-course-muted">切换幕次自动暂停计时，填写内容在本页切换时保留；刷新或关闭网页前请保存草稿。</p></section>`;}
function renderAIPrinciples(data){return `<section class="ai-course-section" id="ai-course-principles"><div class="ai-course-section-heading"><span>04 / 原理与判断 · 建议 12 分钟</span><h3>说得像，不等于说得对</h3><p>先观察、先判断，再看解释。动手认识 Transformer 怎样结合上下文，再观察图像生成示意，练习核对结果。</p></div>
 ${renderAITransformer()}
 <details class="ai-course-reveal"><summary>另一个机制：GAN 对抗训练</summary><div><p>GAN 的生成器尝试生成逼真的样本，判别器学习区分真实样本与生成样本，两者在训练中相互促进。这与注意力机制不同。</p><a target="_blank" rel="noopener noreferrer" href="https://arxiv.org/abs/1406.2661">GAN 原始论文 ↗</a></div></details>
 <h4>图像生成：观察渐进变化</h4>
 <div class="ai-diffusion-demo"><div class="ai-diffusion-picture" data-stage="0" role="img" aria-label="从噪声到图像的课堂示意"><span>AI 第一课</span><i></i></div><p id="ai-diffusion-stage">1 / 4 · 一团噪点</p><button class="ai-course-btn" data-course-diffusion>观察下一步 →</button><p class="ai-course-muted">渐进显示的教学示意，不是实时模型生成。</p></div>
 <div class="ai-course-task"><h4>先判断：一份漂亮方案，哪里值得怀疑？</h4><p>AI 写出“免费停车、场地可容纳500人”，资料中却没有这些条件。你会先检查什么？</p></div>
 <details class="ai-course-reveal"><summary>讨论之后：用三个问题检查结果</summary><div><div class="ai-fact-grid"><p><strong>真实性</strong>能找到对应原文吗？</p><p><strong>适用性</strong>符合当前条件吗？</p><p><strong>可执行性</strong>人、时间与资源够吗？</p></div><p>AI 可能编造资料、数据和链接，也可能因为不了解你的背景，给出通用但无法执行的方案。用原始资料和实际试用检查，而不是请它保证没有错误。</p>${aiCourseLecture([26])}</div></details>
 <details class="ai-course-reveal"><summary>基础概念图 · 需要时再回看</summary><div class="concept-cards">${data.concepts.map((c,i)=>`<div class="concept-card clickable" data-image="assets/${['ai-concept-map','ai-how-generate','ai-how-to-ask','ai-output-check'][i]}.png"><h4>${c.title}</h4><p>${c.text}</p><div class="click-hint"></div></div>`).join('')}</div></details>
 ${renderTrainingQuiz('pitfalls')}</section>`;}

const aiCourseClocks=new Map();
function initAICourse(){document.querySelectorAll('[data-course-timer]').forEach(el=>aiCourseClocks.set(el.dataset.courseTimer,{el,total:Number(el.dataset.seconds)*1000,left:Number(el.dataset.seconds)*1000,running:false,end:0}));initAIRoses();initAIClever();}
function paintAICourseClock(c){const sec=Math.ceil(c.left/1000);c.el.querySelector('output').textContent=String(Math.floor(sec/60)).padStart(2,'0')+':'+String(sec%60).padStart(2,'0');c.el.querySelector('[data-course-clock="start"]').textContent=c.running?'暂停':c.left===0?'重新开始':c.left<c.total?'继续计时':'开始计时';}
function pauseAICourseClocks(){aiCourseClocks.forEach(c=>{if(c.running){c.left=Math.max(0,c.end-Date.now());c.running=false;c.el.querySelector('.ai-course-clock-status').textContent='已暂停';paintAICourseClock(c);}});}
setInterval(()=>aiCourseClocks.forEach(c=>{if(c.running){c.left=Math.max(0,c.end-Date.now());if(!c.left){c.running=false;c.el.querySelector('.ai-course-clock-status').textContent='时间到，请交流你的结果。';}paintAICourseClock(c);}}),250);
document.addEventListener('visibilitychange',()=>{if(document.hidden)pauseAICourseClocks();});
document.addEventListener('click',async event=>{
 const costarDialog=document.getElementById('ai-costar-modal');
 const costarTrigger=event.target.closest('[data-open-costar]');
 if(costarTrigger&&costarDialog){pauseAICourseClocks();costarDialog.dataset.previousOverflow=document.body.style.overflow;costarTrigger.setAttribute('aria-expanded','true');costarDialog.showModal();costarDialog.scrollTop=0;document.body.style.overflow='hidden';}
 if(event.target.closest('[data-close-costar]')&&costarDialog)costarDialog.close();
 if(event.target===costarDialog&&costarDialog){const box=costarDialog.getBoundingClientRect();if(event.clientX<box.left||event.clientX>box.right||event.clientY<box.top||event.clientY>box.bottom)costarDialog.close();}
 const costarStep=event.target.closest('[data-costar-step]');
 if(costarStep&&costarDialog){const chosen=costarStep.dataset.costarStep;costarDialog.querySelectorAll('.ai-costar-step').forEach(p=>p.hidden=p.id!=='ai-costar-step-'+chosen);costarDialog.querySelectorAll('.ai-costar-tabs button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.costarStep===chosen)));costarDialog.scrollTop=0;}
 const mainstream=event.target.closest('[data-mainstream-tab]');
 if(mainstream){const selected=mainstream.dataset.mainstreamTab;document.querySelectorAll('[data-mainstream-tab]').forEach(b=>b.setAttribute('aria-pressed',String(b===mainstream)));['office','chat'].forEach(id=>document.getElementById('ai-mainstream-'+id).hidden=id!==selected);}
 const toolsDialog=document.getElementById('ai-course-tools-modal');
 const toolsTrigger=event.target.closest('[data-open-course-tools]');
 if(toolsTrigger&&toolsDialog){toolsDialog.dataset.previousOverflow=document.body.style.overflow;toolsTrigger.setAttribute('aria-expanded','true');toolsDialog.showModal();toolsDialog.scrollTop=0;document.body.style.overflow='hidden';}
 if(event.target.closest('[data-close-course-tools]')&&toolsDialog)toolsDialog.close();
 if(event.target===toolsDialog&&toolsDialog){const box=toolsDialog.getBoundingClientRect();if(event.clientX<box.left||event.clientX>box.right||event.clientY<box.top||event.clientY>box.bottom)toolsDialog.close();}
 if(event.target.closest('.tab,[data-goto],[data-course-jump]'))pauseAICourseClocks();
 const act=event.target.closest('[data-ai-act]');if(act){pauseAICourseClocks();document.querySelectorAll('.ai-act').forEach(p=>p.hidden=p.id!=='ai-act-'+act.dataset.aiAct);document.querySelectorAll('.ai-act-nav button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.aiAct===act.dataset.aiAct)));document.querySelector('.ai-act-nav').scrollIntoView({block:'start',behavior:'instant'});}
 const job=event.target.closest('[data-ai-job]');if(job){document.querySelectorAll('[data-ai-job]').forEach(b=>b.setAttribute('aria-pressed',String(b===job)));document.getElementById('ai-job-detail').innerHTML=job.dataset.aiJob==='admin'?'<strong>场地与物料任务</strong><p>列需求、对接问题、物料清单与替代安排。人数、容量和到货时间不确定的地方单独标记。</p>':'<strong>预算与宣传任务</strong><p>列预算结构、宣传排期、出样计划与备用安排。金额与确认时间分开标记，不把假设当成批准结果。</p>';}
 const clock=event.target.closest('[data-course-clock]');if(clock){const c=aiCourseClocks.get(clock.closest('[data-course-timer]').dataset.courseTimer);if(clock.dataset.courseClock==='reset'){c.running=false;c.left=c.total;c.el.querySelector('.ai-course-clock-status').textContent='已重置';}else if(c.running){c.left=Math.max(0,c.end-Date.now());c.running=false;c.el.querySelector('.ai-course-clock-status').textContent='已暂停';}else{pauseAICourseClocks();if(!c.left)c.left=c.total;c.running=true;c.end=Date.now()+c.left;c.el.querySelector('.ai-course-clock-status').textContent='计时中 · 切换幕次会暂停';}paintAICourseClock(c);}
 const copy=event.target.closest('[data-course-copy]');if(copy){const text=copy.parentElement.querySelector('.ai-course-prompt').textContent;const field=document.createElement('textarea');field.value=text;field.setAttribute('readonly','');field.style.cssText='position:fixed;left:0;top:0;opacity:0;pointer-events:none';copy.parentElement.append(field);field.select();let copied=false;try{copied=document.execCommand('copy');}catch(_){}field.remove();copy.focus({preventScroll:true});if(copied){copy.nextElementSibling.textContent=' 已复制';}else{copy.nextElementSibling.textContent=' 正在复制…';let timeout;try{await Promise.race([navigator.clipboard.writeText(text),new Promise((_,reject)=>{timeout=setTimeout(()=>reject(new Error('Clipboard timeout')),1500);})]);copy.nextElementSibling.textContent=' 已复制';}catch(_){copy.nextElementSibling.textContent=' 请选中上方文字手动复制';}finally{clearTimeout(timeout);}}}
 if(event.target.closest('[data-course-export]')){const draft=document.getElementById('ai-team-draft').value;const status=document.querySelector('.ai-export-status');if(!draft.trim()){status.textContent=' 请先填写团队草稿。';return;}const url=URL.createObjectURL(new Blob(['团队筹备草稿（虚构课堂练习）\n\n'+draft],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='团队筹备草稿.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);status.textContent=' 已导出';}
 if(event.target.closest('[data-course-diffusion]')){const art=document.querySelector('.ai-diffusion-picture');const stage=(Number(art.dataset.stage)+1)%4;art.dataset.stage=stage;document.getElementById('ai-diffusion-stage').textContent=(stage+1)+' / 4 · '+['一团噪点','隐约轮廓','细节浮现','清晰成图'][stage];event.target.closest('[data-course-diffusion]').textContent=stage===3?'重新观察 ↻':'观察下一步 →';}
});
document.addEventListener('close',event=>{if(event.target.id!=='ai-costar-modal')return;document.body.style.overflow=event.target.dataset.previousOverflow||'';const trigger=document.querySelector('[data-open-costar]');trigger?.setAttribute('aria-expanded','false');trigger?.focus({preventScroll:true});},true);
let aiCourseScrollScheduled=false;
 document.addEventListener('close',event=>{if(event.target.id!=='ai-course-tools-modal')return;document.body.style.overflow=event.target.dataset.previousOverflow||'';const trigger=document.querySelector('[data-open-course-tools]');trigger?.setAttribute('aria-expanded','false');trigger?.focus({preventScroll:true});},true);
window.addEventListener('scroll',()=>{
 if(aiCourseScrollScheduled)return;
 aiCourseScrollScheduled=true;
 requestAnimationFrame(()=>{
  aiCourseScrollScheduled=false;
  const view=document.getElementById('view-ai-basics');
  if(!view?.classList.contains('active')||document.querySelector('#ai-state-modal[open],#ai-course-tools-modal[open],#ai-costar-modal[open],#ai-roses-modal[open],#ai-clever-modal[open]'))return;
  const sections=['state','tools','practice','principles','summary'].map(id=>document.getElementById('ai-course-'+id));
  let current=sections[0];
  sections.forEach(section=>{if(section&&section.getBoundingClientRect().top<=160)current=section;});
  document.querySelectorAll('.ai-course-nav a').forEach(a=>{if(a.dataset.courseJump===current?.id)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});
 });
},{passive:true});
