const extraByNumber=new Map([ ...motionSet(), ...aquaSet(), ...lightSet(), ...phenomenaSet() ].map(e=>[e.n,e]))
const palette=['#e2f6ef','#e8f0ff','#f9efdd','#f5eaf5','#e3f3f7']
function illustration(e,body){
 const tone=palette[e.n%palette.length]
 return `<svg class="bench-art" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 330" role="img" aria-label="${e.name}现象示意" font-family="Microsoft YaHei, sans-serif" stroke="none" stroke-width="1" fill="#153e40">
 <defs><linearGradient id="studio"><stop stop-color="${tone}"/><stop offset=".52" stop-color="#f6fffc"/><stop offset="1" stop-color="${tone}"/></linearGradient></defs>
 <rect width="720" height="330" fill="url(#studio)"/><path d="M80 0H220L106 220H0ZM240 0H272L156 220H124Z" fill="#ffffff66"/>
 <path d="M0 220H720V330H0Z" fill="#2c897c18"/><path d="M0 220H720" stroke="#fff" stroke-width="3"/>
 ${body}</svg>`
}
const coverImages=new Map()
function cover(e){
 if(e.n<=3)return 'media/'+e.n+'.webp'
 if(!coverImages.has(e.n)){
  const svg=illustration(e,e.simulate(2,2).svg)
  coverImages.set(e.n,'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg))
 }
 return coverImages.get(e.n)
}
function setupActivity(e){
 const controls=e.axes.map(([title,...values],row)=>`<div class="control"><strong>${title}</strong><div role="group" aria-label="${title}">${values.map((v,i)=>`<button id="axis${row}${i}" data-row="${row}" data-value="${i}">${v}</button>`).join('')}</div></div>`).join('')
 $('#lab').innerHTML=`<div id="scene"></div><div id="outcome" aria-live="polite"></div>
 <div class="tools">${controls}</div>
 ${e.sketch?'<button id="sketch">手绘图案</button><div id="drawpad"></div>':''}
 <div class="actions"><button class="primary" id="run">${icon(e.observe?'scan-eye':'flask-conical')}${e.action}</button><button id="restart">${icon('rotate-ccw')}重置</button></div>
 <p class="note">${icon('info')}${e.observe?'仅观察示意图，请勿模仿。':''}${e.tip}</p>
 <div id="trials"></div>`
 let values=[0,0],points=[]
 if(e.sketch)$('#sketch').onclick=()=>{
  points=[]
  $('#drawpad').innerHTML='<small>在框内画图，选择进度后查看纸面。图案随记录保存在本机。</small><svg id="ink" viewBox="0 0 320 160"></svg><button id="clearInk">清除笔迹</button>'
  const ink=$('#ink')
  function add(ev,start){
   if(!ev.isPrimary||(!start&&!ink.hasPointerCapture(ev.pointerId)))return
   if(start)ink.setPointerCapture(ev.pointerId)
   const pt=new DOMPoint(ev.clientX,ev.clientY).matrixTransform(ink.getScreenCTM().inverse())
   const x=Math.min(319,Math.max(1,Math.round(pt.x)))
   const y=Math.min(159,Math.max(1,Math.round(pt.y)))
   const last=points[points.length-1]
   if(!start&&last&&Math.hypot(x-last%1000,y-Math.floor(last/1000))<5)return
   if(points.length>=119){$('#drawpad small').textContent='画板已满，可查看纸面或清除笔迹重画。';return}
   if(start&&last)points.push(0)
   points.push(y*1000+x)
   ink.innerHTML='<g transform="translate(160 80)">'+inkPath(points,'#006d61')+'</g>'
  }
  ink.onpointerdown=ev=>add(ev,true)
  ink.onpointermove=ev=>add(ev,false)
  ink.onlostpointercapture=()=>preview()
  $('#clearInk').onclick=()=>$('#sketch').click()
  preview()
 }
 function preview(record=false){
  document.querySelectorAll('.tools button').forEach(b=>b.setAttribute('aria-pressed',values[b.dataset.row]===Number(b.dataset.value)&&!(points.length&&b.dataset.row==="0")))
  const pair=values.concat(points)
  const trial=evaluateTrial(e.n,pair)
  $('#scene').innerHTML=illustration(e,trial.svg)
  $('#scene svg').setAttribute('aria-description',trial.result)
  $('#outcome').textContent=record?trial.result:'预览 · '+trial.label+'，点击「'+e.action+'」记录结果。'
  if(record)recordTrial(e,pair)
 }
 $('.tools').onclick=ev=>{
  const btn=ev.target.closest('button')
  if(e.sketch&&btn?.dataset.row==='0'){points=[];$('#drawpad').innerHTML=''}
  if(btn){values[btn.dataset.row]=Number(btn.dataset.value);preview()}
 }
 $('#run').onclick=()=>preview(true)
 $('#restart').onclick=()=>{values=[0,0];points=[];if(e.sketch)$('#drawpad').innerHTML='';preview()}
 preview()
 historyPanel(e)
}
function recordTrial(e,pair){
 const old=logs[e.id]
 logs[e.id]={choice:old?.choice??null,time:Date.now(),runs:[pair,...(old?.runs||[])].slice(0,6)}
 save();historyPanel(e);quiz(e);paint()
}
function inkPath(points,color){
 let start=true,d=''
 for(const point of points){
  if(!point){start=true;continue}
  d+=(start?'M':'L')+(point%1000-160)+' '+(Math.floor(point/1000)-80)+(start?'l0.1 0':'')
  start=false
 }
 return `<path d="${d}" fill="none" stroke="${color}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`
}
function compareRuns(e,runs){
 if(e.n<=3||runs.length<2)return ''
 return '<details class="compare" open><summary>最近两次对比</summary><div>'+runs.slice(0,2).reverse().map((pair,i)=>{
  const t=evaluateTrial(e.n,pair)
  return `<figure><img src="data:image/svg+xml;charset=utf-8,${encodeURIComponent(illustration(e,t.svg))}" alt="${t.result}"><figcaption>${i?'本次':'上次'} · ${t.label}</figcaption></figure>`
 }).join('')+'</div></details>'
}
