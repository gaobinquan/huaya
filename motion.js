function motionSet(){
 const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
 const text=(x,y,t,c='#13424a')=>`<text x="${x}" y="${y}" font-size="24" text-anchor="middle" font-weight="600" fill="${c}">${t}</text>`
 const dot=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
 const glass=(inner,w=180)=>`<defs>
 <linearGradient id="glass"><stop stop-color="#377c92" stop-opacity=".38"/><stop offset=".1" stop-color="white" stop-opacity=".75"/><stop offset=".28" stop-color="white" stop-opacity=".04"/><stop offset=".8" stop-color="#128196" stop-opacity=".08"/><stop offset="1" stop-color="#104953" stop-opacity=".44"/></linearGradient>
 <radialGradient id="bubble" cx="35%" cy="26%" r="75%"><stop stop-color="white"/><stop offset=".36" stop-color="#9ceaf6"/><stop offset="1" stop-color="#2587bd"/></radialGradient></defs>
 <ellipse cx="375" cy="292" rx="${w*.8}" ry="15" fill="#467a80" opacity=".22"/>
 <g transform="translate(${360-w/2} 0)">${inner}
 <rect y="34" width="${w}" height="258" rx="15" fill="url(#glass)" stroke="#568a92" stroke-width="3"/>
 <ellipse cx="${w/2}" cy="38" rx="${w/2+4}" ry="9" fill="#ffffff77" stroke="#65929b" stroke-width="3"/>
 <path d="M12 60v200" stroke="white" stroke-width="5" opacity=".6"/>
 ${repeat(9,i=>`<path d="M${w-6} ${77+22*i}h-${i%2?14:24}" stroke="#fff" stroke-width="3"/>`)}</g>`
 const water=(y,h,c,w=180)=>`<rect x="3" y="${y}" width="${w-6}" height="${h}" rx="6" fill="${c}"/><ellipse cx="${w/2}" cy="${y}" rx="${w/2-3}" ry="7" fill="${c}"/><ellipse cx="${w/2}" cy="${y}" rx="${w/2-3}" ry="7" fill="#ffffff44"/>`
 function drops(a,b,eruption){
  const amount=eruption?b+1:1
  const y=[235,142,67][a]
  const shade=eruption?'#e74b42':['#078db4','#9455c4','#ca3051'][b]
  return glass(water(56,220,'#f8d06f88')+water(248,39,shade)+repeat(5*amount,i=>{
   const x=24+i*47%132,dy=235-((235-y)*(1-(i%5)*.17))
   return `<g>${dot(x,dy,8+i%4,shade)}${dot(x-3,dy-3,2,'#ffffff99')}${a?dot(x+3,dy-11,6,'url(#bubble)'):''}</g>`
  }))+text(156,120,'油层')+text(156,270,'水层')+text(566,166,['底部','上移','接近液面'][a])
 }
 return [
 {n:4,name:'纸炮',grade:'小学',topic:'声波传播',desc:'短促的声音如何传到不同位置？',observe:true,
 axes:[['时间','起始','稍后','更晚'],['观察点','近处','中间','远处']],action:'追踪声波',tip:'仅用抽象波纹表示一次声音的传播，不提供实物操作。',
 simulate(a,b){
  const r=125+140*a,x=225+140*b
  return {result:['还未到达','波前到达','波前已过'][Math.sign(a-b)+1],
  svg:`<rect width="720" height="330" fill="#133552"/>${repeat(4,i=>`<circle cx="100" cy="165" r="${r-i*18}" stroke="#5ce2e0" stroke-width="${7-i}" opacity="${1-.22*i}" fill="none"/>`)}${dot(100,165,12,'#fff')}${dot(x,165,14,'#ffca66')}${text(x,116,'观察点','#fff')}${text(105,216,'声源','#fff')}`}
 },question:'同一个声音最先到达哪个观察点？',choices:['最近的点','最远的点','同时到达'],answer:0,reason:'在相同介质和条件下，传播距离越短，所需时间越少。',faq:[['波纹是空气的轨迹吗？','波纹表示声波传播，空气主要在原处附近振动。'],['图上的距离能测量吗？','图中没有实际比例尺，只比较先后。']]},
 {n:21,name:'大象牙膏',grade:'初中',topic:'泡沫结构',desc:'放大一团泡沫，看看里面藏着什么。',observe:true,
 axes:[['画面','开始','膨起','堆积'],['视角','全景','局部','放大']],action:'观察泡沫',tip:'只比较泡沫结构和外观，不演示制备过程。',
 simulate(a,b){
  const h=42+83*a
  return {result:['薄层','泡层升高','泡沫堆积'][a]+' · '+['整体','气泡群','单个气泡'][b],
  svg:glass(water(262,25,'#1c8bc4',150)+repeat(h*2,i=>dot(12+(i*39%127),256-i*.49,5+i%7,'url(#bubble)')),150)+dot(569,151,97,'#307797')+repeat([53,14,1][b],i=>dot(569+Math.cos(i*2.4)*Math.sqrt(i)*[11,19,0][b],151+Math.sin(i*2.4)*Math.sqrt(i)*[11,19,0][b],[13,26,89][b],'url(#bubble)'))+text(569,284,'结构示意')+text(136,185,'泡沫层')}
 },question:'泡沫体积变大，主要是什么被液膜包住了？',choices:['小石子','气体','金属片'],answer:1,reason:'大量气体被薄薄的液膜包住，形成占据较大体积的泡沫。',faq:[['为什么看起来发白？','大量气泡表面会散射光线。'],['放大时气泡真的变大了吗？','只是显示比例变了。']]},
 {n:25,name:'火山熔岩灯',grade:'小学',topic:'浮力变化',desc:'让气泡附着到彩色水滴上，观察它能升多高。',observe:false,
 axes:[['附着量','没有','少量','较多'],['水滴','蓝色','紫色','红色']],action:'释放水滴',tip:'固定水滴大小，比较气泡对水滴运动的影响。颜色仅作标记。',
 simulate(a,b){return {result:['蓝','紫','红'][b]+'色水滴'+['留在底部','升到中部','升到上部'][a],svg:drops(a,b,false)}},
 question:'改变哪个条件会使模型中的水滴上浮？',choices:['增大气泡附着量','换一种颜色','改变观察角度'],answer:0,reason:'气泡附着后，气泡和水滴整体的平均密度可以低于周围的油。',faq:[['水滴为什么又会下落？','气泡脱离后，水滴的密度比油大，会重新下沉。'],['真是熔岩吗？','名称形容流动的外观，画面里是水滴。']]},
 {n:27,name:'三色鸡尾酒',grade:'高中',topic:'分层与分配',desc:'沿液面向下观察，找出相邻两层的边界。',observe:true,
 axes:[['关注层','上层','中层','下层'],['标记','颜色','位置','界面']],action:'标记液层',tip:'示意色仅用于区分液相。实验液体不可饮用。',
 simulate(a,b){
  const c=['#298fc4','#fa969d','#8c4cb9'],y=75+a*70
  const result=[['蓝色','粉色','紫色'],['上层','中层','下层'],['下方一处','上下各一处','上方一处']][b][a]
  return {result,svg:glass([2,1,0].map(i=>water(75+i*70,70,c[i])).join(''))+`<rect x="261" y="${y-6}" width="198" height="80" rx="9" stroke="#103c49" stroke-dasharray="7 5" fill="none" stroke-width="3"/>`+text(574,y+37,result)}
 },question:'哪一层同时与另外两层接触？',choices:['上层','下层','中层'],answer:2,reason:'中层的上、下两面都是液相之间的界面。',faq:[['为什么有不同颜色？','有色物质在不同液相中的分布和所处环境不同。'],['颜色深浅能说明密度吗？','不能，颜色还与吸光特性和浓度等因素有关。']]},
 {n:31,name:'火山爆发',grade:'初中',topic:'气泡携带',desc:'比较不同气泡群带动的水滴数量。',observe:false,
 axes:[['时刻','起始','上升中','接近顶部'],['气泡群','稀疏','适中','密集']],action:'运行模型',tip:'图中每组跟踪 5 个水滴，仅作运动模拟，不代表真实火山。',
 simulate(a,b){return {result:(5*(b+1))+' 个示意水滴'+['在底部','向上移动','分布在不同高度'][a],svg:drops(a,b,true)}},
 question:'在同一时刻，什么改变了被携带的水滴数量？',choices:['杯子的颜色','气泡群的疏密','观察者的位置'],answer:1,reason:'模型中气泡群越密，携带的水滴越多。气泡上升能携带水滴，部分水滴接近液面后会失去气泡并回落。',faq:[['为什么水滴不会一直上升？','气泡在液面脱离，水滴失去向上的携带作用。'],['这与地质火山相同吗？','两者只是外观相似，动力和物质都不同。']]},
 {n:45,name:'发射火箭',grade:'小学',topic:'运动轨迹',desc:'在坐标纸上读出一个光点的运动方向。',observe:true,
 axes:[['观察段','前段','中段','后段'],['显示','单点','轨迹','高度线']],action:'读取位置',tip:'仅使用抽象光点练习识图，位置为示例数据。',
 simulate(a,b){
  const x=180+170*a,y=[215,84,146][a]
  return {result:['位置较低','三点中最高','低于中段'][a]+' · '+['单点','轨迹','辅助线'][b],svg:`<rect width="720" height="330" fill="#163b53"/>${repeat(6,i=>`<path d="M90 ${50+i*44}h550" stroke="#356078"/>`)}<path d="M90 36V270H650" stroke="white" stroke-width="3" fill="none"/>${b?`<path d="M180 215L350 84L520 146" stroke="#76d9cb" stroke-width="5" fill="none"/>`:''}${b===2?`<path d="M90 ${y}H${x}V270" stroke="#ffce63" stroke-dasharray="8 8" stroke-width="3" fill="none"/>`:''}${dot(x,y,14,'#ffce63')}${text(48,45,'高','#fff')}${text(613,309,'时间','#fff')}`}
 },question:'三个记录点里，哪个点最高？',choices:['前段','中段','后段'],answer:1,reason:'比较三个点在纵向的位置，中段记录点离横轴最远。',faq:[['横轴代表什么？','从左到右表示观察时间的先后。'],['折线是实际路径吗？','只连接三个记录点，点之间的细节未知。']]}
 ]
}
