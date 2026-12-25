// Official-source case notes, reviewed on 2026-09-21.
// Facts summarize cited pages; exercises are teaching adaptations.
const GOVERNMENT_CASES = [
  {
    "city": "广东 · 深圳龙岗",
    "stages": [
      "2",
      "3",
      "5"
    ],
    "step": "02 / 创意选题 · 03 / 视觉形式 · 05 / 场景对接",
    "type": "AIGC 官方报道",
    "title": "2026 瓦卡奖：从创意赛道到产业场景",
    "date": "2026-06-04",
    "fact": "龙岗政府在线报道，第三届瓦卡奖于5月30日启动，在原有赛道基础上新增AI音乐MV影片和AI短剧影片，配套场景对接、创投路演和技术工作坊等活动。",
    "lesson": "策划前先选适合受众的内容形式；完成作品后，把展示与具体的企业需求、创作服务对接起来。",
    "output": "内容形式选择表 + 展示与对接计划",
    "prompt": "根据已确认的园区资料，比较30秒商业创意短片、音乐短片、情境短剧三种形式，分别写出受众、核心信息、素材要求和适用渠道。选一种写3个分镜，并列出片后对接需要收集的企业需求。",
    "boundary": "所引为第三届赛事启动报道，不能当作第三届获奖结果或已完成招商成果。课堂的园区内容方案是教学改编。",
    "source": "龙岗政府在线 · 来源：南方+",
    "sourceTitle": "新增两大赛道！第三届AI视觉创意大赛（瓦卡奖）启动",
    "url": "https://www.lg.gov.cn/xxgk/xwzx/lgyw/bmdt/content/post_12822370.html"
  },
  {
    "city": "广东 · 深圳龙岗",
    "stages": [
      "2",
      "3",
      "4"
    ],
    "step": "02 / 创意策划 · 03 / 海报与影片 · 04 / 作品展示",
    "type": "AIGC 官方报道",
    "title": "2025 瓦卡奖：同一主题，多种视觉表达",
    "date": "2025-10-23",
    "fact": "深圳市政府网站报道，第二届瓦卡奖10月17日在深圳红立方开幕并颁奖，设置AI艺术海报、视觉艺术影片、商业创意影片等五大赛道，同步发布AI视觉创意应用蓝皮书。",
    "lesson": "借鉴赛事对创作形式的区分，为同一个招商主题分别设计海报和短片，让信息重点、视觉风格与使用场景保持一致。",
    "output": "一张主题海报草案 + 一条30秒短片分镜",
    "prompt": "以“来园区看一次真实业务场景”为主题，依据提供的事实表设计一张招商海报和一条30秒短片。两者使用同一核心信息，分别写标题、画面构想、事实依据和行动入口。AI画面标明创意示意。",
    "boundary": "这是官方报道的AIGC赛事与展示活动。课堂练习借鉴赛道分类，不代表原赛事的评分标准，也不将获奖等同于招商成效。",
    "source": "深圳市人民政府门户网站 · 信息来源：龙岗区",
    "sourceTitle": "第二届AI视觉创意大赛（瓦卡奖VACAT）开幕",
    "url": "https://www.sz.gov.cn/cn/zjsz/fwts_1_3/tzdt_1/content/post_12453006.html"
  },
  {
    "city": "北京",
    "stages": [
      "2",
      "3",
      "4",
      "5"
    ],
    "step": "02 / 脚本 · 03 / 分镜 · 04 / 配乐 · 05 / 路演",
    "type": "AIGC 官方报道",
    "title": "AI智能影像赛事：把脚本、分镜和配乐串起来",
    "date": "2025-11-23",
    "fact": "北京市广电局报道，未来视听创新大赛AI智能影像赛道于11月21日举办复赛路演，参赛创作涉及脚本生成、智能分镜、视觉生成与AI配乐；现场开展内容定制和创作服务的初步沟通。",
    "lesson": "把各环节做成可检查的交付物，重点检查角色一致性和场景衔接，再用成片说明能解决什么业务问题。",
    "output": "脚本—分镜—声音对照表 + 路演说明",
    "prompt": "依据已审核的30秒脚本，做一张制作对照表，逐镜列出画面、角色特征、字幕、旁白、音乐情绪和衔接方式。再写60字路演说明，介绍受众、用途与需要的合作，不编造效果数据。",
    "boundary": "报道所述是复赛及初步合作沟通，不是已签约订单。此处制作表为教学改编，不推定参赛团队使用了某款具体工具。",
    "source": "北京市广播电视局",
    "sourceTitle": "AI影像的“下一步”，藏在第五届未来视听创新大赛AI智能影像赛道复赛里",
    "url": "https://gdj.beijing.gov.cn/zwxx/gzbg1/202511/t20251124_4301885.html"
  },
  {
    "city": "新疆",
    "stages": [
      "1",
      "2",
      "3",
      "5"
    ],
    "step": "01 / 地域素材 · 02 / 主题提炼 · 03 / 创意画面 · 05 / 传播",
    "type": "AIGC 官方报道",
    "title": "新疆文旅AIGC大赛：把地域特色做成宣传主题",
    "date": "2026-02-10",
    "fact": "人民日报报道，新疆文旅厅主办的“出发吧新疆”2025文旅AIGC宣传片大赛于2025年7月启动征集，2026年2月报道赛事落幕，《风从天山来》等作品获奖。",
    "lesson": "先从可靠资料中提炼地域特色，再选择适合AI表达的创意主题。迁移到招商场景时，应把文化印象接到真实的产业与服务条件。",
    "output": "地域与产业素材表 + 主题脚本",
    "prompt": "只根据我提供的资料，整理地域文化、产业条件、企业服务三类素材，分别注明来源与可公开状态。选一个有依据的主题写15秒推介脚本，区分真实场景与AI意象，不把文旅景观写成园区配套。",
    "boundary": "这是政府主办的文旅赛事，由人民日报报道；赛事名称中的2025是征集年份，2026是本篇报道年份。它不是招商签约案例。",
    "source": "人民日报 · 2026年2月10日第11版",
    "sourceTitle": "新疆文旅AIGC宣传片创作大赛开奖",
    "url": "https://paper.people.com.cn/rmrb/pc/content/202602/10/content_30139852.html"
  },
  {
    "city": "北京 · 西城",
    "stages": [
      "2",
      "3",
      "4",
      "5"
    ],
    "step": "02 / 创意内容 · 04 / 多语版本 · 05 / 对外传播",
    "type": "AIGC 官方报道",
    "title": "《五洲同唱结戏缘》：多语种声音与文化表达",
    "date": "2025-05-22",
    "fact": "北京市广电局报道，“智韵京声”活动发布创意短片《五洲同唱结戏缘》，使用 AIGC 生成多语种京剧唱腔，结合西城区文化资源，提供英语、法语、西班牙语等语言表达。",
    "lesson": "多语传播可以在声音、字幕和文化解释上共同设计。招商物料应先确认中文事实底稿，再由熟悉业务和语言的人审校各语种。",
    "output": "中文母稿 + 双语术语表 + 配音试听核对表",
    "prompt": "把已审核的中文园区介绍改成面向海外企业的英文字幕草稿。逐句对应原文，保留数字与条件，单列地名、企业名和产业术语。再列出配音需要人工试听的词语，不新增政策或承诺。",
    "boundary": "这是文化传播短片，不能据此推断招商转化效果。原文对多语种生成的介绍，也不意味着机器翻译与合成声音无需人工复核。",
    "source": "北京市广播电视局",
    "sourceTitle": "视听无界 价值共融丨解码内容智造新范式，从这场论坛看主流媒体破局之道——",
    "url": "https://gdj.beijing.gov.cn/zwxx/gzbg1/202505/t20250523_4096893.html"
  },
  {
    "city": "安徽 · 淮南",
    "stages": [
      "2",
      "3",
      "4"
    ],
    "step": "02 / 内容策划 · 03 / 视觉制作 · 04 / 工作流实训",
    "type": "AIGC 官方报道",
    "title": "AIGC 实训营：从案例拆解到动手制作",
    "date": "2026-06-08",
    "fact": "淮南市政府网站刊载《淮南日报》报道：6月5日，当地新闻传媒中心与文化产业发展促进会举办 AIGC 实训营，讲授 AI 景区宣传片制作，并拆解剧情短片的工作流程。",
    "lesson": "培训可采用“看案例—拆步骤—做片段—复核”的方式，将完整宣传片任务缩小成一次能完成的练习。",
    "output": "一段练习脚本 + 分镜草稿 + 检查记录",
    "prompt": "用提供且允许公开的园区资料，设计一次20分钟课堂练习：先提炼一个亮点，再写15秒脚本，列出3个分镜和素材需求，最后给出事实、画面、字幕核对项。未完成的环节如实记录。",
    "boundary": "报道确认培训举办及教学内容，未披露学员最终作品、提效比例或招商成果。此处练习时长与任务为教学改编。",
    "source": "淮南市人民政府网站 · 来源：淮南日报",
    "sourceTitle": "理论实战结合解锁AIGC文化新动能",
    "url": "https://www.huainan.gov.cn/zwgk/bmdt/1261027764.html"
  },
  {
    "city": "广东 · 深圳",
    "stages": [
      "2",
      "5"
    ],
    "step": "02 / 制作内容 · 05 / 海外传播",
    "type": "实践报道",
    "title": "选择深圳：用真实服务场景讲故事",
    "date": "2026-08-04",
    "fact": "深圳市外办报道，《选择深圳》由多个部门联合主办，结合外语“双招双引”活动，以中外青年视角呈现创业、生活等场景，并积累双语传播素材。",
    "lesson": "从企业或国际人才的具体问题切入，让人物经历、服务过程和实际地点支撑内容，再做双语表达。",
    "output": "一条场景脚本 + 中英双语字幕草稿",
    "prompt": "面向计划来园区考察的海外企业，依据已确认事实，写一条30秒脚本。结构为“一个问题—一个真实服务场景—一个可核实条件—预约考察”。附英文字幕草稿，专名保留待审标记。",
    "boundary": "这是城市形象与双招双引传播案例；原文未证明视频由 AI 制作，也未证明传播量直接带来招商签约。",
    "source": "深圳市人民政府外事办公室",
    "sourceTitle": "系列视频《选择深圳》入选“2026广东国际传播年度案例”",
    "url": "https://fao.sz.gov.cn/xxgk/zyxw/content/post_1956153.html"
  },
  {
    "city": "广东 · 深圳龙岗",
    "stages": [
      "3",
      "4"
    ],
    "step": "03 / 视觉制作 · 04 / 多版成片",
    "type": "采购需求",
    "title": "园区宣传片：实景与 AI 各有分工",
    "date": "2025-03-11",
    "fact": "龙岗区政府网站公开的产服集团采购要求，将航拍、三维建模、实景演绎与 AI 生成、数据可视化结合，规划约7分钟主片及2条不超过60秒的精简片。",
    "lesson": "先明确哪些镜头展示事实、哪些镜头解释数据或表达创意，并在策划时确定长短版本的用途。",
    "output": "分镜表 + 实拍 / AI素材清单 + 版本清单",
    "prompt": "将已审脚本拆成分镜表，列出时长、旁白、画面、素材来源、实拍或AI示意、待核实点。真实建筑和配套使用实拍；AI只辅助解释或创意表达。另标出可剪成30秒版的镜头。",
    "boundary": "这是区属国企的公开采购要求，可借鉴制作方法；不是成片验收或招商成效报告。",
    "source": "龙岗政府在线 · 龙岗区产业投资服务集团",
    "sourceTitle": "龙岗区产服集团关于招商宣传片制作服务采购招标的公告",
    "url": "https://www.lg.gov.cn/xxgk/zwgk/tzgg/content/post_12066469.html"
  },
  {
    "city": "吉林 · 长春高新区",
    "stages": [
      "4"
    ],
    "step": "04 / 组装成片",
    "type": "采购需求",
    "title": "旧片更新：把存量素材做成系列内容",
    "date": "2025-05-06",
    "fact": "长春高新区公开采购提出更新既有招商宣传片，通过补拍、改稿、重新剪辑和配音完成升级，并制作15条约2分钟短视频，后期可融入特效和 AI 设计。",
    "lesson": "先盘点旧片可复用镜头，再按主题拆分短片；过期数据、标识和旁白需要随剪辑一起更新。",
    "output": "素材盘点表 + 补拍清单 + 短片选题表",
    "prompt": "根据我提供的旧片文字稿和素材目录，分为“可复用、需更新、需补拍”。围绕空间、产业、服务拟3个短片主题，分别列出镜头顺序与字幕核对项，不补写未经确认的数据。",
    "boundary": "数量和时长是公告中的采购要求，不代表已交付数量，也不能据此推算 AI 降本或招商转化效果。",
    "source": "中国政府采购网 · 长春高新区采购公告",
    "sourceTitle": "长春高新技术产业开发区党政综合办公室宣传短视频拍摄制作服务采购项目竞争性磋商公告",
    "url": "https://www.ccgp.gov.cn/cggg/dfgg/jzxcs/202505/t20250506_24542422.htm"
  },
  {
    "city": "广东 · 广州越秀",
    "stages": [
      "1",
      "2",
      "3",
      "4",
      "5"
    ],
    "step": "贯穿五步 / 宣传资产复用",
    "type": "实践报道",
    "title": "标准化素材包：一次整理，多处使用",
    "date": "2026-07-09",
    "fact": "越秀区政府网站介绍，当地配齐招商数字地图、宣传片、招商概览、电子名片、企业微信、政企交流专区和推介PPT，供外出推介与企业接待统一使用。",
    "lesson": "以同一套已确认事实为基础，形成不同载体的宣传资料，减少多人、多场景使用时的信息不一致。",
    "output": "项目事实底稿 + 视频 / PPT / 电子名片素材包",
    "prompt": "依据已确认的项目事实表，为宏图一号出海港拟一套素材包目录，覆盖30秒视频脚本、6页PPT提纲、电子名片文案和FAQ。列出每份文件的受众、用途、版本、负责人和待确认项。",
    "boundary": "原文描述的是标准化招商宣传做法，未说明整套资料由 AI 生成。不要将该区优惠或项目成果直接套用到本园区。",
    "source": "越秀区人民政府网站 · 越秀区商务局、广州越秀发布",
    "sourceTitle": "优质产业项目接连落地！越秀招商“上大分”",
    "url": "https://www.yuexiu.gov.cn/ggfw/ztfw/zsyz/tzxx/content/post_10894145.html"
  }
];
function escapeCaseText(value) {
  return String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
}
function renderGovernmentCases() {
  const esc = escapeCaseText;
  const labels = ['全部案例','01 整理资料','02 制作内容','03 视觉制作','04 组装成片','05 审核发布','AIGC 官方报道'];
  return `<section class="government-cases" id="government-cases" aria-labelledby="cases-heading">
    <div class="case-library-heading"><div><span class="eyebrow">2025—2026 / AIGC 官方案例研习</span><h3 id="cases-heading" tabindex="-1">AIGC 创作与招商实操案例<span class="orange-dot">.</span></h3></div><span class="case-total">${GOVERNMENT_CASES.length} 份公开资料<br>${GOVERNMENT_CASES.filter(c=>c.type==='AIGC 官方报道').length} 篇 AIGC 报道 · ${GOVERNMENT_CASES.filter(c=>c.type==='采购需求').length} 份采购需求 · ${GOVERNMENT_CASES.filter(c=>c.type==='实践报道').length} 篇招商实践</span></div>
    <p class="case-intro">精选 2025—2026 年公开报道，以龙岗瓦卡奖、AI影像赛事和AIGC宣传片为主线，穿插招商制作需求与传播实践。每篇附来源、发布日期及对应步骤，可展开课堂练习。</p>
    <div class="case-filters" role="group" aria-label="按实操步骤筛选案例">${labels.map((label,i)=>`<button type="button" class="case-filter ${i===0?'active':''}" data-case-filter="${i}" aria-pressed="${i===0}">${label}</button>`).join('')}</div>
    <p class="case-result-count" role="status" aria-live="polite">显示全部 ${GOVERNMENT_CASES.length} 个案例</p>
    <div class="government-case-grid">${GOVERNMENT_CASES.map((c,i)=>`<article class="government-case" data-case-stages="${c.stages.join(' ')}" data-case-aigc="${c.type === 'AIGC 官方报道'}">
      <div class="case-topline"><span>${esc(c.city)}</span><span class="case-kind ${c.type==='采购需求'?'procurement':c.type==='AIGC 官方报道'?'aigc-report':''}">${esc(c.type)}</span></div>
      <div class="case-stage">${esc(c.step)}</div><h4><span class="case-number">${String(i+1).padStart(2,'0')}</span>${esc(c.title)}</h4>
      <p class="case-fact">${esc(c.fact)}</p>
      <div class="case-takeaway"><h5>可以借鉴什么</h5><p>${esc(c.lesson)}</p><span>练习产出：${esc(c.output)}</span></div>
      <details class="case-exercise"><summary>展开课堂练习与使用边界</summary><div><h5>AI 练习提示词 · 教学改编</h5><p class="case-prompt">${esc(c.prompt)}</p><p class="case-boundary">${esc(c.boundary)}</p></div></details>
      <div class="case-source"><span>${esc(c.source)}<br>发布日期：<time datetime="${c.date}">${c.date}</time></span><a href="${esc(c.url)}" target="_blank" rel="noopener noreferrer" aria-label="阅读官方原文：${esc(c.sourceTitle)}" title="${esc(c.sourceTitle)}">官方原文 ↗</a></div>
    </article>`).join('')}</div>
    <p class="case-library-note">检索核对：2026-09-21。案例事实依据所链官方页面；“可以借鉴什么”和课堂提示词为教学改编。采购公告仅说明需求，不作为完成或成效证明。案例未披露的 AI 使用、降本幅度及签约转化不作推断。</p>
  </section>`;
}
function filterGovernmentCases(stage) {
  const root = document.getElementById('government-cases');
  if (!root) return;
  let count = 0;
  root.querySelectorAll('[data-case-stages]').forEach(card => {
    const show = stage === '0' || (stage === '6' ? card.dataset.caseAigc === 'true' : card.dataset.caseStages.split(' ').includes(stage));
    card.hidden = !show;
    if (show) count++;
  });
  root.querySelectorAll('[data-case-filter]').forEach(button => {
    const active = button.dataset.caseFilter === stage;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  root.querySelector('.case-result-count').textContent = stage === '0' ? `显示全部 ${count} 个案例` : stage === '6' ? `AIGC 官方报道 · ${count} 篇` : `第 ${stage} 步 · ${count} 个相关案例`;
}
document.addEventListener('click', event => {
  const filter = event.target.closest('[data-case-filter]');
  if (filter) filterGovernmentCases(filter.dataset.caseFilter);
  const jump = event.target.closest('[data-case-jump]');
  if (jump) {
    filterGovernmentCases(jump.dataset.caseJump);
    const heading = document.getElementById('cases-heading');
    heading.focus({preventScroll:true});
    document.getElementById('government-cases').scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});
  }
});
