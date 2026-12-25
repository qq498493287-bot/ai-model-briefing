function renderAIToolModel(){
 return `<section class="tm-lab" aria-labelledby="tm-heading">
 <h4 id="tm-heading">你用的是工具，背后工作的是模型</h4>
 <p>工具像汽车，模型像发动机：一个负责让你操作，一个提供能力。</p>
 <div class="tm-route"><span>你提出任务</span><b aria-hidden="true">→</b><span>在工具中操作</span><b aria-hidden="true">→</b><span>工具调用模型</span><b aria-hidden="true">→</b><span>返回结果</span></div>
 <div class="tm-tabs" role="group" aria-label="工具与模型互动"><button class="ai-course-btn" data-tm-tab="inside" aria-pressed="true">1 · 点一下，看里面</button><button class="ai-course-btn" data-tm-tab="model" aria-pressed="false">2 · 换模型，工具还在</button><button class="ai-course-btn" data-tm-tab="tool" aria-pressed="false">3 · 同一模型，不同工具</button></div>
 <div id="tm-panel">${renderTMPanel('inside')}</div>
 <details class="ai-course-reveal"><summary>想一想：同一个模型，工具功能就完全相同吗？</summary><div><p><strong>不一定。</strong>还要看工具提供的功能、资料、权限和使用方式。</p></div></details>
 </section>`;
}
function renderTMPanel(tab){
 if(tab==='inside')return `<div class="tm-shell"><strong>工具 · AI 对话助手</strong><p>你看到的界面：输入问题、上传资料、查看回答。</p><button class="ai-course-btn" data-tm-reveal aria-expanded="false" aria-controls="tm-engine">看看背后的模型 ↓</button><div class="tm-engine" id="tm-engine" hidden><strong>模型 · 能力来源</strong><p>理解输入、推理问题、生成内容。工具还会配合资料和其他功能完成任务。</p></div></div><p class="tm-takeaway">工具决定“怎么用”，模型影响“能做多好”。</p>`;
 if(tab==='model')return `<div class="tm-shell"><strong>工具 · AI 对话助手（界面保持不变）</strong><p>同一个任务：帮我写一份读书会邀请。</p><div class="tm-tabs" role="group" aria-label="切换示意模型"><button class="ai-course-btn" data-tm-model="A" aria-pressed="true">模型 A</button><button class="ai-course-btn" data-tm-model="B" aria-pressed="false">模型 B</button></div><div class="tm-engine"><strong id="tm-model-name">当前调用：模型 A</strong><p id="tm-model-result" role="status">示例回答：周末一起读一本书，分享一句打动你的话。时间、地点待确认。</p></div></div><p class="tm-takeaway">换了模型，工具可以保持不变；回答的表达和侧重点可能变化。</p><small>模型 A / B 为课堂示意，切换展示预设回答。</small>`;
 return `<div class="tm-engine"><strong>同一个模型 · 提供理解与生成能力</strong></div><div class="tm-tabs" role="group" aria-label="切换示意工具"><button class="ai-course-btn" data-tm-tool="chat" aria-pressed="true">对话助手</button><button class="ai-course-btn" data-tm-tool="write" aria-pressed="false">写作工具</button><button class="ai-course-btn" data-tm-tool="code" aria-pressed="false">编程工具</button></div><div class="tm-shell"><strong id="tm-tool-name">工具 · 对话助手</strong><p id="tm-tool-result" role="status">配合聊天记录，让你追问、解释概念和讨论问题。</p></div><p class="tm-takeaway">同一模型，配合不同功能和资料，可以服务不同任务。</p>`;
}
document.addEventListener('click',event=>{
 const tab=event.target.closest('[data-tm-tab]');
 if(tab){const lab=tab.closest('.tm-lab');lab.querySelectorAll('[data-tm-tab]').forEach(b=>b.setAttribute('aria-pressed',String(b===tab)));lab.querySelector('#tm-panel').innerHTML=renderTMPanel(tab.dataset.tmTab);}
 const reveal=event.target.closest('[data-tm-reveal]');
 if(reveal){const engine=document.getElementById('tm-engine');engine.hidden=!engine.hidden;reveal.setAttribute('aria-expanded',String(!engine.hidden));reveal.textContent=engine.hidden?'看看背后的模型 ↓':'收起模型 ↑';}
 const model=event.target.closest('[data-tm-model]');
 if(model){document.querySelectorAll('[data-tm-model]').forEach(b=>b.setAttribute('aria-pressed',String(b===model)));document.getElementById('tm-model-name').textContent='当前调用：模型 '+model.dataset.tmModel;document.getElementById('tm-model-result').textContent=model.dataset.tmModel==='A'?'示例回答：周末一起读一本书，分享一句打动你的话。时间、地点待确认。':'示例回答：邀请分三部分：活动主题、参与方式、报名入口；时间和地点确认后补入。';}
 const tool=event.target.closest('[data-tm-tool]');
 if(tool){const examples={chat:['对话助手','配合聊天记录，让你追问、解释概念和讨论问题。'],write:['写作工具','配合文档编辑、模板和原稿，让你起草、改写和调整格式。'],code:['编程工具','配合代码文件、编辑器和运行环境，让你修改代码、检查运行结果。']};document.querySelectorAll('[data-tm-tool]').forEach(b=>b.setAttribute('aria-pressed',String(b===tool)));const [name,result]=examples[tool.dataset.tmTool];document.getElementById('tm-tool-name').textContent='工具 · '+name;document.getElementById('tm-tool-result').textContent=result;}
});
