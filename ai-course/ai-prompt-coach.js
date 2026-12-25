function staticUnavailable(){return Promise.reject(new Error('实时生成需要配套服务。'))}

const AI_COACH_PRESETS={
 balanced:'检查 CO-STAR 六要素。优先找关键缺口，每点给一个具体疑问和一句修改方向，不代写完整方案。',
 facts:'优先检查已知、假设与待确认条件。找出无依据的预算、人数、场地或资源承诺，提出核实问题与修改方向。',
 output:'优先检查目标、受众和输出形式。帮助把宽泛要求改成便于负责人阅读和继续执行的框架。'
};
function renderAIPromptCoach(){return `<div class="ai-coach"><div class="ai-coach-heading"><strong>提示词诊断助手</strong><span id="ai-coach-mode-label">本地规则预诊断 · API 待接入</span></div><p>贴入你的提问，助手会找出值得补充的条件。也可以附上 AI 初稿，一起检查。</p><div id="ai-coach-connection" class="ai-coach-connection" hidden><p id="ai-coach-connection-message"></p><button type="button" class="ai-course-btn" data-coach-reconnect>重新检查连接</button></div><label class="ai-course-draft">你的提问<textarea aria-label="你的提问" id="ai-coach-prompt" maxlength="6000" placeholder="例如：帮我写一个5天后的产品发布会方案。"></textarea></label><details class="ai-coach-settings"><summary>补充 AI 初稿（可选）</summary><label class="ai-course-draft">AI 返回的初稿<textarea aria-label="AI 返回的初稿" id="ai-coach-draft" maxlength="10000" placeholder="粘贴不满意的初稿，尤其是其中未经确认的条件。"></textarea></label></details><div class="ai-coach-controls"><label>诊断重点<select id="ai-coach-preset" aria-label="诊断重点"><option value="balanced">CO-STAR 综合检查</option><option value="facts">事实与未知条件</option><option value="output">目标与交付形式</option></select></label><label>运行方式<select id="ai-coach-mode" aria-label="运行方式"><option value="local">本地预诊断</option><option value="api" disabled>DeepSeek（待接入）</option></select></label><button type="button" class="ai-course-btn" data-coach-run>帮我找缺口</button></div><details class="ai-coach-settings"><summary>调整助手要求</summary><label class="ai-course-draft">助手的诊断要求<textarea aria-label="助手的诊断要求" id="ai-coach-instructions" maxlength="2000">${AI_COACH_PRESETS.balanced}</textarea></label><p>可写“优先检查语气”等要求。每次最多 3 点，每点只列疑问与修改方向。</p></details><p id="ai-coach-status" role="status">本地模式：输入后自动预诊断；接入模型后，点击按钮提交。</p><div id="ai-coach-score" class="ai-coach-score" aria-live="polite" hidden></div><div id="ai-coach-result" class="ai-coach-result" aria-live="polite"><p>输入提问后，这里显示简短的诊断建议。</p></div></div>`;}
const AI_COACH_SCORE_DIMENSIONS=[
 {key:'C',name:'背景',max:20,tests:[/发布会|活动|会议|产品|任务|筹备|项目|资料/,/\d+\s*天|明早|时间|日期|预算|场地|资源/,/未确认|待确认|未批|没批|没定|未定|已确认|已知/,/团队|人员|经验|资源|人数|预算|场地|资料/]},
 {key:'O',name:'目标',max:20,tests:[/希望|目标|目的|主要|框架|摘要|要达成|要完成/,/曝光|线索|获客|发布新品|决策|确认|整理|说明|分析|提炼|板块/,/只.{0,10}(框架|要|做|列)|不需要|不要.{0,10}详细|范围|本次/,/标准|指标|优先|三个|三件|判断|决定/]},
 {key:'S',name:'风格',max:10,tests:[/简洁|简报|分点|层次|框架|新闻稿|故事|通俗|风格/,/简洁|简报|分点|层次|通俗|风格.{1,10}/,/便于|便于阅读|层级|分点|简明|简洁|少用|避免|不要|不需要/,/简报|分点|层次|简明|简洁具体|通俗易懂|避免.{1,10}口号/]},
 {key:'T',name:'语气',max:10,tests:[/专业|正式|审慎|直接|亲切|友好|客观|严谨|语气/,/专业|正式|审慎|直接|亲切|友好|客观|严谨/,/审慎|客观|严谨|不.{0,6}承诺|不.{0,6}夸大|未确认|不编造/,/审慎|严谨|不.{0,6}承诺|不.{0,6}夸大|不编造/]},
 {key:'A',name:'受众',max:20,tests:[/负责人|领导|受众|读者|面向|供.{0,8}阅读|给.{0,10}看/,/负责人|领导|顾客|客户|同事|学生|团队|媒体|投资者|受众.{1,12}/,/审核|审阅|决策|确认|审批|学习|执行|阅读|了解|讨论|看/,/负责人.{0,20}(决策|确认|审批)|领导.{0,20}(审核|审阅)|便于.{0,12}(审核|阅读)|用于.{1,15}/]},
 {key:'R',name:'输出',max:20,tests:[/表格|清单|框架|脚本|PPT|输出|报告|分栏|摘要/,/表格|清单|框架|脚本|PPT|报告|分栏|摘要/,/板块|字段|列名|分栏|层级|结构|字|条|页|追问|时间轴|表格.{1,20}/,/不.{0,12}详细|只.{0,8}框架|\d+.{0,5}(字|条|页)|三个|三件|列名|板块.{0,20}资源|字段/]}
];
function scorePromptLocally(prompt){const content=prompt.replace(/Context|Objective|Style|Tone|Audience|Response|背景|目标|风格|语气|受众|输出形式|输出/gi,'').replace(/[\sA-Za-z0-9·:：,，;；、-]/g,'');if(!content)prompt='';const dimensions=AI_COACH_SCORE_DIMENSIONS.map(x=>{const matches=x.tests.filter(re=>re.test(prompt)).length;const level=matches;return {key:x.key,level,max:x.max,score:x.max*level/4,reason:level===0?'未识别到明确要求':level===4?'已识别较完整的表达线索':'已识别部分要求，仍可补充具体条件'};});return {total:dimensions.reduce((sum,x)=>sum+x.score,0),dimensions};}
const aiCoachScoreHistory=new Map();
function paintAICoachScore(assessment,source,prompt){
 const box=document.getElementById('ai-coach-score');box.replaceChildren();box.hidden=false;
 const previous=aiCoachScoreHistory.get(source);const title=document.createElement('div');title.className='ai-coach-score-heading';const value=document.createElement('strong');value.textContent=Number(assessment.total).toLocaleString('zh-CN',{maximumFractionDigits:1})+' / 100';const label=document.createElement('span');label.textContent='提示词完整度 · '+(source==='api'?'DeepSeek 评分':'本地规则估分');title.append(value,label);
 if(previous&&previous.prompt!==prompt){const diff=assessment.total-previous.total;const change=document.createElement('b');change.className='ai-coach-score-change'+(diff<0?' is-decline':'');change.textContent=diff>0?'较上一版 +'+Number(diff.toFixed(1))+' 分':diff<0?'较上一版 '+Number(diff.toFixed(1))+' 分':'与上一版同分';title.append(change);}box.append(title);
 const grid=document.createElement('div');grid.className='ai-coach-score-grid';assessment.dimensions.forEach(x=>{const meta=AI_COACH_SCORE_DIMENSIONS.find(d=>d.key===x.key);const cell=document.createElement('div');const heading=document.createElement('strong');heading.textContent=meta.key+' '+meta.name;const points=document.createElement('span');points.textContent=x.score+' / '+meta.max;const bar=document.createElement('progress');bar.max=meta.max;bar.value=x.score;bar.setAttribute('aria-label',meta.name+'得分');cell.append(heading,points,bar);grid.append(cell);});box.append(grid);
 const details=document.createElement('details');const summary=document.createElement('summary');summary.textContent='查看评分依据';details.append(summary);const note=document.createElement('p');note.textContent='背景20、目标20、风格10、语气10、受众20、输出20；各项按0—4级计分：0缺失、1模糊、2基本明确、3较清楚、4具体充分。评价明确有效的要求，不按字数加分；未知条件明确标注也计入背景。';details.append(note);assessment.dimensions.forEach(x=>{const p=document.createElement('p');p.textContent=x.key+'：'+x.reason;details.append(p);});const caution=document.createElement('p');caution.textContent='这是课堂完整度参考，不代表事实正确或生成结果必然可用。';details.append(caution);box.append(details);aiCoachScoreHistory.set(source,{prompt,total:assessment.total});
}
function validAICoachAssessment(a){return a&&Number.isFinite(a.total)&&a.total>=0&&a.total<=100&&Array.isArray(a.dimensions)&&a.dimensions.length===6&&new Set(a.dimensions.map(d=>d.key)).size===6&&a.dimensions.every(d=>{const meta=AI_COACH_SCORE_DIMENSIONS.find(x=>x.key===d.key);return meta&&Number.isInteger(d.level)&&d.level>=0&&d.level<=4&&d.max===meta.max&&d.score===meta.max*d.level/4&&typeof d.reason==='string';})&&a.total===a.dimensions.reduce((sum,d)=>sum+d.score,0);}
function diagnosePromptLocally({prompt,draft='',preset='balanced',instructions=''}){
 const checks=[
 {element:'C · 背景',re:/背景|已知|待确认|未确认|未批|没批|没定|未定|团队|人数|预算|场地/,question:'哪些条件已经确认，哪些仍未知？',direction:'补充时间、现有资源与待确认条件，未知项不要写成事实。'},
 {element:'O · 目标',re:/框架|主要板块|资源.{0,5}岗位|三个.{0,6}问题|摘要|只.{0,8}(列|给|做|要)|目标是|目标：|目标:/,question:'这次只要框架，还是要一份完整方案？',direction:'限定本次交付：主要板块、资源与岗位、三个优先追问。'},
 {element:'A · 受众',re:/负责人|读者|受众|给.{0,8}(看|阅读)|面向|供.{0,8}阅读/,question:'这份结果交给谁看，他需要做什么决定？',direction:'说明面向负责人，重点呈现需要确认或决策的事项。'},
 {element:'R · 输出',re:/表格|分栏|清单|字以内|字左右|输出.{0,8}(格式|形式)|列出.{0,8}条|按.{0,6}优先级/,question:'希望得到表格、清单，还是一段文字？',direction:'指定框架表的列名，并把三个追问按优先级排列。'},
 {element:'S · 风格',re:/简报|分点|风格|新闻稿|故事|宣传口号|简洁具体/,question:'需要工作简报式表达，还是宣传式表达？',direction:'指定工作简报风格，分点、简洁、围绕筹备事项组织。'},
 {element:'T · 语气',re:/语气|审慎|专业|直接|正式|亲切|不.{0,5}承诺/,question:'未知条件应怎样表述，避免造成已落实的印象？',direction:'采用专业、审慎的语气，未确认条件明确标注。'}
 ];
 let ordered=checks;
 if(preset==='facts')ordered=[checks[0],checks[1],checks[3],checks[2],checks[4],checks[5]];
 if(preset==='output')ordered=[checks[1],checks[2],checks[3],checks[0],checks[4],checks[5]];
 const priorities=[[/优先.{0,16}(事实|未知|背景|预算)/,0],[/优先.{0,16}目标/,1],[/优先.{0,16}(受众|读者)/,2],[/优先.{0,16}(格式|形式|交付)/,3],[/优先.{0,16}风格/,4],[/优先.{0,16}语气/,5]].filter(([re])=>re.test(instructions)).map(([,i])=>checks[i]);
 ordered=[...priorities,...ordered.filter(x=>!priorities.includes(x))];
 const missing=ordered.filter(x=>!x.re.test(prompt)).map(({element,question,direction})=>({element,question,direction}));
 const flags=[];
 if(draft&&/\d+\s*(万元|元|人)|场地.{0,8}(已定|确定|落实)|免费停车/.test(draft))flags.push({element:'事实核对',question:'初稿里的金额、人数或资源承诺，原提问有依据吗？',direction:'回查来源；未提供的数字和条件标为建议或待确认。'});
 if(!missing.length)missing.push({element:'结果验收',question:'六要素已有线索，结果是否真的符合你的要求？',direction:'对照原稿核查事实、交付范围与格式，挑一处仍不满意的地方继续追问。'});
 return [...flags,...missing].slice(0,3);
}
function paintAICoachResult(items){const box=document.getElementById('ai-coach-result');box.replaceChildren();if(!items.length){const p=document.createElement('p');p.textContent='本次未发现明显缺口。请继续对照实际生成结果，核查事实与执行条件。';box.append(p);}items.slice(0,3).forEach((x,i)=>{const card=document.createElement('article');const title=document.createElement('strong');title.textContent=`${i+1} · ${x.element}`;card.append(title);for(const [label,key] of [['疑问','question'],['修改','direction']]){const p=document.createElement('p');const b=document.createElement('b');b.textContent=label+'：';p.append(b,document.createTextNode(x[key]));card.append(p);}box.append(card);});}
let aiCoachRevision=0,aiCoachDebounce,aiCoachController;
async function runAIPromptCoach(){
 const prompt=document.getElementById('ai-coach-prompt');if(!prompt)return;
 const mode=document.getElementById('ai-coach-mode').value;
 const status=document.getElementById('ai-coach-status'),button=document.querySelector('[data-coach-run]');
 if(!prompt.value.trim()){status.textContent='请先输入你的提问。';return;}
 const revision=++aiCoachRevision;aiCoachController?.abort();
 const input={prompt:prompt.value.trim(),draft:document.getElementById('ai-coach-draft').value.trim(),preset:document.getElementById('ai-coach-preset').value,instructions:document.getElementById('ai-coach-instructions').value.trim()};
 if(mode==='local'){paintAICoachResult(diagnosePromptLocally(input));paintAICoachScore(scorePromptLocally(input.prompt),'local',input.prompt);status.textContent='本地规则预诊断：按文字线索检查，仅供补充思路；接入 DeepSeek 后可分析语义。';button.disabled=false;return;}
 aiCoachController=new AbortController();const controller=aiCoachController;const timeout=setTimeout(()=>controller.abort(),45000);button.disabled=true;status.textContent='正在请 DeepSeek 诊断…';
 try{const response=await staticUnavailable(''+'/api/costar/diagnose',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(input),signal:controller.signal});const result=await response.json();if(!response.ok)throw new Error(result.error||'诊断失败');if(!Array.isArray(result.items)||result.items.some(x=>!['element','question','direction'].every(k=>typeof x[k]==='string')))throw new Error('返回格式不正确，请重试');if(!validAICoachAssessment(result.assessment))throw new Error('评分格式不正确，请重试');if(revision===aiCoachRevision){paintAICoachScore(result.assessment,'api',input.prompt);paintAICoachResult(result.items);status.textContent='DeepSeek 诊断完成 · 建议仍需结合实际条件判断。';}}
 catch(error){if(revision===aiCoachRevision)status.textContent=error.name==='AbortError'?'请求超时或已取消，请重试；也可切换到本地预诊断。':error.message;}
 finally{clearTimeout(timeout);if(revision===aiCoachRevision)button.disabled=false;}
}
function cancelAICoachRequest(){clearTimeout(aiCoachDebounce);++aiCoachRevision;aiCoachController?.abort();const score=document.getElementById('ai-coach-score');if(score)score.hidden=true;const button=document.querySelector('[data-coach-run]');if(button)button.disabled=false;}
document.addEventListener('input',event=>{if(!['ai-coach-prompt','ai-coach-draft','ai-coach-instructions'].includes(event.target.id))return;cancelAICoachRequest();if(document.getElementById('ai-coach-mode').value==='local'){aiCoachDebounce=setTimeout(()=>{if(document.getElementById('ai-coach-prompt').value.trim())runAIPromptCoach();else{document.getElementById('ai-coach-result').textContent='输入提问后，这里显示简短的诊断建议。';document.getElementById('ai-coach-status').textContent='本地模式：输入后自动预诊断。';}},600);}else document.getElementById('ai-coach-status').textContent='内容已修改，点击“帮我找缺口”重新诊断。';});
document.addEventListener('change',event=>{if(event.target.id==='ai-coach-mode')event.target.dataset.userChosen='true';if(event.target.id==='ai-coach-preset')document.getElementById('ai-coach-instructions').value=AI_COACH_PRESETS[event.target.value];if(['ai-coach-preset','ai-coach-mode'].includes(event.target.id)){cancelAICoachRequest();document.getElementById('ai-coach-result').textContent='设置已修改，请重新诊断。';document.getElementById('ai-coach-status').textContent=event.target.value==='api'?'点击按钮，将提问与初稿提交给 DeepSeek。':'本地模式：输入后自动预诊断。';if(document.getElementById('ai-coach-mode').value==='local'&&document.getElementById('ai-coach-prompt').value.trim())runAIPromptCoach();}});
async function refreshAICoachConnection(){
 const label=document.getElementById('ai-coach-mode-label'),notice=document.getElementById('ai-coach-connection'),message=document.getElementById('ai-coach-connection-message'),mode=document.getElementById('ai-coach-mode'),option=mode.querySelector('option[value="api"]');
 mode.value='local';option.disabled=true;notice.hidden=true;label.textContent='本地预诊断';
}
document.addEventListener('click',event=>{if(event.target.closest('[data-coach-run]'))runAIPromptCoach();if(event.target.closest('[data-open-costar],[data-coach-reconnect]'))refreshAICoachConnection();});
document.addEventListener('close',event=>{if(event.target.id==='ai-costar-modal')cancelAICoachRequest();},true);
