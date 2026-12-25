const TRAINING_QUIZZES = {
  pitfalls: {
    title: '先判断，再使用：5 道易错题',
    intro: '先说出你的选择与理由，再点击题卡揭晓答案。',
    questions: [
      {title:'AI 写得具体，就能直接使用吗？',text:'AI 生成的活动介绍写道：“活动场地可容纳 500 人，所有报名者均可免费停车。”你提供的资料里没有这些信息。最合适的处理是？',options:['数字具体，显得专业，直接使用','改成“场地宽敞、停车便利”后发布','标记待核实，回查可靠来源；无法确认则删除','再问一次 AI，只要两次一致就使用'],answer:2,explanation:'表达流畅、重复回答都不能证明事实成立。模糊化改写也不能代替核实。'},
      {title:'给 AI 发资料，就是训练了专属模型吗？',text:'你在一次对话中上传了团队公开介绍，AI 随后能根据资料回答问题。这说明什么？',options:['已经训练出了团队专属大模型','AI 可以利用当前对话中的资料，但不代表完成了模型训练或永久记忆','以后所有用户都能问到这份资料','团队信息变化后，AI 会自动更新'],answer:1,explanation:'课堂里的“喂养”主要指提供背景、资料和示例。它不等于训练模型，也不能保证跨对话记忆或自动更新。'},
      {title:'AI 画得逼真，就能当作活动实景吗？',text:'为了让活动视频更好看，你用 AI 生成了一个实际上并不存在的豪华会场。应该怎样使用？',options:['作为会场现状，放在开场','配上“实景展示”，增强可信度','写上“AI 生成”，就可以宣称会场已经准备好','如确需使用，明确作为创意或愿景示意，不用于证明真实场地条件'],answer:3,explanation:'AI 标识不能纠正错误的事实表达。真实设施、准备进度等信息，需要可靠资料或实拍支撑。'},
      {title:'提示词越长，效果就越好吗？',text:'你希望 AI 写一条 30 秒活动短视频脚本，哪种提问方式更合适？',options:['尽量写长，重复强调“专业、高级、有吸引力”','只说“你是顶级文案专家”，其他让 AI 自己判断','说明受众、提供已核实资料，明确时长、用途和限制','一次要求输出脚本、合同、投资分析和全年活动方案'],answer:2,explanation:'关键是任务清楚、资料充分、要求一致，不是字数越多越好。'},
      {title:'AI 做出的小工具能打开，就算完成了吗？',text:'你让 AI 做了一个活动报名页面，页面能打开、样式也不错。下一步最应该做什么？',options:['立即发布，现场出了问题再处理','截一张图确认效果即可','用模拟数据走通填写、校验、提交和结果查看，并检查手机端及数据处理方式','再让 AI 口头保证“没有问题”'],answer:2,explanation:'看起来正常不代表功能可用。需要实际验证完整流程，尤其是提交是否成功、信息保存在哪里、谁能查看。'}
    ]
  },
  modes: {
    title:'换成你的工作，该选哪种模式？',
    intro:'5 道场景题 · 判断当前这一步。同一个任务可以先后使用不同模式。',
    questions:[
      {title:'听不懂的专业术语',text:'你第一次接触视频制作，不清楚“分镜”与“脚本”有什么区别，希望 AI 用一个简单例子解释。当前最适合把 AI 当作哪种角色？',answer:0,explanation:'你需要学习一个已有的通用概念，可以先向 AI 提问，再通过追问理解。'},
      {title:'把现有稿子说得更自然',text:'你已有一份事实核实完毕的活动口播稿，内容和顺序都确定了，现在希望 AI 在不改变事实的前提下，把语气改得更自然、更适合口播。当前最适合把 AI 当作哪种角色？',answer:1,explanation:'核心内容和方向已经确定，AI 负责加工表达，你负责检查是否改丢信息。'},
      {title:'为活动寻找创意方向',text:'你想为即将举行的产品发布会制作一条 AI 创意短片，但还没有确定主题，希望与 AI 一起提出三个方向、比较优缺点，再试做一个。当前最适合把 AI 当作哪种角色？',answer:2,explanation:'这里没有预先确定的最佳方案，需要共同探索、比较和验证。“共创”不意味着双方没有任何知识，而是具体方案尚未确定。'},
      {title:'AI 不知道你的团队情况',text:'你希望 AI 帮忙整理活动介绍，但它不了解活动的预算、场地和人员信息。你手里有已审核、允许公开的资料，准备先提供给它，并要求严格依据资料回答。当前最适合把 AI 当作哪种角色？',answer:3,explanation:'你掌握具体业务资料，AI 缺少这些背景，应先补充可靠信息，再开展任务。'},
      {title:'已经提供资料，下一步还算“喂养”吗？',text:'你已把活动资料交给 AI，并核对过它的理解。现在你给出一份确定好的介绍稿，要求保留三个核心卖点，将其压缩成适合 30 秒口播的版本。当前这一步最适合把 AI 当作哪种角色？',answer:1,explanation:'前一步提供资料属于“喂养”，当前压缩已确定的文稿属于“润色”。模式随任务阶段变化。'}
    ]
  }
};
const trainingQuizState = {};
function quizEscape(text) {
  return String(text).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}
