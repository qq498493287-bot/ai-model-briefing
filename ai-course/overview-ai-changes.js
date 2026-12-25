/* Eight classroom readings. Examples and prompts are teaching material, not live AI output. */
(()=>{'use strict';
const section=document.getElementById('overview-ai-changes');
if(!section||document.getElementById('overview-change-modal'))return;
const sources={
 cnnic:{name:'CNNIC · 生成式人工智能应用发展报告（2026）',url:'https://www.cnnic.org.cn/n4/2026/1008/c88-11704.html'},
 writing:{name:'Science · 职业写作任务实验（2023）',url:'https://doi.org/10.1126/science.adh2586'},
 learning:{name:'PNAS · 生成式 AI 与学习表现研究（2025）',url:'https://doi.org/10.1073/pnas.2422633122'},
 jobs:{name:'ILO · 生成式 AI 与职业任务影响报告（2025）',url:'https://www.ilo.org/publications/generative-ai-and-jobs-refined-global-index-occupational-exposure'},
 search:{name:'Pew · AI 搜索摘要与浏览行为（2025）',url:'https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/'},
 index:{name:'Stanford · AI Index 2026',url:'https://hai.stanford.edu/news/inside-the-ai-index-12-takeaways-from-the-2026-report'}
};
const readings=[
 {name:'日常生活',title:'安排生活，多一个助手',
  why:'AI 能把日常语言中的多个条件整理成计划草稿。使用者可以先说明需要，再围绕结果补充条件、调整安排。',
  changes:[['把条件放在一起比较','预算、时间、同行者和个人偏好，可以放在同一次对话中讨论。'],['先形成可讨论的安排','出游、采购、整理等事项，可以先拆成步骤和清单。'],['条件变化后继续修改','有人不方便久走，或可用时间缩短，可以要求调整原方案。']],
  scene:{title:'周末带家人出游',usual:'分别查路线、餐厅和天气，再自己拼成行程，逐项比较是否适合家人。',assisted:'先告诉 AI 人数、预算、可用时间和步行要求，让它整理两个备选方案，再说明差异。',human:'核实天气、营业时间、交通和价格；问问家人是否接受，再确认实际安排。'},
  prompt:'帮我准备周末半日家庭出游。三位成人、一位老人，预算 500 元，步行少一点。先问我缺少的关键条件，再给两个可比较的方案，并列出需要我核实的信息。',
  limits:['营业时间、价格、天气等动态信息，需要通过实际服务或官方渠道确认。','行程是否舒适、是否适合同行者，要结合个人感受与现场情况判断。'],
  question:'你生活中哪件重复的小事，适合先让 AI 帮忙整理？',answer:'可以从采购清单、短途安排或家务分工中选一件。说清限制，比较建议，再用真实结果判断有没有帮助。',
  refs:['cnnic'],evidence:'报告反映用户的应用场景与使用情况，不验证某份具体行程是否可行。',course:'ai-basics',courseLabel:'去 AI 通识，练习交代需求'},
 {name:'获取信息',title:'查资料，也可以对话',
  why:'AI 可以对提供的内容做归纳、解释和比较。阅读资料因此多了一个辅助入口，能够先梳理结构，再带着问题精读。',
  changes:[['先看结构，再读细节','长资料可以先提炼主题与重点，帮助决定哪些部分需要精读。'],['按同一维度比较','多份材料可以统一按内容、时间、费用等维度整理，减少来回翻找。'],['围绕不懂之处追问','可以要求换一种说法、举例，或指出两份材料的分歧。']],
  scene:{title:'比较三份课程介绍',usual:'逐篇阅读，自己摘出内容、适合对象、时间和费用，再制作对比笔记。',assisted:'只用提供的三份材料生成对照表，每个结论注明出处，未写明的内容单独列出。',human:'回到原文检查摘要有没有遗漏限制；费用不清楚时，向课程提供方确认。'},
  prompt:'只根据我提供的三份资料，比较课程内容、适合对象、时间与费用。每个结论标明来自哪份材料；没有写明的内容标为“未提供”，不要自行补充。最后列出需要我回到原文确认的三处信息。',
  limits:['摘要可能省略条件、例外和原文语境，重要决定需要回到原始材料。','引用也可能有误；应实际打开来源，核对结论是否得到原文支持。'],
  question:'一份摘要让你更快看懂资料，也可能让你错过什么？',answer:'留意适用对象、时间范围、附加费用和例外条件。可以要求把“原文条件”和“归纳结论”分开列出，再抽查。',
  refs:['cnnic','search'],evidence:'Pew 研究针对特定时期的美国 Google 用户；不能将其结果直接推广到所有地区和搜索产品。',course:'ai-basics',courseLabel:'去 AI 通识，练习提问与核对'},
 {name:'工作流程',title:'先有初稿，再做判断',
  why:'AI 能生成和整理常见文字内容，一些任务的起点因此从自己写第一句，转向提供资料、判断初稿和持续修改。',
  changes:[['记录可以先变成结构','会议记录可以先整理为纪要、待确认事项和行动清单。'],['同一材料用于不同表达','已有材料可以改写成简报、邮件或汇报稿，再按读者需求调整。'],['先拆任务，再确认执行','需求可以先分成步骤，但负责人、资源与截止时间仍需确认。']],
  scene:{title:'整理一次活动筹备会',usual:'逐条整理记录，写纪要，再手工提取任务、负责人和截止时间。',assisted:'让 AI 分开整理已确认事项、待确认事项和执行清单，把缺失条件标出来。',human:'补正遗漏，让相关人员确认决定和分工，再交给团队执行；最后核对完成情况。'},
  prompt:'根据以下会议记录，整理已确认事项、待确认事项和行动清单。行动清单列任务、负责人、截止时间；记录没写的标为“待确认”。最后指出两处最值得补问的问题。不要把讨论建议写成已经批准的决定。',
  limits:['重要决定、任务分配与外部承诺，需要相关人员实际确认。','初稿提速不代表整体项目一定提速；还要观察审核、协调和返工成本。'],
  question:'你的工作里，哪一步可以先获得初稿，哪一步必须由人拍板？',answer:'可以试着把一个任务分成资料、起草、核对、协调、确认和交付。先选择错误容易发现、结果容易比较的一步做小范围尝试。',
  refs:['writing'],evidence:'职业写作实验研究的是指定写作任务，不能据此推算整个项目或所有岗位的提效幅度。',course:'ai-basics',courseLabel:'去 AI 通识，练习任务执行与检查'},
 {name:'学习与成长',title:'不懂的地方，可以追问',
  why:'AI 可以反复解释、举例和提问，让学习者多了一个即时练习的入口。学习结果仍取决于怎样提问、怎样练习和怎样检验。',
  changes:[['解释可以跟着基础调整','同一个概念可以换成更简单的说法，也可以要求进一步说明原因。'],['答案可以成为反馈起点','先写出自己的思路，再让 AI 指出具体问题，继续修改。'],['用新题检验是否掌握','换一个情境练习，再尝试独立复述，检查是否真正理解。']],
  scene:{title:'学习百分比',usual:'看完例题后完成练习，遇到问题再寻找讲解或请人答疑。',assisted:'先解释自己的思路，请 AI 找出问题、只给提示，再做一道换了情境的新题。',human:'关闭 AI 后独立完成一道题，并说明每一步为什么这样算；有疑问再核对教材。'},
  prompt:'陪我学习百分比。先问一个问题判断我的基础，每次只讲一个要点。不要直接给练习答案，先提示；我答完后指出具体问题，最后用一道新题检查我能否独立完成。遇到不确定的解释请明确说明。',
  limits:['解释和批改也可能出错，关键知识要与教材、可靠资料或老师的说明核对。','看懂答案、在帮助下做对、独立完成，需要分别检验。'],
  question:'怎样判断 AI 是帮你学会了，还是帮你做完了？',answer:'撤去帮助后做一道变式题，再用自己的话说明过程。如果只能复述原答案，就继续练习关键步骤。',
  refs:['learning'],evidence:'相关数学课堂研究区分借助 AI 的练习表现和撤去 AI 后的独立表现；不能把结论推广为所有 AI 学习方式都有效或都无效。',course:'ai-basics',courseLabel:'去 AI 通识，练习追问与判断'},
 {name:'内容创作',title:'把想法，做成素材',
  why:'AI 可以参与文字、图像和视频素材的生成，让更多人能够先做出作品雏形。成片仍需要明确目标、选择素材并组织表达。',
  changes:[['想法可以先展开成方向','先比较几种内容结构，再选定受众和核心信息。'],['不同素材可以逐步衔接','脚本决定需要什么画面，分镜再决定资产和镜头怎样制作。'],['修改可以针对具体问题','指出某处画面、声音或节奏的问题，再迭代这一部分。']],
  scene:{title:'介绍一次共学活动',usual:'确定想说什么，再准备脚本、拍摄或寻找素材，最后剪辑成片。',assisted:'根据已确认信息先比较两个内容方向，选定后写脚本、准备资产，生成部分镜头。',human:'核对信息和素材来源，筛选镜头、处理声音与字幕，检查是否让首次参加者看懂。'},
  prompt:'我要制作一条 30 秒共学活动介绍视频，面向第一次参加的人。请先根据以下已确认信息给两个内容方向。选定后再写脚本；不编造人数、地点和效果，缺失信息单独列出。脚本要说明画面、声音和时长。',
  limits:['生成片段仍需筛选、衔接和剪辑，跨镜头的人物、物件与风格需要检查。','素材来源、人物使用和发布信息要确认，具体生成能力取决于工具与当前功能。'],
  question:'一条画面漂亮的视频，还需要什么才算表达清楚？',answer:'让首次观看的人说出主题、关键内容和下一步行动，再检查他们的理解是否与创作目标一致。',
  refs:['cnnic'],evidence:'报告统计图片和视频等使用场景，不代表一次生成就能完成稳定、完整、可交付的作品。',course:'aigc',courseLabel:'去 AIGC 内容创作，完成一条作品'},
 {name:'软件开发与想法验证',title:'小工具，可以先试着做',
  why:'AI 可以解释和编写部分代码，帮助使用者尝试小工具的雏形。描述需求、试用结果与反馈问题，成为参与原型制作的方法。',
  changes:[['先描述想解决的问题','可以从使用对象、场景和最少需要的功能开始，而不是先想代码。'],['通过实际运行提出修改','根据界面和操作结果，说明哪个按钮、流程或显示需要调整。'],['更多人可以参与验证','缺少开发经验的人也能尝试原型，专业设计和检查仍有作用。']],
  scene:{title:'做一个课堂倒计时工具',usual:'寻找现成工具，比较它是否支持设置时间、暂停与重置，以及投影是否清晰。',assisted:'描述所需功能，先做一个可试用的原型；发现投影看不清，再要求放大数字和提高对比度。',human:'实际检查开始、暂停、重置、重复点击和时间为零的表现，确认课堂环境是否能使用。'},
  prompt:'帮我设计一个课堂倒计时网页，包含时间设置、开始、暂停和重置。先列出最少需要的功能与交互，确认后再写代码。请同时给出正常使用、重复点击和时间为零时的检查方法。数字要适合投影观看。',
  limits:['代码能运行不代表所有情况都可靠，需要实际使用与检查异常情况。','涉及账号、支付或个人资料时，需要更专业的设计、权限管理和安全检查。'],
  question:'你最想试做哪个小工具？怎样验证它确实解决了问题？',answer:'先写一个明确场景和最少功能，再请实际使用者试一次。用完成任务的结果和遇到的问题判断是否值得继续做。',
  refs:['index'],evidence:'能力评测与日常真实任务有区别；原型可运行和可长期使用，是需要分别验证的阶段。',course:'vibe',courseLabel:'去 Vibe Coding，试做小工具原型'},
 {name:'职业与团队分工',title:'任务变了，分工也在调整',
  why:'当部分信息处理工作能够由 AI 辅助，岗位内部的任务比例和协作方式也可能调整。应从具体任务、资料条件与错误成本分析。',
  changes:[['起草与整理可以尝试辅助','部分重复的信息处理任务，可以先做小范围试用，记录结果。'],['确认责任需要说清楚','审核、沟通、资源协调与交付责任，需要明确由谁承担。'],['团队要约定协作方法','用哪些资料、输出什么格式、由谁检查，应成为共同规则。']],
  scene:{title:'一次活动策划的分工',usual:'策划人员整理资料、起草方案，再向业务人员和负责人确认条件与资源。',assisted:'AI 根据资料给几个初稿方向，策划筛选，业务人员核对，负责人确认资源。',human:'保留每一步的确认责任，实际记录审核和返工时间，再判断哪些任务适合继续使用 AI。'},
  prompt:'分析以下岗位的一周任务。分别列出可尝试 AI 辅助、需要人机协作、必须由人负责的环节，说明理由。请结合现有资料和错误成本分析，不预测岗位消失，也不虚构节省时间。资料不足时先提出问题。',
  limits:['任务能辅助，不等于整个岗位能替代；影响因行业、岗位和组织条件而异。','效率变化应通过实际试用记录，连同审核和返工成本一起计算。'],
  question:'如果一项任务做得更快，省下的时间最值得投入哪里？',answer:'结合岗位目标讨论：服务复杂需求、核对事实、理解客户、改进流程，还是学习新方法。先确认真实节省了什么，再决定怎样安排。',
  refs:['jobs'],evidence:'ILO 的任务暴露度描述潜在影响，不是实际失业人数，也不是某个职业消失的预测。',course:'agent',courseLabel:'去 Agent 任务执行，认识任务协作'},
 {name:'内容真实性与信任',title:'看起来真实，还要查来源',
  why:'文字、图像和声音更容易生成或改写，内容的外观和语气不足以证明其可靠。判断信息时，来源、语境和证据需要一起看。',
  changes:[['多种内容都要关注出处','看到照片、录音或视频，除了画面本身，也要看谁发布、何时发布。'],['具体主张需要对应依据','数字、引语、时间和地点，都可以拆成可核查的问题。'],['转发前增加来源检查','找到原始发布者和独立信息，再决定怎样使用或转述。']],
  scene:{title:'群里出现一段“现场视频”',usual:'观看视频，结合发布者说明和已有认识，判断是否可信、是否值得转发。',assisted:'让 AI 帮忙拆出可核查的主张、已有来源和缺失证据，整理下一步核实清单。',human:'实际查找首发、时间地点及独立报道；暂时无法核实，就保留判断，不把猜测写成事实。'},
  prompt:'帮我检查下面内容的证据是否充分。列出可核查的主张、现有来源、还缺哪些依据，以及下一步核实方法。仅凭文字或画面无法确认的，请明确说明，不直接判定真假或是否由 AI 生成。不要编造出处。',
  limits:['AI 也可能误判或编造来源，给出的出处和证据需要实际打开检查。','缺少证据不等于已经证明为假；仅凭瑕疵或风格也不能可靠判定是否由 AI 生成。'],
  question:'遇到一条让你很想立刻转发的内容，你会先核实哪三件事？',answer:'可以先查原始来源、发生时间地点、是否有独立证据。多个账号重复转发同一来源，不等于多个独立证据。',
  refs:['index'],evidence:'本例是来源与证据检查练习，不是 AI 生成内容的技术鉴定。',course:'ai-basics',courseLabel:'去 AI 通识，练习核对结果'}
];
const cards=[...section.querySelectorAll('.overview-change-card')];
if(cards.length!==readings.length)return;
const E=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const modal=document.createElement('dialog');
modal.id='overview-change-modal';modal.className='ai-state-modal overview-change-modal';
modal.setAttribute('aria-labelledby','overview-change-modal-title');
modal.innerHTML='<div class="ai-state-modal-header overview-detail-header"><h2 id="overview-change-modal-title" tabindex="-1"></h2><button type="button" data-overview-close autofocus aria-label="关闭变化解读">关闭 ×</button></div><div class="overview-detail-body" id="overview-change-modal-body"></div><div class="overview-detail-navigation"><button type="button" data-overview-previous>← 上一项</button><span id="overview-detail-progress" aria-live="polite"></span><button type="button" data-overview-next>下一项 →</button></div>';
document.body.appendChild(modal);
const body=modal.querySelector('#overview-change-modal-body');
let current=0,origin=null,previousOverflow='',returnFocus=true;
cards.forEach((card,index)=>{
 const button=document.createElement('button');button.type='button';button.className='overview-change-open';
 button.dataset.overviewChange=String(index);button.textContent='查看详细解读 ↗';
 button.setAttribute('aria-label','展开'+readings[index].name+'的详细解读');
 button.setAttribute('aria-haspopup','dialog');button.setAttribute('aria-controls',modal.id);button.setAttribute('aria-expanded','false');
 card.appendChild(button);card.classList.add('has-details');
});
function render(index){
 current=index;const r=readings[index];
 modal.querySelector('#overview-change-modal-title').textContent=String(index+1).padStart(2,'0')+' · '+r.name;
 body.innerHTML=`<p class="overview-detail-kicker">${E(r.title)}</p><section class="overview-detail-why"><h3>为什么会有这个变化？</h3><p>${E(r.why)}</p></section><section class="overview-detail-changes"><h3>具体变在哪里？</h3><ol>${r.changes.map(([title,text])=>`<li><strong>${E(title)}</strong><p>${E(text)}</p></li>`).join('')}</ol></section><section class="overview-detail-scene"><h3>放到一个场景里：${E(r.scene.title)}</h3><div class="overview-detail-scenario">${[['常见做法',r.scene.usual],['AI 可以加入的环节',r.scene.assisted],['仍由人确认',r.scene.human]].map(([title,text])=>`<article><h4>${title}</h4><p>${E(text)}</p></article>`).join('')}</div></section><details class="overview-detail-prompt"><summary>试着这样问 AI · 展开提问示例</summary><pre tabindex="0" aria-label="${E(r.name)}提问示例">${E(r.prompt)}</pre><div class="overview-detail-copy"><button type="button" data-overview-copy>复制提问示例</button><span role="status" data-overview-copy-status></span></div></details><section class="overview-detail-limits"><h3>使用时，留意这两件事</h3><ul>${r.limits.map(x=>`<li>${E(x)}</li>`).join('')}</ul></section><section class="overview-detail-discussion"><span>课堂讨论</span><h3>${E(r.question)}</h3><details><summary>展开参考思路</summary><p>${E(r.answer)}</p></details></section><details class="overview-detail-sources"><summary>资料来源与适用范围</summary><p>${E(r.evidence)}</p><ul>${r.refs.map(key=>`<li><a href="${E(sources[key].url)}" target="_blank" rel="noopener noreferrer">${E(sources[key].name)} ↗</a></li>`).join('')}</ul></details><div class="overview-detail-course"><span>带着一个自己的任务，继续练习。</span><button type="button" data-overview-course="${E(r.course)}">${E(r.courseLabel)} ↗</button></div>`;
 modal.querySelector('#overview-detail-progress').textContent=(index+1)+' / '+readings.length;
 modal.querySelector('[data-overview-previous]').disabled=index===0;
 modal.querySelector('[data-overview-next]').disabled=index===readings.length-1;
 cards.forEach((card,i)=>card.querySelector('[data-overview-change]').setAttribute('aria-expanded',String(i===index)));
 modal.scrollTop=0;
}
function open(index,button){
 if(!Number.isInteger(index)||!readings[index])return;
 origin=button;returnFocus=true;
 if(!modal.open)previousOverflow=document.body.style.overflow;
 render(index);
 if(!modal.open)modal.showModal();
 document.body.style.overflow='hidden';modal.scrollTop=0;
}
section.addEventListener('click',event=>{
 const button=event.target.closest('[data-overview-change]');
 if(button&&section.contains(button))open(Number(button.dataset.overviewChange),button);
});
modal.addEventListener('click',async event=>{
 const target=event.target;
 if(target.closest('[data-overview-close]')){modal.close();return;}
 if(target.closest('[data-overview-previous]')&&current>0){render(current-1);modal.querySelector('#overview-change-modal-title').focus({preventScroll:true});return;}
 if(target.closest('[data-overview-next]')&&current<readings.length-1){render(current+1);modal.querySelector('#overview-change-modal-title').focus({preventScroll:true});return;}
 const course=target.closest('[data-overview-course]');
 if(course){
  const destination=document.querySelector('#tabs [data-view="'+course.dataset.overviewCourse+'"]');
  if(destination){returnFocus=false;modal.close();destination.click();destination.focus({preventScroll:true});}
  return;
 }
 const copy=target.closest('[data-overview-copy]');
 if(copy){
  const notice=body.querySelector('[data-overview-copy-status]'),index=current;
  try{
   if(!navigator.clipboard?.writeText)throw new Error('clipboard unavailable');
   await navigator.clipboard.writeText(readings[index].prompt);
   if(current===index&&copy.isConnected){notice.textContent='已复制，可粘贴到你使用的 AI 工具。';copy.textContent='已复制 ✓';}
  }catch{if(current===index&&copy.isConnected)notice.textContent='暂时无法自动复制，请选中上方示例手动复制。';}
  return;
 }
 if(target===modal){const r=modal.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)modal.close();}
});
modal.addEventListener('close',()=>{
 document.body.style.overflow=previousOverflow;
 cards.forEach(card=>card.querySelector('[data-overview-change]').setAttribute('aria-expanded','false'));
 if(returnFocus&&origin?.isConnected&&origin.getClientRects().length)origin.focus({preventScroll:true});
});
document.addEventListener('click',event=>{if(modal.open&&event.target.closest('#tabs [data-view], [data-goto]')){returnFocus=false;modal.close();}});
})();
