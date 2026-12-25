

const $=id=>document.getElementById(id),paths={link:'M6 18 18 6M6 6h12v12',download:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',copy:'M9 9h12v12H9zM5 15H3V3h12v2',pin:'M19 10q0 5-7 12Q5 15 5 10a7 7 0 1 1 14 0M14 10a2 2 0 1 1-4 0 2 2 0 1 1 4 0',expand:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',repeat:'M3 4v6h6M3 10a9 9 0 1 1 1 7',play:'M6 3v18l14-9z',pause:'M6 4h4v16H6zM14 4h4v16h-4z'};
function icon(k){return '<svg viewBox="0 0 24 24" fill="'+(['pause','play'].includes(k)?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="'+paths[k]+'"/></svg>'}
document.querySelectorAll('i').forEach(el=>el.outerHTML=icon(el.dataset.i))
const names=['Cyberpunk','Minimal','Editorial','Blueprint','Pixel Art','Horizon'], cities=['Aarhus','Milan','London','Paris'], c=$('screen'),ctx=c.getContext('2d'),base=document.createElement('canvas'),bg=base.getContext('2d'), reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
let style=0,frame=0,drawn=-1,playing=!reduced,images=[],delay=90,last=0,ready=false,seq=0,timer;
names.forEach((name,i)=>{let b=document.createElement('button');b.className='card';b.innerHTML='<img alt=""><span>'+name+'</span>';let im=b.firstChild;im.src=data[i?i+3:0][2][0];im.style.objectPosition=['99%','86%','45%','50%','64%','78%'][i]+' center';b.onclick=()=>load(i);$('styles').append(b)})
function update(){
 $('play').innerHTML=icon(playing?'pause':'play');$('play').ariaLabel=playing?'Pause':'Play';$('dot').style.background=playing?'':'#ada7c7'
 refresh()
}
async function load(i){
 const ticket=++seq;ready=false;style=i;frame=0;drawn=-1;
 const n=i?i+3:$('city').selectedIndex,[ms,url,preview]=data[n];delay=ms;
 let frames=preview;
 $('name').textContent=names[i];$('desc').textContent=' / '+['Skyline and terminal','Sun and ink lines','Rotating geometry','Circuit pulses','Lakeside sunset','Waves and shooting stars'][i];
 $('place').hidden=$('terminal').hidden=!!i;$('expand').style.marginLeft=i?'auto':'0';
 Array.from($('styles').children).forEach((b,j)=>b.setAttribute('aria-pressed',j===i));$('seek').max=frames.length-1;update()
 try {
  if(preview.length===1){
   const response=await fetch(url)
   if(!response.ok)throw Error('Missing banner')
   frames=await response.json()
   data[n][2]=frames
  }
  if(ticket!==seq)return
 }catch(error){
  if(ticket!==seq)return
  playing=false; update(); message('Only a still is available. Select the banner again to retry.')
 }
 const next=await Promise.all(frames.map(async(f,j)=>{let im=new Image();im.src=j?f[1]:f;await im.decode();return [im,...(j?f[0]:[0,0])] }))
 if(ticket!==seq)return;images=next;c.width=base.width=images[0][0].width;c.height=base.height=images[0][0].height;ready=true;last=performance.now();paint();if(!reduced)c.animate([{opacity:.4,transform:'scale(1.015)'},{opacity:1,transform:'none'}],{duration:280})
}
function paint(){
 if(!ready)return;if(frame<drawn)drawn=-1;while(drawn<frame)bg.drawImage(...images[++drawn]);ctx.drawImage(base,0,0)
 if(!style){
 const cyan='#50fff9',white='#f6f7ff',person=$('person').value.trim(),role=$('role').value,command=$('cmd').value;
 ctx.fillStyle='#090d20';ctx.fillRect(112,25,402,30);ctx.fillRect(35,62,490,131);
 function line(s,x,y,size,color,w=460){ctx.font='bold '+size+'px Menlo,monospace';ctx.fillStyle=color;ctx.fillText(s,x,y,w)}
 line((person.split(' ')[0]||'user').toLowerCase()+'@'+cities[$('city').selectedIndex].toLowerCase()+'  ~/profile',122,44,16,'#c7d2ec',385)
 line('$ whoami',50,85,19,cyan)
 let nm=person.toUpperCase();line(nm,47,124,38,cyan);line(nm,52,124,38,'#ff2784');line(nm,49,124,38,white)
 line(role.toUpperCase(),50,156,19,cyan)
 let count=playing?Math.max(0,Math.floor((frame-4)*command.length/16)):command.length;
 line('$ '+command.slice(0,count)+(playing&&frame%10<6?'▎':''),50,184,17,white,327)
 if(!playing||frame>22)line('[ done ]',410,184,16,cyan)
 }
 $('seek').value=frame;$('seek').style.setProperty('--p',frame/(images.length-1)*100+'%');$('time').textContent=(frame*delay/1000).toFixed(1)+' / '+(images.length*delay/1000).toFixed(1)+' s'
}
function tick(t){let dt=delay/Number($('speed').value);if(ready&&playing&&t-last>=dt){let steps=Math.floor((t-last)/dt);frame=(frame+steps)%images.length;last+=steps*dt;paint()}requestAnimationFrame(tick)}
$('city').onchange=()=>load(0)
$('play').onclick=()=>{playing=!playing;last=performance.now();update();paint()}
$('seek').oninput=e=>{playing=false;frame=+e.target.value;update();paint()}
$('repeat').onclick=()=>{frame=0;playing=true;last=performance.now();update();paint()}
$('expand').onclick=()=>document.fullscreenElement?document.exitFullscreen():$('stage').requestFullscreen()
$('fields').oninput=()=>{update();paint()}
$('reset').onclick=()=>{document.querySelectorAll('#fields input').forEach(x=>x.value=x.defaultValue);update();paint()}
document.onkeydown=e=>{if(!$('banner').open)return;if(/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)||e.metaKey||e.altKey||e.ctrlKey)return;if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();load((style+(e.key==='ArrowRight'?1:5))%6);if(e.target.classList.contains('card'))$('styles').children[style].focus()}}
$('save').onclick=()=>{if(!ready)return;const a=document.createElement('a');a.download=names[style]+(style?'':'-'+$('city').value)+'.png';a.href=c.toDataURL();a.click()}
$('copy').onclick=async()=>{let msg='Prompt copied';try{await navigator.clipboard.writeText($('prompt').textContent)}catch{$('details').open=true;let r=document.createRange();r.selectNodeContents($('prompt'));getSelection().removeAllRanges();getSelection().addRange(r);msg='Press ⌘C or Ctrl+C'}clearTimeout(timer);$('toast').hidden=false;$('toast').textContent=msg;timer=setTimeout(()=>$('toast').hidden=true,2200)}
const scene=c.parentNode;
$('hero').append(scene);
const initial=[
 {id:'bio',name:'Introduction',icon:'@',text:"I build tools for people who run small music venues. I work mostly with **C#** and **.NET**.\n\nMy favorite part of a release is seeing what the sound crew does with it on a busy night.",linkedin:'',email:''},
 {id:'focus',name:'Current focus',icon:'◎',title:'AI & Automation',text:"I’m testing an **AI agent** that turns a messy set of rehearsal notes into a checklist. I still review every item before it goes to the crew.",flow:true,fold:false},
 {id:'stack',name:'Tech stack',icon:'◇',title:'Tech stack',groups:[['Daily stack',['C#','.NET']],['Web development',['JavaScript','React','Vue.js','HTML','CSS','PHP','Laravel','MySQL']],['Learning',[]]],links:true},
 {id:'away',name:'After hours',icon:'✧',title:'After hours',text:"I take my camera on long walks by the harbor. Most of the photos I keep are of the same three boats in different weather.",fold:true,open:true},
 {id:'footer',name:'Footer',icon:'↗',text:'Made with [GitHub README Optimizer](https://github.com/Dario-Miccinelli/github-readme-optimizer).'}
];
let assets={},noBanner=false;
function localImages(html){
 return html.replace(/src="\.\/(assets\/[\w.-]+)"/g,(_,p)=>'src="data:image/svg+xml;charset=utf-8,'+encodeURIComponent(assets[p])+'"').replaceAll('<a href=', '<a target="_blank" rel="noopener" href=')
}
function message(text){
 clearTimeout(timer);$('toast').hidden=false;$('toast').textContent=text;timer=setTimeout(()=>$('toast').hidden=true,3500)
}
let blocks=structuredClone(initial),selected='stack',mode='Tiles',markdown='',drag=null;
const esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'),format=v=>esc(v).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g,'<a href="$2" target="_blank" rel="noopener">$1</a>').split('\n\n').map(x=>'<p>'+x+'</p>').join('');
function refresh(pulse=false){
 $('current').textContent=names[style];$('toggle').innerHTML=icon(playing?'pause':'play');$('toggle').ariaLabel=playing?'Pause animation':'Play animation';
 const container=$('profile');container.replaceChildren()
 assets={};$('hero').hidden=noBanner;$('current').textContent=noBanner?'None':names[style]
 $('enable').textContent=noBanner?'Use banner':'Hide banner'
 $('motion').textContent=playing?'Motion on':'Still'
 let md=noBanner?[]:['![Profile banner](./assets/banner.'+(playing?'gif':'png')+')'];
 for(const b of blocks){
 if(b.hide)continue;
 let body='',raw='',head=b.title||b.name;
 if(b.id==='bio'){
 let name=$('person').value.trim(),links=[];
 if(/^https:\/\/[^\s)]+$/i.test(b.linkedin))links.push('[Connect on LinkedIn]('+b.linkedin+')');
 if(/^[^\s@()<>]+@[^\s@()<>]+$/.test(b.email))links.push('[Email me](mailto:'+b.email+')')
 let contact=links.join(' · ');raw="# Hi, I'm "+name+'\n\n'+b.text+'\n\n'+contact;
 body='<h2 class="profile-name">Hi, I’m '+esc(name)+'</h2>'+format(b.text)+format(contact).replace(/\[Email me\]\((mailto:[^)]+)\)/,'<a href="$1">Email me</a>')
 }else if(b.groups){
 for(let [title,items] of b.groups){
 if(!items.length)continue;
 body+='<small>'+esc(title)+'</small><div class="badges">';
 raw+='**'+title+'**\n\n';
 for(let item of items){
 body+='<code>'+esc(item)+'</code>';raw+='`'+item+'` '

 }
 body+='</div>';raw+='\n\n'
 }
 if(!raw)continue;
 if(mode==='Tiles'){
  const bundle=linkedStack(b.groups,playing,b.links)
  Object.assign(assets,bundle.files);raw=bundle.markdown;body=localImages(raw)
 }
 }else{body=format(b.text);raw=b.text}
 if(b.id==='focus'&&b.flow){
 assets['assets/agent-flow.svg']=playing?flowSvg:flowSvg.replace(/<style>.*?<\/style>/s,'')
 const image='<img src="./assets/agent-flow.svg" width="100%" alt="">'
 body=localImages(image)+body;raw=image+'\n\n'+raw
 }
 if(!raw.trim())continue
 if(b.id==='footer'){raw='---\n\n'+raw;body='<div class="foot">'+body+'</div>'}
 if(b.title!==undefined){
 if(b.fold){body='<details '+(b.open?'open':'')+'><summary>'+esc(head)+'</summary>'+body+'</details>';raw='<details'+(b.open?' open':'')+'>\n<summary>'+esc(head)+'</summary>\n\n'+raw.trim()+'\n\n</details>'}
 else{body='<h2>'+esc(head)+'</h2>'+body;raw='## '+head+'\n\n'+raw}
 }
 md.push(raw.trim());const el=document.createElement('section');el.dataset.key=b.id;el.innerHTML=body;
 el.onclick=e=>{if(e.target.closest('a'))return;selected=b.id;edit();if(!e.target.closest('summary')&&innerWidth<=760)$('sections').scrollIntoView()};container.append(el)
 if(pulse&&selected===b.id&&!reduced)el.animate([{opacity:.55,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:260})
 }
 markdown=md.join('\n\n')+'\n';
 $('prompt').textContent='Use $github-readme-optimizer to preview this English profile. Preserve all wording, headings and section order. '+(noBanner?'Keep this profile banner-free.':'Use a '+(playing?'moving GIF':'static PNG')+' banner in the '+names[style]+' style'+(style?'':' with the '+$('city').value+' skyline and terminal fields '+JSON.stringify(['person','role','cmd'].map(id=>$(id).value)))+'.')+' Use the attached ZIP for the exact assets, or ask for it if missing. Do not publish.\n\n'+markdown

}
function button(parent,label,fn,cls='',tip=''){let btn=document.createElement('button');btn.textContent=label;btn.className=cls;btn.onclick=fn;btn.title=tip||label;parent.append(btn);return btn}
function div(parent,cls=''){let el=document.createElement('div');el.className=cls;parent.append(el);return el}
function redraw(){edit();refresh(true)}
function edit(){
 const list=$('sections');list.replaceChildren()
 blocks.forEach((b,index)=>{
 const active=b.id===selected,box=div(list,active?'active':''),btn=button(box,'',()=>{selected=active?'':b.id;edit()},'sectionHead',b.name)
 btn.innerHTML='<span class="symbol">'+b.icon+'</span>'+b.name+'<span class="end">'+(b.hide?'Hidden · ':'')+(active?'−':'+')+'</span>';btn.setAttribute('aria-expanded',active)
 if(!active)return
 const ed=div(box,'editor'),tools=div(ed,'row')
 button(tools,b.hide?'Show':'Hide',()=>{b.hide=!b.hide;redraw()})
 if(b.title!==undefined){
 const choices=div(ed,'row group')
 for(const option of ['Heading','Open','Closed'])button(choices,option,()=>{b.fold=option!=='Heading';b.open=option==='Open';redraw()},(b.fold?(b.open?'Open':'Closed'):'Heading')===option?'chosen':'')
 }
 if(b.id==='focus')button(ed,b.flow?'Remove AI graphic':'Add AI graphic',()=>{b.flow=!b.flow;redraw()})
 
 for(let d of [-1,1])button(tools,d<0?'↑':'↓',()=>{blocks.splice(index,1);blocks.splice(index+d,0,b);redraw()},'',d<0?'Move up':'Move down').disabled=!blocks[index+d]
 button(tools,'Reset',()=>{blocks[index]=structuredClone(initial.find(x=>x.id===b.id));if(b.groups)mode='Tiles';redraw()},'end')
 if(b.hide)return
 function field(label,key,large=false){
 let el=document.createElement('label');el.textContent=label;let input=document.createElement(large?'textarea':'input');input.value=key==='person'?$('person').value:b[key];if(large)input.rows=8;input.oninput=()=>{if(key==='person'){$('person').value=input.value;paint()}else b[key]=input.value;refresh()};el.append(input);ed.append(el)
 }
 if(b.id==='bio')field('Full name','person')
 if(b.title!==undefined)field('Heading','title')
 if(b.text!==undefined)field(b.id==='bio'?'Bio':'Text','text',true)
 if(b.id==='bio'){field('LinkedIn URL','linkedin');field('Email','email')}
 if(!b.groups)return
 const opt=div(ed,'row group');for(let m of ['Tiles','Inline code'])button(opt,m,()=>{mode=m;redraw()},mode===m?'chosen':'')
 if(mode==='Tiles')button(ed,b.links?'Docs links on':'Docs links off',()=>{b.links=!b.links;redraw()},b.links?'chosen':'')
 b.groups.forEach(([title,items],g)=>{
 const group=div(ed);div(group,'group').textContent=title;const chips=div(group,'row')
 group.ondragover=e=>e.preventDefault();group.ondrop=e=>{e.preventDefault();if(!drag)return;let [from,item]=drag;drag=null;if(from!==items){from.splice(from.indexOf(item),1);items.push(item);redraw()}}
 items.forEach(item=>{const chip=button(chips,item+' ×',()=>{items.splice(items.indexOf(item),1);redraw()},'pill','Remove '+item);chip.draggable=true;chip.ondragstart=e=>{drag=[items,item];e.dataTransfer.setData('text/plain',item)};chip.ondragend=()=>drag=null})
 const row=div(group,'row add'),add=document.createElement('input');add.placeholder='Add or move a skill';add.ariaLabel=title;add.maxLength=36;row.append(add)
 function insert(){const item=add.value.trim();if(!item)return;for(let [,arr] of b.groups){let n=arr.findIndex(v=>v.toLowerCase()===item.toLowerCase());if(n>=0)arr.splice(n,1)}items.push(item);redraw();document.querySelectorAll('.add input')[g].focus()}
 button(row,'+',insert,'','Add to '+title);add.onkeydown=e=>{if(e.key==='Enter')insert()}
 })
 div(ed,'hint').textContent='Drag skills between groups or type an existing skill to move it. Empty groups stay hidden.'
 })
}
$('editBanner').onclick=$('hero').onclick=()=>{$('stage').insertBefore(scene,$('stage').lastElementChild);$('banner').showModal()}
$('done').onclick=()=>$('banner').close()
$('banner').onclose=()=>{$('hero').append(scene);edit();refresh()}
$('theme').onclick=()=>{$('theme').textContent=$('paper').classList.toggle('light')?'Dark':'Light'}
$('motion').onclick=$('toggle').onclick=()=>$('play').click()
$('blank').onclick=()=>{
 if(!confirm('Replace this draft with an empty profile? Download a ZIP first to keep your work.'))return
 noBanner=true;mode='Tiles';selected='bio'
 for(const id of ['person','role','cmd']){$(id).value='';$(id).defaultValue=''}
 for(const b of initial){
  if('text' in b)b.text=''
  if(b.groups)b.groups.forEach(g=>g[1]=[])
  if(b.id==='focus'){b.title='Current focus';b.flow=false}
  if(b.id==='footer')b.hide=true
 }
 blocks=structuredClone(initial);redraw();paint()
}
$('enable').onclick=()=>{noBanner=!noBanner;refresh()}
$('export').onclick=async()=>{
 if(ready&&playing&&!noBanner&&images.length===1)return message('Retry the banner or switch to Still before exporting.')
 if(!ready)return message('Wait for the banner to finish loading.')
 if(!blocks.find(x=>x.id==='bio').hide&&!$('person').value.trim())return message('Add your name in Introduction.')
 if(!markdown.trim())return message('Add content before exporting.')
 const files={...assets,'README.md':markdown}
 if(!noBanner){
  if(playing)files['assets/banner.gif']=animatedBanner(data[style?style+3:$('city').selectedIndex][3])
  else files['assets/banner.png']=Uint8Array.from(atob(c.toDataURL().split(',')[1]),x=>x.charCodeAt(0))
 }
 saveFile(zipFiles(files),'profile.zip')
 message('ZIP prepared locally. Review the files before publishing.')
}
$('save').onclick=()=>{if(ready)c.toBlob(blob=>saveFile(blob,'banner.png'))}
edit()

load(0);requestAnimationFrame(tick)
