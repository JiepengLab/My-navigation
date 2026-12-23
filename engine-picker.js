// Enhance the site's existing select. Values and persistence stay with each homepage.
function enginePicker(select,input){
 const glyphs={
 paw:'<ellipse cx="4" cy="10" rx="2.3" ry="3.2" transform="rotate(-15 4 10)"/><ellipse cx="9.1" cy="5.4" rx="2.25" ry="3.4"/><ellipse cx="15.1" cy="5.4" rx="2.25" ry="3.4"/><ellipse cx="20" cy="10" rx="2.3" ry="3.2" transform="rotate(15 20 10)"/><path d="M7 13q5-7 10 0c3 3 5 7 1 8.5-2 .7-4-.7-6-.7s-4 1.4-6 .7c-4-1.5-2-5.5 1-8.5Z"/><text x="12" y="19" font-size="7" text-anchor="middle" fill="white" font-family="Arial" font-weight="bold">du</text>',
 google:'<path fill="#4285f4" d="M22 12q0-1-.2-2H12v4h5.7a5 5 0 0 1-2.1 3.1l3.2 2.5Q22 17 22 12"/><path fill="#34a853" d="M12 22q4 0 6.8-2.4l-3.2-2.5a6 6 0 0 1-9.3-3.2l-3.4 2.6A10 10 0 0 0 12 22"/><path fill="#fbbc05" d="M6.3 13.9a6 6 0 0 1 0-3.8L2.9 7.5a10 10 0 0 0 0 9Z"/><path fill="#ea4335" d="M6.3 10.1a6 6 0 0 1 9.8-2.5l3-2.8A10 10 0 0 0 2.9 7.5Z"/>',
 bing:'<path d="M5 2q0-1 1-.6l4.5 2v13L5 20Z"/><path d="m12 7 6 2.7q4 2 2 6l-9 6q-3 2-6-1l12-8-3-1Z" opacity=".85"/>',
 scholar:'<path d="M1 9 12 3l11 6-11 6zm5 4 6 3.5 6-3.5v5q-6 5-12 0zm15-1 1-.6V18h-1Z"/>',
 code:'<path stroke="currentColor" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" d="M7 6 1.5 12 7 18m10-12 5.5 6-5.5 6M14 3l-4 18"/>',
  pubmed:'<path d="M2 4q5-1 9 2v15q-4-3-9-2zm20 0q-5-1-9 2v15q4-3 9-2z"/><path fill="none" stroke="white" stroke-width="1.4" d="M5 15V8l3 3 3-3v7m2 0V8l3 3 3-3v7"/>'
 };
 const marks={
  '百度':['paw','#315bea','#80aaff'],'谷歌':['google'],'必应':['bing','#007d91','#50c9d5'],
  '谷歌学术':['scholar','#386ed8','#87afff'],'GitHub':['code','#24292f','#dee6ee'],'PubMed':['pubmed','#2463a5','#7dacdb']
 };
 const toggle=document.createElement('button'),menu=document.createElement('div');
 toggle.type='button';toggle.id='engineToggle';toggle.setAttribute('aria-controls','engineMenu');
 menu.id='engineMenu';menu.setAttribute('role','group');menu.setAttribute('aria-label','选择搜索引擎');
 const buttons=Array.from(select.options,option=>{
  const button=document.createElement('button');button.type='button';
  const icon=document.createElementNS('http://www.w3.org/2000/svg','svg');
  icon.setAttribute('viewBox','0 0 24 24');icon.setAttribute('aria-hidden','true');
  const [symbol,day,night]=marks[option.text];
  if(day){icon.style.setProperty('--brand',day);icon.style.setProperty('--night',night)}
  icon.innerHTML=glyphs[symbol];button.append(icon,option.text);
  button.onclick=()=>{
   select.value=option.value;select.dispatchEvent(new Event('change',{bubbles:true}));
   close();input.focus({preventScroll:true});
  };
  return button
 });
 menu.append(...buttons);
 function close(){menu.hidden=true;toggle.setAttribute('aria-expanded','false')}
 function refresh(){
  const index=select.selectedIndex;
  if(index<0)return;
  const name=select.options[index].text;
  toggle.replaceChildren(buttons[index].firstElementChild.cloneNode(true));
  toggle.title=name+' · 切换搜索引擎';toggle.setAttribute('aria-label',toggle.title);
  buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
 }
 function open(){menu.hidden=false;toggle.setAttribute('aria-expanded','true');buttons[select.selectedIndex].focus({preventScroll:true})}
 toggle.onclick=()=>menu.hidden?open():close();
 toggle.onkeydown=e=>{if(e.key==='ArrowDown'){e.preventDefault();open()}};
 menu.onkeydown=e=>{
  const verticalStep=buttons.length>3?3:1;
  const step={ArrowRight:1,ArrowLeft:-1,ArrowUp:-verticalStep,ArrowDown:verticalStep}[e.key];
  if(!step)return;
  e.preventDefault();buttons[(buttons.indexOf(e.target)+step+buttons.length)%buttons.length].focus();
 };
 const outside=e=>{if(!menu.hidden&&!menu.contains(e.target)&&!toggle.contains(e.target))close()};
 document.addEventListener('pointerdown',outside,true);document.addEventListener('focusin',outside);
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&!menu.hidden){e.preventDefault();e.stopPropagation();close();toggle.focus()}
 },true);
 select.addEventListener('change',refresh);
 close();refresh();select.hidden=true;select.after(toggle,menu);
 return {refresh,close}
}
