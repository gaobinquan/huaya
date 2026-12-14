function aquaSet(){
  // 每项依次为编号、主题、三个阶段、现象、问题、答案、解说和一组延伸问答。
  const lessons=[
    [11,'化学酒店','初中','酸碱指示剂','起初 显色 褪色','无色 玫红 无色透明','第二幕为何变红？','产生红色金属 酚酞遇碱 有气体逸出',1,'酚酞在一定碱性范围内显玫红色，碱性减弱后又会褪色。','为什么叫酒店？','颜色像饮品，杯中都是实验样品，不能喝。'],
    [12,'一杯几色','高中','分层与分配','两色环 三色环 四色环','淡蓝和紫红 棕黄紫红 棕蓝紫黄','液体为何能保持分层？','互溶性有限 都是水 染料有磁性',0,'互溶性有限的液体能形成不同的层，各层的位置与密度有关。','同一种碘也能显不同颜色吗？','能。溶剂环境和碘在溶液中的存在形式都会影响颜色。'],
    [15,'樱花雨','高中','沉淀转变','初现 转色 沉降','蓝色絮片 蓝粉相间 粉红沉淀','花瓣实际是什么？','气泡 花粉 含钴沉淀',2,'含钴的蓝色沉淀逐渐转成粉红色沉淀，絮片下沉时像花瓣飘落。','蓝色一定在上面吗？','图中展示一种典型过程，絮片的位置还受大小和液流影响。'],
    [16,'白晶雨','高中','盐的水解','初现 扩散 沉降','零星白点 白色悬浊物 白色沉淀','白色从哪里来？','铋盐水解 氧气凝固 光照变强',0,'铋盐水解可生成难溶的白色碱式盐，微粒散射光，使液体显得浑浊。','能看见单个离子吗？','不能。图中的白点代表许多微粒聚集而成的颗粒。'],
    [17,'粉晶雨','高中','晶体与反光','初现 悬浮 沉降','粉色薄片 粉色流沙 粉色晶片堆积','闪光为什么会移动？','晶片燃烧 晶片朝向改变 气泡发光',1,'粉色鳞片状晶体随液流翻转，把光反射到不同方向。','沉到底部后颜色还在吗？','还在，晶片集中在底部时粉色更明显。'],
    [18,'蓝瓶子实验','高中','氧化还原','静置 充氧后 再静置','近乎无色 蓝色 蓝色渐褪','蓝色来自哪种物质？','葡萄糖 氧气 氧化态亚甲基蓝',2,'亚甲基蓝被氧化后显蓝色，被还原后接近无色。','为什么不能无限循环？','循环中会消耗葡萄糖和氧气等物质。'],
    [19,'黄金雨','高中','溶解与结晶','澄清 初析 晶雨','透明溶液 零星金片 金黄色晶雨','闪亮的金片是什么？','黄金 碘化铅晶体 碘蒸气',1,'碘化铅的溶解度随温度下降而减小，析出的薄片反射出金光。','是真金吗？','金黄色只是外观。含铅物质有毒，这里仅作屏幕观察。'],
    [20,'蔚蓝海底','初中','硅酸盐沉淀','起点 萌芽 成景','蓝白颗粒 短小蓝白突起 蓝白珊瑚状沉淀','海底小树是什么？','难溶的沉淀 活的海藻 冰柱',0,'铜盐和钙盐在硅酸盐溶液中形成不同颜色的沉淀，外形像海底珊瑚。','蓝色和白色分别对应什么？','蓝色部分与铜盐有关，白色部分与钙盐有关。'],
    [23,'铁树开花','初中','金属置换','初始 刚析出 覆盖','银灰色铝片 红色斑点 红棕色铜层','红棕色花朵是什么？','铁锈 铝粉 金属铜',2,'铝表面氧化膜的阻碍减弱后，铝可以把铜离子还原成铜。','为什么题目有铁？','铁树是形象的比喻，这个版本用的是铝片。'],
    [24,'水中花园','高中','渗透与沉淀','成膜 伸长 分枝','彩色小团 短管 彩色管枝','管壁为什么能持续延伸？','光合作用 沉淀膜破裂再形成 金属熔化',1,'水透过沉淀膜进入内部，压力升高使膜破裂，流出的溶液又形成新膜。','各种颜色从哪里来？','不同金属离子形成的沉淀颜色不同。'],
    [26,'铁血丹心','高中','配合物显色','初始 显色 扩散','浅色溶液 心形红晕 深红色溶液','红色的来源是什么？','铁与硫氰酸根形成的配合物 氧气 铁丝熔化',0,'三价铁离子与硫氰酸根结合，生成红色配合物。','心形会一直保持吗？','红色物质会扩散，轮廓会逐渐变得模糊。'],
    [28,'点水成“冰”','初中','过饱和与结晶','初始 成核 生长','透明液体 针状晶核 白色晶簇','这里的冰是什么？','固态水 氯化钠 水合醋酸钠',2,'过饱和醋酸钠溶液成核后可迅速结晶，形成白色固体并放热。','为什么透明液体没有立刻结晶？','过饱和溶液可能暂时缺少合适的晶核。'],
    [37,'交换人生','高中','配位平衡','起初 过渡 后期','蓝色 蓝绿色 绿色','铜元素去哪了？','全部沉底 仍在溶液中 变成了氯',1,'氯离子能改变铜离子周围的配位环境，多种含铜粒子共同影响溶液颜色。','绿色就表示只有一种新粒子吗？','多种有色粒子可以共存，看到的是综合效果。'],
    [41,'自制雪花','初中','附着结晶','骨架 初晶 长成','六角骨架 零星透明晶粒 银白晶簇','六角外形由什么决定？','支撑骨架 容器高度 光的方向',0,'硼砂晶体沿着预设的六角骨架生长，逐渐形成雪花外观。','单颗晶体也一定是六角形吗？','整体轮廓来自骨架，单个晶粒有自己的晶形。'],
    [48,'棒棒糖变身记','高中','逐步还原','开始 中途 后期','紫红色 绿色 黄褐色浑浊','什么引起连续变色？','糖果色素 水蒸发 锰的价态变化',2,'还原性糖使紫色的高锰酸根逐步转变，可先看到绿色锰酸根，再出现棕褐色二氧化锰。','最后的褐色都是溶液颜色吗？','悬浮的二氧化锰颗粒也会影响外观。']
  ]
  const repeat=(count,fn)=>Array.from({length:count},(_,i)=>fn(i)).join('')
  const circle=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
  const line=(d,c,w)=>`<path d="${d}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" fill="none"/>`
  const oval=(x,y,w,h,c)=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${c}"/>`
  const group=(x,y,s)=>`<g transform="translate(${x} ${y})">${s}</g>`
  const layers=[['#78d4fb','#922084'],['#94492a','#f8bf24','#922084'],['#91401e','#158ce0','#832dc4','#ffd348']]
  function picture(n,a,b,model){
    const id='aq'+n+a+b+(model?.level??'')
    const flask=n===18
    const path=flask?'M233 25V92L152 244Q139 272 173 272H357Q391 272 378 244L297 92V25Z':'M145 50L168 70V250Q168 272 190 272H340Q362 272 362 250V50Z'
    const fills={
      11:['#a3dfe5','#ed2872','#c1e7ed'],18:['#cbe9ec',model?.level===4?'#1034c4':'#165ae1','#85bcfa'],
      23:['#239fd9','#4ab8eb','#9adaef'],26:['#ffe3af','#f7b294','#c40a30'],
      37:['#1371df','#0799b8','#169c71'],48:['#92148a','#158b49','#ca8737']
    }
    const water=fills[n]?.[a]||([16,28,41].includes(n)?'#64b2cb':'#ace2ea')
    const band=n===12?layers[a]:[water]
    const height=flask?148:96
    let details=''
    if([15,16,17,19].includes(n)){
      const gold=n===19
      const colors={15:['#247ee9','#fd6395'],16:['#ffffff','#edfaff'],17:['#fa5ea3','#ffb2cf'],19:['#e88b02','#ffce22']}[n]
      details=repeat([gold?0:17,51,104][a],i=>{
        const x=182+i*73%166,y=a===2&&i>31?238+i*13%28:105+i*43%147
        const color=colors[n===15?(a===1?Number(y>165):Number(a===2)):i%2]
        return group(x,y,`<g transform="rotate(${i*137%180})"><path d="${n===15?'M0 7Q-13 -8 0 -5Q12 -8 0 7':'M-9 0L-3 -5H6L9 0L2 4H-5Z'}" fill="${color}" stroke="${gold?'#d98500':'#ffffff'}" stroke-width=".7"/>${line('M-4 -2L3 -2','#fff',1.6)}</g>`)
      })
    }
    if(n===20||n===24){
      const colors=n===20?['#177ed6','#fff','#28bcdd','#e6ffff']:['#d27027','#1688d9','#329769','#de669a']
      details=repeat(8,i=>{
        const h=n===24?3+model.level*(9+i*11%8):[5,29+i*17%47,73+i*41%80][a],c=colors[i%4]
        const stem=`M0 0Q-8 ${-h/2} 3 ${-h}`+(a===2?`M0 -44l${i%2?15:-16} -17v-12M0 -20l-13 -19`:'')
        return group(186+i*22,262,line(stem,c,14)+line(stem,'#ffffff77',4)+circle(2,-h,6,c))
      })
    }
    if(n===23){
      const tree='M265 253V123M265 167L218 133V112M265 212L316 167V124M242 150L246 123M292 189L344 173'
      details=line(tree,'#6b8790',22)+line(tree,'#cbdadb',18)+line(tree,'white',3)
      details+=repeat([0,22,99][a],i=>{
        const [x,y]=[[218,127],[265,132],[316,144],[300,183],[265,216],[240,144]][i%6]
        return group(x+i*11%29-14,y+i*17%27-13,circle(0,0,6,'#a34220')+circle(-2,-2,3,'#f18b51'))
      })
    }
    if(n===26){
      const heart='M265 238C114 136 246 78 265 149C284 78 416 136 265 238Z'
      if(a) details=repeat(6,i=>`<g opacity=".13">${line(heart,'#bf001c',(i+1)*a*5)}</g>`)
      details+=line(heart,'#483b3c',7)+line(heart,'#dbc6be',2)
    }
    if(n===28)details=repeat(b+1,j=>{
      const center=265+(j-b/2)*60
      return group(center,269,circle(0,-3,5,'#ffffff')+repeat([0,12,42][a],i=>{
        const scale=model.level/6
        const x=(i*97%178-89)/(b+1), y=-(i*37%143+14)
        return `<path d="M-9 0L${x*scale} ${y*scale}L9 0" fill="#f7ffff" stroke="#c9eafa" opacity=".88"/>`
      }))
    })
    if(n===41){
      details=line('M139 45H390','#99704a',10)+line('M265 45V117','#658da1',2)
      details+=group(265,182,repeat(6,i=>`<g transform="rotate(${i*60})">${line('M0 0V-67M-18 -52L0 -34L18 -52','#e7fbff',5)}${repeat((model.level-1)*5,k=>group(k*13%15-7,-k*7%67,`<rect width="8" height="8" fill="#fff" stroke="#acdbee" transform="rotate(${k*11})"/>`))}</g>`))
    }
    if(n===48){
      details=line('M265 182L332 22','#69808e',14)+line('M265 182L332 22','#fff',10)+circle(265,182,34-a*6,'#fa5a55')+line('M263 181q10 -10 12 2t-18 7t2 -22','#ffd88c',6)
      if(a===2)details+=repeat(85,i=>circle(177+i*67%176,157+i*89%111,2+i%3,'#86421b'))
    }
    if(flask) details+=repeat([0,23,5][a],i=>circle(239+i*17%58,155+i*37%93,2+i%4,'#ffffff88'))
    const liquid=band.map((c,i)=>{
      const y=height+i*(272-height)/band.length
      return `<rect x="142" y="${y}" width="246" height="178" fill="${c}"/>`+oval(265,y,flask?65:98,7,c)+oval(265,y,flask?65:98,7,'#ffffff44')
    }).join('')
    const view=`<g clip-path="url(#${id}cup)">${liquid}</g>${details}<path d="${path}" fill="url(#${id}glass)" stroke="#498794" stroke-width="3"/>`
    const top=flask?25:50
    const y=n===12?96+(b*(band.length-1)/2+.5)*176/band.length:n===28?244:flask?[158,193,235][b]:[121,177,240][b]
    const focus=n===28?265-b*30:265
    return `<g><defs>
      <clipPath id="${id}cup"><path d="${path}"/></clipPath>
      <clipPath id="${id}lens">${circle(536,148,87,'white')}</clipPath>
      <linearGradient id="${id}glass"><stop stop-color="#498396" stop-opacity=".35"/><stop offset=".1" stop-color="white" stop-opacity=".65"/><stop offset=".17" stop-color="white" stop-opacity=".04"/><stop offset=".75" stop-color="white" stop-opacity=".04"/><stop offset=".94" stop-color="#23587b" stop-opacity=".25"/><stop offset="1" stop-color="#fff" stop-opacity=".8"/></linearGradient>
    </defs>
    ${oval(267,272,150,15,'#15565b22')}${view}
    <ellipse cx="${flask?265:254}" cy="${top}" rx="${flask?35:110}" ry="7" fill="#ffffff70" stroke="#498794" stroke-width="3"/>
    ${flask?'<rect x="226" width="78" height="26" y="6" fill="#336377" rx="6"/>':repeat(7,i=>line('M358 '+(108+i*22)+'h-'+(i%2?15:25),'#fff',3))}
    ${line('M'+(focus+35)+' '+y+'L459 160','#386f7d',2)}
    <circle cx="${focus}" cy="${y}" r="35" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="6 5"/>
    ${line('M594 206l59 59','#204c58',24)}${line('M600 207l51 51','#499989',8)}
    ${circle(536,148,96,'#285a67')}${circle(536,148,90,'#e0f6f5')}
    <g clip-path="url(#${id}lens)"><g transform="translate(536 148) scale(2.5) translate(${-focus} ${-y})">${view}</g></g>
    ${model?`<text x="360" y="313" text-anchor="middle" fill="#174659" font-size="22" font-weight="600">${model.label}</text>`:''}
    </g>`
  }
  // 无量纲的定性模型，仅用于比较同一实验的画面，不推算真实速率。
  const time=['观察时间','较早','中期','较晚']
  const models={
    18:{
      axes:[['初始供氧','无','少量','较多'],time],
      tip:'还原性物质充足时，比较一次供氧后蓝色能保持多久。',
      faq:['供氧多会一直蓝吗？','只供氧一次，氧气被消耗后仍会褪色。观察窗口内可能还看不到褪色。'],
      predict(oxygen,t){
        const level=Math.max(0,2*oxygen-t)
        return {level,stage:level===0?0:level===1?2:1,focus:1}
      }
    },
    24:{
      axes:[time,['膜的生长速度','慢','中','快']],
      tip:'保持观察时间相同，比较沉淀管的高度与分枝。',
      faq:['长得高就表示长得快吗？','还要比较生长时间。长得慢的管枝也能在更长时间里长高。'],
      predict:growth
    },
    28:{
      axes:[['过饱和程度','低','中','高'],['成核点','一处','两处','三处']],
      tip:'比较相同时间内的晶簇。模型假定成核越多，每簇分到的溶质越少。',
      faq:['成核点越多，晶体总量就越大吗？','不一定。总量还受可析出的溶质多少限制。'],
      predict(saturation,seeds){
        const level=(saturation+1)*2
        return {level,stage:level<=2?1:2,focus:seeds}
      }
    },
    41:{
      axes:[time,['晶体生长速度','慢','中','快']],
      tip:'切换生长速度，比较同一时刻骨架上的晶粒覆盖情况。',
      faq:['模型里的晶体可以一直长吗？','这里只截取早期生长过程，真实晶体会受到可用溶质的限制。'],
      predict:growth
    }
  }
  function growth(t,rate){
    const level=(t+1)*(rate+1)
    return {level,stage:level===1?0:level<5?1:2,focus:level<5?2:1}
  }
  return lessons.map(([n,name,grade,topic,stages,colors,question,options,answer,reason,q,r])=>{
    const phases=stages.split(' '), changes=colors.split(' ')
    const positions=['上部','中部','底部']
    const model=models[n]
    const tip=model?.tip||'切换'+(n===12?'色环':'阶段')+'，再用放大镜对照不同位置。'
    return {n,name,grade,topic,desc:'从'+changes[0]+'到'+changes[2]+'，观察'+topic+'。',question,
      choices:options.split(' '),answer,reason,faq:[[q,r],model?.faq||['最值得比较的是哪两幅图？',phases[0]+'和'+phases[2]+'。留意'+changes[0]+'与'+changes[2]+'的差别。']],
      observe:!model,axes:model?.axes||[[n===12?'色环':'阶段',...phases],['放大区域',...positions]],action:model?'运行模型':'观察现象',tip,
      simulate(a,b){
        if(model){
          const state=model.predict(a,b)
          const x=model.axes[0][a+1], y=model.axes[1][b+1]
          const label=n===18?x+'供氧 · '+y:n===28?x+'过饱和度 · '+(b+1)+' 处成核点':x+' · 生长速度'+y
          return {result:label+' · '+changes[state.stage],svg:picture(n,state.stage,state.focus,{...state,label})}
        }
        let result=phases[a]+' · '+changes[a]+'（放大'+positions[b]+'）'
        if(n===12)result=phases[a]+' · '+positions[b]+['淡蓝色 蓝紫交界 紫红色','棕色 黄色 紫红色','棕色 蓝紫交界 黄色'][a].split(' ')[b]
        return {result,svg:picture(n,a,b)}
      }}
  })
}
