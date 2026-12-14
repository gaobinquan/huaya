const deckKey='huaya.deck.v1'
const deckCounts={}
let deckTemporary=false,deckLoaded=false
function loadDeck(){
 if(deckLoaded)return
 deckLoaded=true
 try{
  const saved=JSON.parse(localStorage.getItem(deckKey)||'{}')
  for(const {id} of experiments){
   const count=saved?.[id]
   if(Number.isSafeInteger(count)&&count>0)deckCounts[id]=count
  }
 }catch{deckTemporary=true}
}

function deckPage(){
 loadDeck()
 main.innerHTML=`<section class="deck">
 <div class="deck-stage">
  <h1>实验图卡</h1><p>免费随机抽取，不限次数，可能重复。</p>
  <div class="deck-result" role="status" aria-atomic="true">
   <div class="deck-back">${icon('atom')}化芽 · 实验图卡</div>
  </div>
  <button class="primary" id="draw">${icon('shuffle')}<span>抽一张</span></button>
 </div>
 <section class="deck-book"><h2>我的图鉴 <small></small></h2>
 <div class="deck-album"></div><small class="deck-note"></small></section>
 </section>`

 function album(){
  const owned=experiments.filter(e=>deckCounts[e.id])
  $('.deck-book h2 small').textContent=`已收集 ${owned.length} / ${experiments.length} 种`
  $('.deck-album').innerHTML=experiments.map(e=>deckCounts[e.id]?
   `<a href="#${e.id}"><img src="${cover(e)}" alt=""><b>${e.name}</b><small>×${deckCounts[e.id]}</small>${icon('chevron-right')}</a>`:
   `<div>${icon('image')}<span>${e.id} · 尚未收集</span></div>`).join('')
  $('.deck-note').textContent=deckTemporary?'无法保存，图鉴仅在本页有效':'图鉴保存在当前浏览器。点击已收集的图卡进入实验。'
  paint()
 }

 $('#draw').onclick=()=>{
  const e=experiments[Math.floor(Math.random()*experiments.length)]
  const count=(deckCounts[e.id]||0)+1
  deckCounts[e.id]=count
  try{localStorage.setItem(deckKey,JSON.stringify(deckCounts));deckTemporary=false}
  catch{deckTemporary=true}
  $('.deck-result').innerHTML=`<a class="deck-face" href="#${e.id}">
   <img src="${cover(e)}" alt="">
   <small>${count===1?'首次收集':'重复 · 第 '+count+' 张'} · ${e.id}</small>
   <strong>${e.name}</strong><span>进入实验 ${icon('arrow-right')}</span></a>`
  $('#draw span').textContent='再抽一张'
  album()
 }
 album()
}
