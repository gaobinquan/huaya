const experiments=[
 {name:'紫甘蓝变色',grade:'小学',topic:'酸碱指示剂',desc:'一杯紫甘蓝汁，为什么能变出不同颜色？',
 question:'哪种液体能让紫甘蓝汁偏红？',choices:['白醋','清水','食用碱水'],answer:0,

 reason:'紫甘蓝中的花青素会随酸碱环境改变颜色。白醋呈酸性，所以加入白醋的那杯会偏红。',
 faq:[['为什么三杯的颜色不同？','花青素在不同酸碱环境中的结构会发生变化，对光的吸收也随之改变。'],['能用颜色读出准确的 pH 吗？','不能。指示剂浓度和光线也会影响颜色，画面只能帮助判断大致范围。']]},
 {name:'瓶子吹气球',grade:'初中',topic:'气体生成',desc:'没有人吹气，瓶口的气球怎么鼓起来了？',
 question:'白醋先用完时，继续增加小苏打会怎样？',choices:['气球一定变大','产气量不再增加','气球立即变瘪'],answer:1,

 reason:'小苏打与白醋反应会产生二氧化碳。白醋中的醋酸耗尽后，剩下的小苏打无法再与它反应。',
 faq:[['气泡里是什么？','这个反应产生的气体主要是二氧化碳。只看气泡外形无法辨认气体种类。'],['气球为什么会停止变大？','当反应不再产生足够的气体，内外压强与气球的弹力达到平衡，气球大小就会稳定。']]},
 {name:'水果电池',grade:'高中',topic:'原电池',desc:'一颗柠檬，也能让电压表有读数吗？',
 question:'用一片铜和一片锌测量，交换表笔后读数有什么变化？',choices:['电压变为零','数值翻倍','符号相反，绝对值相同'],answer:2,

 reason:'两种不同的金属电极和能导电的果汁构成原电池。电极上的氧化还原反应让化学能转化为电能。交换表笔会反转测量方向。',
 faq:[['柠檬扮演什么角色？','果汁含有可移动的离子，是电解质溶液。能量来自电极体系中的化学反应。'],['为什么实测电压可能不同？','电极材料、果汁成分和测量条件都会影响读数。电压的大小也不能直接代表电流大小。']]}
,...Array.from(extraByNumber.values()).sort((a,b)=>a.n-b.n)
].map((x,i)=>({...x,id:'HY-'+String(i+1).padStart(3,'0'),n:i+1}))
const $=sel=>document.querySelector(sel)
const main=$('main'),modal=$('dialog'),key='huaya.simulation.v2'
const icon=name=>'<i data-lucide="'+name+'"></i>'
const paint=()=>lucide.createIcons()
let mode='all'
let grade='全部',query='',logs={},temporary=false
try{
 const saved=JSON.parse(localStorage.getItem(key)||'{}')
 for(const e of experiments){
  const entry=saved?.[e.id]
  if(!Number.isFinite(entry?.time)||!Array.isArray(entry.runs))continue
  const runs=entry.runs.slice(0,6).filter(pair=>evaluateTrial(e.n,pair))
  const choice=Number.isInteger(entry.choice)&&e.choices[entry.choice]?entry.choice:null
  if(runs.length)logs[e.id]={time:entry.time,runs,choice}
 }
}catch{temporary=true}
function save(){
 try{localStorage.setItem(key,JSON.stringify(logs));temporary=false}catch{temporary=true}
}
const hint=()=>temporary?'浏览器存储不可用，记录仅在本页有效':'记录仅保存在当前浏览器，换设备不会同步'
let lastCard=''
function home(){
 const visited=Object.keys(logs).length
 main.innerHTML=`<section class="hero">
 <div class="eyebrow">趣味化学实验室</div>
 <h1>让好奇心<span>发芽</span></h1><p>动手试一试，观察每次变化。</p>
 <a class="primary" href="#${(experiments.find(e=>logs[e.id]?.choice!==e.answer)||experiments[0]).id}">${icon('flask-conical')}${visited?'继续探索':'开始探索'}</a></section>
 <div class="shelf"><h2>实验库</h2><a class="progressText" href="#records">${icon("notebook-pen")}已观察 ${visited} / ${experiments.length}</a></div>
 <section class="bar"><div class="filters">${['全部','小学','初中','高中'].map(g=>'<button>'+g+'</button>').join('')}</div>
 <select id="mode" aria-label="实验类型"><option value="all">全部类型</option><option value="sim">互动仿真</option><option value="view">现象观察</option></select>
 <label>${icon('search')}<input type="search" placeholder="搜索实验名称或编号" aria-label="搜索实验名称或编号"></label></section>
 <div class="librarySummary"><span role="status" id="resultCount"></span><span>仿真演示 · 请勿自行模仿</span></div><div class="grid"></div>`
 $('.grid').onclick=ev=>{
  const card=ev.target.closest('.card')
  if(card)lastCard=card.hash
 }
 $('#mode').value=mode
 $('#mode').onchange=ev=>{mode=ev.target.value;list()}
 $('input').value=query
 $('input').oninput=ev=>{query=ev.target.value;list()}
 for(const btn of document.querySelectorAll('.filters button'))btn.onclick=()=>{grade=btn.textContent;list()}
 list()
}
function list(){
 for(const btn of document.querySelectorAll('.filters button'))btn.setAttribute('aria-pressed',btn.textContent===grade)
 const found=experiments.filter(e=>(mode==='all'||(mode==='view')===Boolean(e.observe))&&(grade==='全部'||grade===e.grade)&&(e.name+e.topic+e.id).toLowerCase().includes(query.trim().toLowerCase()))
 $('#resultCount').textContent=found.length+' 项实验'
 $('.grid').innerHTML=found.map(e=>`<a class="card" href="#${e.id}">
 <div class="photo"><img src="${cover(e)}" alt=""><span class="duration">${e.observe?icon('eye')+' 现象观察':icon('flask-conical')+' 互动仿真'}</span></div>
 <div class="info"><div class="tags"><span class="grade g${['小学','初中','高中'].indexOf(e.grade)+1}">${e.grade}</span>${e.topic}<small>${logs[e.id]?'已观察':e.id}</small></div>
 <h3>${e.name}</h3><p>${e.desc}</p></div></a>`).join('')||'<section class="empty">未找到匹配实验<button class="primary" id="reset">清空筛选</button></section>'
 if($('#reset'))$('#reset').onclick=()=>{grade='全部';mode='all';query='';home()}
 paint()
}
function bindDropper(btn,apply){
 let start,ghost,hover
 function end(){
  ghost?.remove()
  hover?.classList.remove('hovering')
  start=ghost=hover=null
 }
 btn.onpointerdown=ev=>{
  if(ev.button!==0||!ev.isPrimary)return
  start=ev
  btn.setPointerCapture(ev.pointerId)
 }
 btn.onpointermove=ev=>{
  if(start?.pointerId!==ev.pointerId)return
  if(!ghost){
   if(Math.hypot(ev.clientX-start.clientX,ev.clientY-start.clientY)<6)return
   ghost=document.createElement('div')
   ghost.className='held'
   ghost.textContent=btn.textContent
   $('#lab').append(ghost)
  }
  ghost.style.left=ev.clientX+'px'
  ghost.style.top=ev.clientY+'px'
  hover?.classList.remove('hovering')
  hover=document.elementFromPoint(ev.clientX,ev.clientY)?.closest('[data-cup]')
  hover?.classList.add('hovering')
 }
 btn.onpointerup=ev=>{
  if(start?.pointerId!==ev.pointerId)return
  const cup=ghost&&document.elementFromPoint(ev.clientX,ev.clientY)?.closest('[data-cup]')
  if(ghost){
   const skip=e=>e.preventDefault()
   btn.addEventListener('click',skip,{once:true})
   setTimeout(()=>btn.removeEventListener('click',skip),350)
  }
  end()
  if(cup)apply(Number(btn.dataset.index),Number(cup.dataset.cup))
 }
 btn.onlostpointercapture=end
}
function setupLab(e){
 const n=e.n
 const group=(id,label,items)=>`<div class="control"><strong>${label}</strong><div role="group" aria-label="${label}">${items.map((v,i)=>`<button id="${id}${i}" data-field="${id}" data-index="${i}">${v}</button>`).join('')}</div></div>`
 const slider=(id,label,value)=>`<div class="control"><strong>${label}</strong><input type="range" aria-label="${label}" id="${id}" min="1" max="5" value="${value}"><output for="${id}">${value} 格</output></div>`
 const controls=[
 group('tool','滴管',reagents)+group('target','烧杯',['A 杯','B 杯','C 杯']),
 slider('vinegar','白醋',3)+slider('soda','小苏打',2),
 group('left','红表笔',metals)+group('right','黑表笔',metals)+'<button id="swap">'+icon('arrow-left-right')+'对调表笔</button>'
 ]
 const intro=['拖动试剂到烧杯，或点选后按「滴加试剂」。','调整两种材料的量，比较气球大小。','选好两端的电极，再接通电压表。'][n-1]
 const limits=['每次滴加都从新鲜的紫甘蓝汁开始，颜色为示意。','两种材料各 1 格恰好配对反应。格数表示相对量，不代表克数或体积。','理想化示例。铜锌组合的电压取 0.85 V，实测值会随条件变化。'][n-1]
 $('#lab').innerHTML=`<div id="scene"></div>
 <div id="outcome" aria-live="polite"></div>
 <div class="tools">${controls[n-1]}</div>
 <div class="actions"><button class="primary" id="run">${icon(['pipette','flask-conical','zap'][n-1])}${['滴加试剂','混合反应','接通测量'][n-1]}</button><button id="restart">${icon('rotate-ccw')}重置器材</button></div>
 <p class="note">${icon('info')}${limits}</p>
 <div id="trials"></div>`
 let state
 function init(){
  state={tool:0,target:0,cups:Array(3).fill('#8e45c2'),vinegar:3,soda:2,left:0,right:1}
  if(n===2){$('#vinegar').value=3;$('#soda').value=2}
  draw()
 }
 function draw(trial){
  const visual={...state,drop:Boolean(trial),gas:trial?.gas||0,reacted:Boolean(trial),
   connected:Boolean(trial),left:metals[state.left],right:metals[state.right],value:trial?.value||'--'}
  $('#scene').innerHTML=benchSVG(n,visual)
  document.querySelectorAll('[data-field]').forEach(btn=>btn.setAttribute('aria-pressed',state[btn.dataset.field]===Number(btn.dataset.index)))
  document.querySelectorAll('.tools output').forEach(out=>out.textContent=state[out.getAttribute('for')]+' 格')
  $('#outcome').textContent=trial?trial.label+' → '+trial.result+(trial.note?'。'+trial.note:''):intro
 }
 $('#scene').onclick=event=>{
  const cup=event.target.closest('[data-cup]')
  if(cup){state.target=Number(cup.dataset.cup);draw()}
 }
 if(n===1){
  $('#scene').onkeydown=ev=>{
   const cup=ev.target.closest('[data-cup]')
   if(!cup||!['Enter',' '].includes(ev.key))return
   ev.preventDefault()
   state.target=Number(cup.dataset.cup)
   draw()
   $('#scene [data-cup="'+state.target+'"]').focus({preventScroll:true})
  }
  document.querySelectorAll('[data-field="tool"]').forEach(btn=>bindDropper(btn,(tool,target)=>{
   state.tool=tool
   state.target=target
   $('#run').click()
  }))
 }
 $('.tools').onclick=event=>{
  if(event.defaultPrevented)return
  const btn=event.target.closest('button')
  if(!btn)return
  if(btn.id==='swap'){
   state.reversed=!state.reversed
   const red=state.left
   state.left=state.right
   state.right=red
  }
  else state[btn.dataset.field]=Number(btn.dataset.index)
  draw()
 }
 $('.tools').oninput=event=>{state[event.target.id]=Number(event.target.value);draw()}
 $('#run').onclick=()=>{
  const pair=[[state.target,state.tool],[state.vinegar,state.soda],[state.left,state.right]][n-1]
  const trial=evaluateTrial(n,pair)
  if(n===1)state.cups[state.target]=trial.color
  draw(trial)
  recordTrial(e,pair)
 }
 $('#restart').onclick=init
 init();historyPanel(e)
}
function historyPanel(e){
 const runs=logs[e.id]?.runs||[]
 $('#trials').innerHTML=runs.length?compareRuns(e,runs)+`<h3>实验记录 <small>最近 6 次</small></h3>`+runs.map(pair=>{
  const t=evaluateTrial(e.n,pair)
  return `<div class="trial"><span>${t.label}</span><b>${t.result}</b></div>`
 }).join(''):''
}
function detail(e){
 main.innerHTML=`<a class="back" href="#home">返回实验库</a>
 <div class="layout"><article><div class="tags"><span class="grade g${['小学','初中','高中'].indexOf(e.grade)+1}">${e.grade}</span>${e.topic} · ${e.id}</div>
 <h1>${e.name}</h1><p>${e.desc}</p>
 <div id="lab"></div></article>
 <aside><section class="panel"><h2>${icon('notebook-pen')}观察挑战</h2><p>${e.question}</p><div id="quiz"></div></section>
 <section class="panel"><h2>常见问题</h2>${e.faq.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</section>
 <a class="next" href="#${experiments[e.n%experiments.length].id}">下一个实验 · ${experiments[e.n%experiments.length].name}</a></aside></div>`
 if(e.n<=3)setupLab(e)
 else setupActivity(e)
 quiz(e)
}
function quiz(e){
 if(!logs[e.id]){
  $('#quiz').innerHTML='<div class="locked">'+icon('flask-conical')+'先完成一次观察，再来答题。</div>'
  return
 }
 const picked=logs[e.id]?.choice
 const ok=picked===e.answer
 $('#quiz').innerHTML=e.choices.map((c,i)=>`<button class="option ${picked===i?(ok?'right':'wrong'):''}" aria-pressed="${picked===i}">${c}${picked===i?icon(ok?'check':'x'):''}</button>`).join('')+
 `<div aria-live="polite" class="feedback">${picked==null?'':ok?'答对了！'+e.reason:'再调整选项，比较记录后重试。'}</div><small>${hint()}</small>`
 document.querySelectorAll('.option').forEach((b,i)=>b.onclick=()=>{
 logs[e.id]={...logs[e.id],choice:i,time:Date.now()};save();quiz(e);paint()
 document.querySelectorAll('.option')[i].focus({preventScroll:true})
 })
}
function latest(e){
 const t=evaluateTrial(e.n,logs[e.id].runs[0])
 return t.label+' → '+t.result
}
function records(){
 const items=experiments.filter(e=>logs[e.id]).sort((a,b)=>logs[b.id].time-logs[a.id].time)
 main.innerHTML=`<div class="bar"><h1>我的观察</h1>${items.length?'<button id="clear">清空记录</button>':''}</div><p>${hint()}</p>`+
 (items.map(e=>`<a class="record panel" href="#${e.id}"><img src="${cover(e)}" alt=""><div><small>${new Date(logs[e.id].time).toLocaleString('zh-CN')}</small><h3>${e.name}</h3><p>${latest(e)}</p><small>${logs[e.id].choice==null?'待答题':(logs[e.id].choice===e.answer?'答对了':'待复习')+' · '+e.choices[logs[e.id].choice]}</small></div>${icon('chevron-right')}</a>`).join('')||'<div class="empty">还没有观察记录，进行一次实验后就会出现在这里。<a class="primary" href="#home">去实验库</a></div>')
 if($('#clear'))$('#clear').onclick=()=>{
 dialog('清空记录','<p>本机的实验记录和观察答案将被删除，图鉴保留。</p><button class="primary" id="confirm">确认清空</button>')
 $('#confirm').onclick=()=>{
  try{localStorage.removeItem(key)}
  catch{modal.querySelector('p').textContent='清空失败，请检查浏览器存储权限。';return}
  logs={};modal.close();render()
 }
 }
}
function dialog(title,html){
 modal.innerHTML=`<button aria-label="关闭" class="close">${icon('x')}</button><h2 id="modalTitle">${title}</h2>${html}`
 $('.close').onclick=()=>modal.close()
 paint();modal.showModal();modal.scrollTop=0
}
function showCards(){
 const base='https://gaobinquan.github.io/huaya/'
 const code=qrcode(0,'M')
 code.addData(base)
 code.make()
 dialog('实验卡',`<div class="entry"><div id="homeCode">${code.createSvgTag(6,24)}</div>
 <div><strong>扫码进入化芽实验室</strong><p>无需安装，打开网页就能做实验。</p>
 <a class="saveCode" download="化芽-入口二维码.png" href="entry.png">${icon('download')}保存首页二维码</a></div></div>
 <p class="cardTips">下方每张卡都可单独扫码，直接进入对应实验。</p>
 <button class="primary" onclick="window.print()">${icon('printer')}打印全部实验卡</button><div class="codes">${experiments.map(e=>{
 const qr=qrcode(0,'M');qr.addData(base+'#'+e.id);qr.make()
 return `<a href="#${e.id}" onclick="modal.close()"><img src="${cover(e)}" alt=""><b>${e.name}</b><small>${e.id} · ${e.observe?"现象观察":"互动仿真"}</small><span>${e.question}</span>${qr.createSvgTag(4,16).replace('<svg','<svg class="qr"')}</a>`
 }).join('')}</div>`)
}
function render(){
 const id=location.hash.slice(1)
 if(modal.open)modal.close()
 document.querySelectorAll('nav a').forEach((a,i)=>a.classList.toggle('active',i===(id==='records'?1:id==='deck'?2:0)))
 const e=experiments.find(e=>e.id===id)
 document.title=(e?.name||(id==='records'?'我的观察':id==='deck'?'抽卡':'趣味化学实验室'))+' · 化芽'
 if(!id||id==='home')home()
 else if(id==='deck')deckPage()
 else if(e)detail(e)
 else if(id==='records')records()
 else main.innerHTML='<section class="empty">未找到此实验<a class="primary" href="#home">返回实验库</a></section>'
 paint()
 if((id==='home'||!id)&&lastCard){
  const link=document.querySelector('.card[href="'+lastCard+'"]')
  lastCard=''
  if(link){link.focus({preventScroll:true});link.scrollIntoView({block:'center'});return}
 }
 window.scrollTo(0,0)
}
window.addEventListener('hashchange',render)
render()
window.addEventListener('beforeprint',()=>{
 const codes=$('dialog[open] .codes')
 if(!codes||$('#paper'))return
 const paper=codes.cloneNode(true)
 paper.id='paper'
 document.body.append(paper)
})
window.addEventListener('afterprint',()=>$('#paper')?.remove())
