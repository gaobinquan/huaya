// Standalone, deterministic illustrations for the three experiment states.
function benchSVG(n, state) {
  const repeat = (count, fn) => Array.from({ length: count }, (_, i) => fn(i)).join('')
  const gradients = []
  function paint(id, palette, type = 'linearGradient', axis = '') {
    const colors = palette.split(' ')
    gradients.push(`<${type} id="lab-${n}-${id}" ${axis}>${colors.map((item, i) => {
      const [rgb, opacity = 1] = item.split('/')
      return `<stop offset="${i / (colors.length - 1)}" stop-color="#${rgb}" stop-opacity="${opacity}"/>`
    }).join('')}</${type}>`)
    return `url(#lab-${n}-${id})`
  }
  const radial = (id, palette, axis='cx="35%" cy="24%" r="78%"') => paint(id, palette, 'radialGradient', axis)
  const wall = paint('wall','d5eae7 f1faf7 e8f5f1 d8efe9')
  const desk = paint('desk','c1dfdc e5f3f0 f1f9f7','linearGradient','x2="0" y2="1"')
  const shade = radial('shade','164748/0.44 386e67/0.19 46837f/0','cx="50%" cy="50%" r="50%"')
  const glass = paint('glass','578d94/0.64 e5ffff/0.7 ffffff/0.22 a9d2d1/0.1 ffffff/0.38 527d83/0.38 dbffff/0.8')
  const shadow = (x, y, w, h) => `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${shade}"/>`
  const label = (x,y,text,size=24,color='#20494c') => `<text x="${x}" y="${y}" font-size="${size}" font-weight="700" text-anchor="middle" fill="${color}">${text}</text>`

  function indicator({cups, target, drop}) {
    const liquid = paint('tint','24123c/0.38 ffffff/0.16 ffffff/0.04 371040/0.08 26072e/0.42')
    const rubber = paint('rubber','14463e 369383 64bdaa 207e72 0c4746')
    const centers = [144,360,576]
    const pipette = `<g transform="translate(${centers[target]} 86) rotate(37)">
      <path d="M-3 0L-9 -22V-66H9V-22L3 0Z" fill="${glass}" stroke="#538183" stroke-width="1.6"/>
      <path d="M-1 0L-6 -23V-41H6V-23L1 0Z" fill="#51b4cb" opacity=".75"/>
      <path d="M-5 -52V-20" stroke="white" stroke-width="3"/>
      <rect x="-14" y="-96" width="28" height="42" rx="14" fill="${rubber}"/>
      <rect x="-15" y="-63" width="30" height="10" rx="4" fill="${rubber}" stroke="#165e50"/>
    </g>${drop ? `<g transform="translate(${centers[target]} 90)"><path class="bench-drop" fill="#219dc3" d="M0 0Q-15 21 0 21Q15 21 0 0"/></g>` : ''}`
    return repeat(3, i => {
      const color = /^#[a-f\d]{3,8}$/i.test(cups[i]) ? cups[i] : '#865ba8'
      const selected = i === target
      const name = 'ABC'[i]
      const fill = 'M-75 180A75 11 0 0 1 75 180V250Q75 267 0 267T-75 250Z'
      return `<g data-cup="${i}" aria-pressed="${selected}" role="button" tabindex="0" aria-label="选择 ${name} 杯" transform="translate(${centers[i]} 0)">
        <rect x="-99" y="95" width="198" height="232" fill="transparent"/>
        ${shadow(11,268,106,18)}${shadow(0,266,90,12)}
        ${selected ? '<ellipse cx="0" cy="266" rx="94" ry="18" stroke="#0e977b" stroke-width="3" fill="#7de6c3" fill-opacity=".22"/>' : ''}
        <path d="M-81 122V252Q-81 273 0 273T81 252V122" fill="${glass}" stroke="#659498" stroke-width="2"/>
        <path d="${fill}" fill="${color}" class="${drop&&selected?'changing':''}"/><path d="${fill}" fill="${liquid}"/>
        <ellipse cy="180" rx="75" ry="11" fill="${color}" class="${drop&&selected?'changing':''}" stroke="#ffffff" stroke-opacity=".62"/>
        <ellipse cy="180" rx="74" ry="10" fill="white" opacity=".29"/>
        <path d="M-82 122C-82 104 80 104 82 121C83 139 -76 139 -82 125L-94 116L-73 116" fill="white" fill-opacity=".28" stroke="#79a1a4" stroke-width="2.4"/>
        <path d="M-75 124C-54 136 66 135 79 122M-76 132V249Q-76 266 0 269T77 248V131" fill="none" stroke="#fff" stroke-width="3" opacity=".87"/>
        <path d="M-61 138V246M63 145V245" stroke="white" opacity=".39" stroke-width="9"/>
        ${repeat(9,k=>`<path d="M49 ${149+k*12}h-${k%2 ? 11 : 20}" stroke="white" stroke-width="3"/>`)}
        <rect x="-29" y="202" width="58" height="44" rx="5" fill="#fff" opacity=".94"/>
        ${label(0,235,name,31)}
        ${selected ? `<rect x="-50" y="287" width="100" height="37" rx="18" fill="#057562"/>${label(0,314,'已选',23,'#fff')}` : ''}
      </g>`
    }) + pipette
  }

  function balloon({gas, vinegar, reacted}) {
    const latex = radial('latex','fffed0 ffe66a ffc313 efa009 c47603')
    const fluid = paint('fluid','509aab 98deeb c7f6fc 88d7df 5193a6')
    const y = 268 - 10 * vinegar
    const scale = 0.35 + gas * 0.13
    return `${shadow(375,298,124,21)}${shadow(361,297,74,11)}
      <g transform="translate(360 144)">
        <path d="M-21 12V35C-21 48 -58 49 -58 75V142Q-58 158 0 158T58 142V75C58 49 21 48 21 35V12Z" fill="${glass}" stroke="#638e95" stroke-width="2.5"/>
        <path d="M-53 ${y-144}h106V142Q53 152 0 152T-53 141Z" fill="${fluid}"/>
        <ellipse cy="${y-144}" rx="53" ry="7" fill="#d2f9ff" stroke="white" stroke-width="2"/>
        ${reacted ? repeat(26,i=>`<circle class="bench-bubble" cx="${i*37%91-45}" cy="${143-i%10}" r="${1.2+i%4}" fill="white" fill-opacity=".66" stroke="#fff" style="animation-delay:${i*.05}s;--rise:${y-285}px"/>`) : ''}
        ${repeat(3,i=>`<path d="M-57 ${85+i*21}q57 13 114 0" fill="none" stroke="#6b949e" stroke-opacity=".5" stroke-width="3"/><path d="M-56 ${87+i*21}q56 13 112 0" fill="none" stroke="white" stroke-opacity=".7" stroke-width="2"/>`)}
        <path d="M-45 138V75Q-45 62 -22 51M48 132V73" fill="none" stroke="white" opacity=".75" stroke-width="7"/>
        <rect x="-26" y="21" width="52" height="7" rx="3" stroke="#5e8a8e" fill="${glass}"/>
        <g class="bench-balloon" transform="scale(${scale})" style="--initial:${0.35/scale}">
          <path d="M-11 0C-12 -19 -81 -36 -81 -87C-81 -158 81 -158 81 -87C81 -36 12 -19 11 0Z" fill="${latex}"/>
          <ellipse cx="-43" cy="-103" rx="20" ry="8" transform="rotate(-32 -43 -103)" fill="white" opacity=".7"/>
        </g>
        <path d="M-7 -11Q-8 -2 -23 4V17H23V4Q8 -2 7 -11" fill="#eb9e00"/>
        <rect x="-27" y="11" width="54" height="10" rx="5" fill="${latex}"/>
      </g>
      <path d="M${360+82*scale} ${144-86*scale}H485M300 266H219" stroke="#437b77" stroke-width="2" fill="none"/>
      ${label(548,152-86*scale,'气球',26)}
      ${label(161,275,reacted?'混合液':'白醋',26)}`
  }
  function battery({left,right,value,connected,reversed}) {
    const skin = radial('skin','fffcc7 fff464 ffda18 fbb804 d88300')
    const copper = paint('cu','93471c ffc793 d88651 af5934')
    const zinc = paint('zn','647580 e9eff5 c3cdd7 8798a0')
    const meter = paint('meter','0b2328 39505a 243840 14282b')
    const lcd = paint('lcd','b6c9ad e2edcf b2c9a8')
    const red = '#df392b', black = '#222c32'
    const lemon = 'M93 192C125 121 281 116 339 193C346 204 364 199 365 217C367 233 349 231 341 242C285 317 129 308 92 242C78 224 65 235 64 217C63 201 86 206 93 192Z'
    const wire = (path,color)=>`<path d="${path}" stroke="#17292b" stroke-opacity=".25" stroke-width="11" transform="translate(0 3)" fill="none"/><path d="${path}" stroke="${color}" stroke-width="9" fill="none"/><path d="${path}" stroke="white" stroke-opacity=".26" stroke-width="2" transform="translate(0 -2)" fill="none"/>`
    function strip(x,metal,angle,color) {
      const name = metal==='铜' ? '铜' : '锌'
      return `<g transform="translate(${x} 177) rotate(${angle})">
        <ellipse rx="27" ry="7" fill="#956100" opacity=".56"/>
        <rect x="-19" y="-98" width="38" height="100" rx="3" fill="${name==='铜' ? copper : zinc}" stroke="#584e37" stroke-width="1.5"/>
        ${label(0,-30,name,24,'#352e22')}
        ${connected?`<rect x="-13" y="-113" width="26" height="44" rx="7" fill="${color}"/><rect x="-8" y="-106" width="4" height="29" rx="2" fill="white" opacity=".35"/>`:''}
      </g>`
    }
    const reading = /^-?\d\.\d\d$/.test(value) ? value : '--'
    return `${shadow(224,287,179,26)}${shadow(536,287,150,22)}
      ${connected ? wire(reversed?'M278 73C302 4 403 6 408 108Q404 150 437 171':'M151 73C126 -10 418 -12 408 108Q404 150 437 171',red)+wire(reversed?'M151 73C134 -8 697 -21 670 108Q667 151 646 176':'M278 73C310 -12 689 -17 670 108Q667 151 646 176',black):''}
      <path d="${lemon}" fill="${skin}"/>
      <clipPath id="lab-rind"><path d="${lemon}"/></clipPath>
      <g clip-path="url(#lab-rind)" opacity=".3">
        ${repeat(320,i=>`<circle cx="${Math.round(214+151*Math.sin(i*119.3))}" cy="${133+i*71%162}" r="${.6+i%3*.33}" fill="${i%2?'#fff':'#c87c08'}"/>`)}
      </g>
      ${strip(165,reversed?right:left,-8,reversed?black:red)}${strip(264,reversed?left:right,8,reversed?red:black)}
      <g transform="translate(426 64)">
        <rect width="225" height="230" rx="25" fill="#a05606"/>
        <rect width="225" height="221" rx="23" fill="#ffb321" stroke="#d68a02" stroke-width="2"/>
        <rect x="10" y="8" width="205" height="205" rx="16" fill="${meter}"/>
        <rect x="21" y="21" width="183" height="74" rx="8" fill="${lcd}" stroke="#0a171c" stroke-width="5"/>
        <text x="102" y="75" text-anchor="middle" font-family="Consolas,monospace" font-size="47" font-weight="bold" fill="#15291e">${reading}</text>
        ${label(181,74,'V',24,'#15291e')}
        ${label(112,130,'电压表',23,'white')}
        ${[red,black].map((color,i)=>`<circle cx="${55+i*115}" cy="171" r="21" fill="${color}" stroke="#b5c2bb" stroke-width="2"/><circle cx="${55+i*115}" cy="171" r="11" fill="#081112"/>`).join('')}
        ${label(55,151,'+',20,'white')}${label(170,151,'−',20,'white')}
      </g>
      ${wire(connected?'M481 235Q469 331 411 279T437 171':'M481 235Q479 330 410 290T392 153',red)}
      ${wire(connected?'M596 235Q606 341 662 283T646 176':'M596 235Q610 338 663 288T679 149',black)}`
  }

  const scene = [indicator,balloon,battery][n-1](state)
  return `<svg class="bench-art" viewBox="0 0 720 330" xmlns="http://www.w3.org/2000/svg" role="${n===1?'group':'img'}" aria-label="${['紫甘蓝指示剂','气球与反应瓶','柠檬电池'][n-1]}">
    <defs>${gradients.join('')}</defs>
    <rect width="720" height="330" fill="${wall}"/>
    <path d="M60 0H177L75 216H0V144ZM200 0H230L128 216H98Z" fill="white" opacity=".36"/>
    <rect y="212" width="720" height="118" fill="${desk}"/>
    <path d="M0 211H720" stroke="white" stroke-width="3"/>
    ${scene}
  </svg>`
}