function quizCardMarkup(id) {
  const data=TRAINING_QUIZZES[id], state=trainingQuizState[id];
  if(state.index===data.questions.length) return '<span class="quiz-progress">本组完成</span><span class="quiz-question-title">你已完成 '+data.questions.length+' 道题的讨论</span><span class="quiz-question-text">把判断方法带回实际工作，再遇到类似场景时试着用一用。</span><span class="quiz-action">点击重新答题 ↻</span>';
  const q=data.questions[state.index], options=q.options||['老师','助理','伙伴','娃'];
  return `<span class="quiz-progress">第 ${state.index+1} / ${data.questions.length} 题 · 四选一</span>
    <span class="quiz-question-title">${quizEscape(q.title)}</span>
    <span class="quiz-question-text">${quizEscape(q.text)}</span>
    <span class="quiz-options">${options.map((option,i)=>`<span class="quiz-option ${state.revealed&&i===q.answer?'quiz-correct':''}"><b>${'ABCD'[i]}</b><span>${quizEscape(option)}${state.revealed&&i===q.answer?' <strong>✓ 正确答案</strong>':''}</span></span>`).join('')}</span>
    ${state.revealed?`<span class="quiz-answer"><strong>答案：${'ABCD'[q.answer]}．${quizEscape(options[q.answer])}</strong><span>${quizEscape(q.explanation)}</span></span>`:''}
    <span class="quiz-action">${state.revealed?(state.index===data.questions.length-1?'再次点击，完成本组练习 ✓':'再次点击，进入下一题 →'):'点击题卡，查看答案 ↓'}</span>`;
}
function renderTrainingQuiz(id) {
  trainingQuizState[id] ||= {index:0,revealed:false};
  const data=TRAINING_QUIZZES[id];
  return `<section class="training-quiz" aria-labelledby="quiz-heading-${id}"><span class="eyebrow">CLASSROOM / 互动练习</span><h3 id="quiz-heading-${id}">${data.title}</h3><p class="quiz-intro">${data.intro} 点击任一选项也会揭晓答案，不记录分数。</p><button type="button" class="quiz-card" data-training-quiz="${id}">${quizCardMarkup(id)}</button><p class="quiz-live sr-quiz-only" role="status" aria-live="polite"></p><p class="quiz-keyboard-tip">也可用 Tab 聚焦题卡，按 Enter 或空格操作。</p></section>`;
}
document.addEventListener('click',event=>{
  const button=event.target.closest('[data-training-quiz]');
  if(!button) return;
  const id=button.dataset.trainingQuiz, state=trainingQuizState[id], data=TRAINING_QUIZZES[id];
  if(state.index===data.questions.length) {state.index=0;state.revealed=false;}
  else if(state.revealed) {state.index++;state.revealed=false;}
  else state.revealed=true;
  button.innerHTML=quizCardMarkup(id);
  const live=button.parentElement.querySelector('.quiz-live');
  live.textContent=state.index===data.questions.length?'本组完成，点击重新答题':state.revealed?'答案：'+ 'ABCD'[data.questions[state.index].answer]+'。'+data.questions[state.index].explanation:'第 '+(state.index+1)+' 题：'+data.questions[state.index].title;
  // Returning to a new question keeps its beginning clear of the sticky navigation.
  if(!state.revealed) {
    button.focus({preventScroll:true});
    button.scrollIntoView({block:'start',behavior:'instant'});
  }
});
