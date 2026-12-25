// 按真实时间显示精选公告；累计次数不表示模型能力。
const AI_CHANGE_WINDOW={start:'2025-10-07',end:'2026-10-06'};
function aiChangeMonths(){
 const months=[];
 for(let year=2025,month=10;year<2026||month<=10;){
  const key=`${year}-${String(month).padStart(2,'0')}`;
  months.push({key,count:AI_LANDSCAPE_EVIDENCE.filter(r=>r[0].startsWith(key)).length});
  if(++month===13){year++;month=1;}
 }
 return months;
}
function renderAIChangeChart(){
 const rows=AI_LANDSCAPE_EVIDENCE,months=aiChangeMonths(),initial=rows.length-1;
 const start=Date.parse(AI_CHANGE_WINDOW.start+'T00:00:00Z'),end=Date.parse(AI_CHANGE_WINDOW.end+'T00:00:00Z');
 const x=date=>58+(Date.parse(date+'T00:00:00Z')-start)/(end-start)*760;
 const ceiling=Math.ceil(rows.length/10)*10,y=count=>250-count/ceiling*205;
 const points=rows.map((r,i)=>`${x(r[0])},${y(i+1)}`).join(' ');
 const models=rows.filter(r=>r[6]==='model').length,peak=months.reduce((a,b)=>a.count>=b.count?a:b);
 const maxMonth=peak.count;
 return `<div class="ai-change-visual">
 <div class="ai-change-stats"><div><strong>${rows.length}<small> 次精选更新</small></strong><span>2025.10.07—2026.10.06</span></div><div><strong>${models}<small> 次模型更新</small></strong><span>${rows.length-models} 次工具 / 应用更新</span></div><div><strong>${peak.count}<small> 次集中在一个月</small></strong><span>${peak.key.replace('-','.')} · 本清单收录最多的月份</span></div></div>
 <div class="ai-change-chart-wrap"><svg class="ai-change-chart" viewBox="0 0 870 360" role="group" aria-label="近一年 ${rows.length} 个精选官方更新节点的累计折线图和每月数量，蓝色为模型，橙色为工具">
 <text x="58" y="24" class="ai-chart-axis-title">累计更新公告（条）</text>
 ${Array.from({length:ceiling/10+1},(_,i)=>i*10).map(n=>`<line x1="58" y1="${y(n)}" x2="818" y2="${y(n)}" class="ai-chart-grid"/><text x="44" y="${y(n)+4}" text-anchor="end">${n}</text>`).join('')}
 <polygon points="58,250 ${points} ${x(rows.at(-1)[0])},250" class="ai-chart-area"/>
 <polyline points="58,250 ${points}" class="ai-chart-line"/>
 ${rows.map((r,i)=>`<g role="button" tabindex="0" data-ai-change-node="${i}" aria-label="${r[0]} ${r[2]}，${r[6]==='model'?'模型':'工具'}更新" aria-pressed="${i===initial}"><title>${r[0]} · ${r[2]}</title><circle class="ai-chart-hit" cx="${x(r[0])}" cy="${y(i+1)}" r="7"/><circle class="ai-chart-dot ${r[6]==='tool'?'ai-chart-tool':''}" cx="${x(r[0])}" cy="${y(i+1)}" r="4.5"/></g>`).join('')}
 <text x="58" y="288" class="ai-chart-axis-title">每月精选数</text>
 ${months.map((m,i)=>{const cx=65+i*62;return `<g role="button" tabindex="0" data-ai-change-month="${m.key}" aria-label="查看 ${m.key}，收录 ${m.count} 次更新"><title>${m.key} · ${m.count} 次</title><rect class="ai-chart-month-hit" x="${cx-22}" y="288" width="44" height="69"/><rect class="ai-chart-month-bar" x="${cx-13}" y="${326-m.count/maxMonth*30}" width="26" height="${m.count/maxMonth*30}" rx="3"/><text x="${cx}" y="${321-m.count/maxMonth*30}" text-anchor="middle">${m.count}</text><text x="${cx}" y="345" text-anchor="middle">${m.key.slice(2).replace('-','.')}</text></g>`;}).join('')}
 ${months.map(m=>{const date=m.key==='2025-10'?AI_CHANGE_WINDOW.start:m.key+'-01';return `<line x1="${x(date)}" y1="246" x2="${x(date)}" y2="254" class="ai-chart-grid"/><text x="${x(date)}" y="268" text-anchor="middle">${m.key.slice(5)}月</text>`;}).join('')}
 </svg></div>
 <div class="ai-change-legend"><span><i></i>模型发布 / 版本更新</span><span><i class="ai-legend-tool"></i>工具发布 / 功能更新</span><span>点击圆点、月柱或下方目录查看</span></div>
 <p class="ai-change-chart-note">统计 ${AI_CHANGE_WINDOW.start}—${AI_CHANGE_WINDOW.end} 的 ${rows.length} 则精选公告，涵盖 OpenAI、Claude、Gemini、DeepSeek、Qwen、Kimi 与 Cursor；同一公告包含多个模型只计一次。折线为累计次数，不是能力分数或全行业总量；月柱只统计本清单，0 不代表该月没有更新。两端的 10 月均为部分月份。</p>
 <div class="ai-change-filters" role="group" aria-label="按月份查看更新"><button type="button" data-ai-change-month="all" aria-pressed="true">全部 ${rows.length}</button>${months.map(m=>`<button type="button" data-ai-change-month="${m.key}" aria-pressed="false">${m.key.replace('-','.')} <b>${m.count}</b></button>`).join('')}</div>
 <div id="ai-change-event-list" class="ai-change-event-list" role="group" aria-label="精选更新目录">${renderAIChangeEventList('all',initial)}</div>
 <div id="ai-change-selected" class="ai-change-selected" aria-live="polite">${renderAIChangeSelected(initial)}</div></div>`;
}
function renderAIChangeEventList(month,selected){
 const entries=AI_LANDSCAPE_EVIDENCE.map((r,i)=>({r,i})).filter(({r})=>month==='all'||r[0].startsWith(month));
 return entries.length?entries.map(({r,i})=>`<button type="button" data-ai-change-node="${i}" aria-pressed="${i===selected}"><time datetime="${r[0]}">${r[0].slice(2).replaceAll('-','.')}</time><span class="ai-change-kind ${r[6]==='tool'?'is-tool':''}">${r[6]==='tool'?'工具':'模型'}</span><b>${r[2]}</b></button>`).join(''):'<p class="ai-change-empty">本清单暂未收录这个月份的公告，可切换其他月份。这里的 0 不表示行业没有更新。</p>';
}
function renderAIChangeSelected(index){
 const row=AI_LANDSCAPE_EVIDENCE[index];
 const gap=index?Math.round((Date.parse(row[0])-Date.parse(AI_LANDSCAPE_EVIDENCE[index-1][0]))/86400000):null;
 return `<div><time datetime="${row[0]}">${row[0]} · ${row[6]==='tool'?'工具更新':'模型更新'}</time><span>${gap===null?'所选时间轴首个节点':gap===0?'与上一所选节点同一天':`距上一所选节点 ${gap} 天`}</span></div><h5>${row[2]}</h5><p>${row[3]}</p><p class="ai-change-impact"><strong>对使用者的影响：</strong>${row[4]}</p><a href="${row[5]}" target="_blank" rel="noopener noreferrer">查看官方发布依据 ↗</a>`;
}
function selectAIChangeMonth(month){
 const entries=AI_LANDSCAPE_EVIDENCE.map((r,i)=>({r,i})).filter(({r})=>month==='all'||r[0].startsWith(month));
 const selected=entries.length?entries[0].i:-1;
 document.querySelectorAll('[data-ai-change-month]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.aiChangeMonth===month)));
 document.getElementById('ai-change-event-list').innerHTML=renderAIChangeEventList(month,selected);
 document.getElementById('ai-change-selected').hidden=selected<0;
 if(selected>=0)selectAIChangeNode(selected);
 else document.querySelectorAll('[data-ai-change-node]').forEach(el=>el.setAttribute('aria-pressed','false'));
}
function selectAIChangeNode(index){
 if(!Number.isInteger(index)||!AI_LANDSCAPE_EVIDENCE[index])return;
 const panel=document.getElementById('ai-change-selected');
 panel.hidden=false;panel.innerHTML=renderAIChangeSelected(index);
 document.querySelectorAll('[data-ai-change-node]').forEach(el=>el.setAttribute('aria-pressed',String(Number(el.dataset.aiChangeNode)===index)));
}
function activateAIChangeTarget(target){
 const node=target.closest('[data-ai-change-node]'),month=target.closest('[data-ai-change-month]');
 if(node)selectAIChangeNode(Number(node.dataset.aiChangeNode));
 else if(month)selectAIChangeMonth(month.dataset.aiChangeMonth);
}
document.addEventListener('click',event=>activateAIChangeTarget(event.target));
document.addEventListener('keydown',event=>{if(event.target.closest('svg [role="button"]')&&(event.key==='Enter'||event.key===' ')){event.preventDefault();activateAIChangeTarget(event.target);}});
