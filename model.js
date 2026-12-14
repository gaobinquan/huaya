// 只存离散的实验条件。再次打开时以同一模型重建结果。
const reagents=['白醋','清水','食用碱水']
const metals=['铜','锌']
function evaluateTrial(n,pair){
 if(!Array.isArray(pair)||pair.length<2||pair.length>122||!pair.every(Number.isInteger))return null
 const [a,b,...points]=pair
 if(points.length){
  if(n<=3||!extraByNumber.get(n)?.sketch||points.some(p=>p<0||p>160319||p%1000>319))return null
 }
 if(n===1&&pair.every(i=>i>=0&&i<=2)){
  return {label:'ABC'[a]+' 杯 · '+reagents[b],color:['#eb3977','#8e45c2','#059c91'][b],
    result:['粉红色','紫色不变','青绿色'][b]}
 }
 if(n===2&&pair.every(i=>i>=1&&i<=5)){
  // 两侧各 1 格表示可以恰好相互反应的量，非等体积或等质量。
  const gas=Math.min(a,b)
  return {label:'白醋 '+a+' 格 · 小苏打 '+b+' 格',gas,result:'产气量 '+gas+' 格',
   note:a===b?'两者恰好反应完。':(a<b?'白醋':'小苏打')+'先用完了，另一种还有剩余。'}
 }
 if(n===3&&pair.every(i=>i===0||i===1)){
  const value=((b-a)*0.85).toFixed(2)
  return {label:'红接'+metals[a]+' · 黑接'+metals[b],value,result:value+' V',
   note:a===b?'相同电极在相同条件下，理想电势差为零。':a?'红表笔接到了负极，读数为负。':'红表笔接到了正极，读数为正。'}
 }
 if(n>3&&[a,b].every(i=>i>=0&&i<=2)){
  const e=extraByNumber.get(n)
  if(e)return {...e.simulate(a,b,points.length?points:null),label:(points.length?'手绘':e.axes[0][a+1])+' · '+e.axes[1][b+1]}
 }
 return null
}
if(typeof module!=='undefined')module.exports={evaluateTrial}
