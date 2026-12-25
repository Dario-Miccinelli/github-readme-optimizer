// Shared by the browser editor and the offline Node command.
function linkedStack(groups, motion=true, links=true) {
 const docs={
 'c#':'learn.microsoft.com/en-us/dotnet/csharp/', '.net':'dotnet.microsoft.com/',
 javascript:'developer.mozilla.org/en-US/docs/Web/JavaScript',react:'react.dev/', 'vue.js':'vuejs.org/',
 html:'developer.mozilla.org/en-US/docs/Web/HTML', css:'developer.mozilla.org/en-US/docs/Web/CSS',
 php:'www.php.net/', laravel:'laravel.com/', mysql:'dev.mysql.com/doc/',
 python:'docs.python.org/3/',typescript:'www.typescriptlang.org/docs/',rust:'doc.rust-lang.org/',
 go:'go.dev/doc/', 'node.js':'nodejs.org/docs/latest/api/',docker:'docs.docker.com/',postgresql:'www.postgresql.org/docs/'
 }
 const colors=['#62f3df','#bc9bff','#ffdf77','#67e3ff','#6ae4b2','#ff9e7b','#86b2ff','#c8c0ff','#ff8686','#63d4fb']
 const escape=v=>v.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
 const files={}, rows=[]
 let count=0
 groups.forEach(([group,items],g)=>{
  if(!items.length)return
  const cols=g===0?2:4,w=g===0?500:240,h=g===0?108:84
  rows.push('<img src="./assets/group-'+g+'.svg" width="100%" alt="'+escape(group)+'"><br>')
  files['assets/group-'+g+'.svg']='<svg xmlns="http://www.w3.org/2000/svg" width="976" height="42" viewBox="0 0 976 42"><rect width="976" height="42" rx="8" fill="#0d152c"/><text x="14" y="28" fill="#bbaaff" font-size="19" letter-spacing="3" font-family="monospace">'+escape(group.toUpperCase())+'</text></svg>'
  items.forEach((value,i)=>{
   const label=escape(value),key=value.toLowerCase(),url=links&&Object.hasOwn(docs,key)?'https://'+docs[key]:''
   const path='assets/tech-'+(++count)+'.svg',color=colors[(count-1)%colors.length]
   const css=motion?'<style>@media(prefers-reduced-motion:no-preference){.flow{stroke-dasharray:44 240;animation:run 4s linear -'+(count*.4).toFixed(1)+'s infinite}@keyframes run{to{stroke-dashoffset:-284}}}</style>':''
   let body='<rect x="1" y="1" width="'+(w-2)+'" height="'+(h-2)+'" rx="14" fill="#0d152c" stroke="#313b5a" stroke-width="2"/>'
   const traces=!g&&value.length<=5
   if(traces)for(const d of [-1,1])body+='<g transform="translate(250 54) scale('+d+' 1)" stroke-width="2" fill="none"><path d="M72 0h26l24 -24h76m-97 34h36l13 13h68" stroke="#324665"/><path class="flow" d="M72 0h26l24 -24h76" stroke="'+color+'"/></g>'
   else body+='<path class="flow" d="M16 '+(h-10)+'H'+(w-16)+'" stroke="'+color+'" stroke-width="2"/>'
   const size=Math.min(g?26:40,(w-54)/(value.length*.65))
   body+='<text x="'+w/2+'" y="'+(h/2+size*.3)+'" fill="'+color+'" font-family="monospace" font-size="'+size+'" text-anchor="middle" font-weight="bold">'+label+'</text>'
   if(url)body+='<path d="M'+(w-27)+' 25l10 -10m-9 0h9v9" stroke="#95a0bc" stroke-width="2" fill="none"/>'
   files[path]='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'">'+css+body+'</svg>'
   const img='<img width="'+(g?24:49)+'%" alt="'+label+'" src="./'+path+'">'
   rows.push((url?'<a href="'+url+'">'+img+'</a>':img)+((i+1)%cols===0?'<br>':''))
  })
  rows.push('\n\n')
 })
 return {files,markdown:rows.join('').trim()}
}
if(typeof module!=='undefined')module.exports=linkedStack
