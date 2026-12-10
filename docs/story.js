(() => {
const copy={
zh:{label:'互动示例',titles:['这句话，后来去哪了？','找回昨天留下的事','今天，接着这一步'],body:['昨天还记得要测旧链接。后来聊起按钮、配色和上线时间，那句提醒就埋进了记录里。','扫描这段对话，ChatPM 找到那句提醒，整理成一张候选任务卡。你决定是否跟进。','把任务加入进行中。试着点一次 Proceed，看看示例里的测试结果怎样写回同一张卡。'],source:'登录页改版',quote:'切换登录页前，记得测一下旧链接',reply:'好，先把按钮文案定下来',later:'新版准备周五上线',task:'测试旧登录链接',next:'打开旧链接，检查跳转',after:'核对跳转后的页面',go:'试一次 Proceed →',done:'✓ 已记录跳转结果',foot:'示例对话',nav:'切换场景'},
en:{label:'Interactive example',titles:['Where did that reminder go?','Recover the loose end','Pick up at the next step'],body:['Yesterday you remembered to test the old link. Then came button copy, colors and launch dates. The reminder slipped out of view.','Scan the chat. ChatPM turns that reminder into a pending task. You choose what to follow up on.','Move the task into progress. Try Proceed to see the sample result written back to the same card.'],source:'Login redesign',quote:'Before switching login pages, test the old link',reply:'Sure. Let’s settle the button copy first',later:'Friday works for launch',task:'Test the old login link',next:'Open the old link and check the redirect',after:'Check the destination page',go:'Try Proceed →',done:'✓ Redirect result saved',foot:'Sample chat',nav:'Choose a scene'}};
class ChatStory extends HTMLElement{
connectedCallback(){
this.index=0;this.advanced=false;
this.langWatch=new MutationObserver(()=>this.draw());this.langWatch.observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
this.scroll=()=>{if(this.frame)return;this.frame=requestAnimationFrame(()=>{this.frame=0;this.sync()})};
window.addEventListener('scroll',this.scroll,{passive:true});window.addEventListener('resize',this.scroll);this.draw()
}
disconnectedCallback(){this.langWatch.disconnect();window.removeEventListener('scroll',this.scroll);window.removeEventListener('resize',this.scroll);cancelAnimationFrame(this.frame)}
draw(){
const t=this.t=copy[document.documentElement.lang.startsWith('en')?'en':'zh'];
this.innerHTML='<div class="cs-layout"><div class="cs-sticky"><div class="cs-stage"><div class="cs-meta"><span>'+t.label+'</span><b></b></div><div class="cs-scene"></div><nav aria-label="'+t.nav+'">'+t.titles.map((s,i)=>'<button aria-label="'+s+'" data-jump="'+i+'">0'+(i+1)+'</button>').join('')+'</nav></div></div><div class="cs-chapters">'+t.titles.map((s,i)=>'<article><small>0'+(i+1)+' / 03</small><h3>'+s+'</h3><p>'+t.body[i]+'</p></article>').join('')+'</div></div>';
this.querySelectorAll('[data-jump]').forEach((b,i)=>b.onclick=()=>{const a=this.querySelectorAll('article')[i],r=a.getBoundingClientRect();window.scrollBy({top:r.top+r.height/2-this.line(),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})});
this.render();this.scroll()
}
line(){return innerHeight*(innerWidth<=760?.74:.5)}
sync(){
const centers=Array.from(this.querySelectorAll('article'),a=>{const r=a.getBoundingClientRect();return r.top+r.height/2});
if(!centers.length)return;
const y=this.line(), segment=y<centers[1]?0:1;
const p=segment+Math.max(0,Math.min(1,(y-centers[segment])/(centers[segment+1]-centers[segment])));
const index=Math.round(p);
if(this.index!==index){this.index=index;this.render()}
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const phase=reduced?index:p;
const clamp=x=>Math.max(0,Math.min(1,x));
const morph=clamp((phase-.40)/.58),bury=clamp(phase/.33),compact=innerWidth<=760;
const vars={
'--cs-bury':(bury*(compact?-34:-55))+'px',
'--cs-sheet-opacity':1-morph,'--cs-sheet-offset':(-morph*40)+'px',
'--cs-source-y':(-morph*(compact?58:80))+'px','--cs-source-scale':1-.17*morph,
'--cs-card-y':(1-morph)*54+'px','--cs-card-opacity':morph,
'--cs-source-turn':(-3*(1-morph))+'deg'};
for(const [key,value] of Object.entries(vars))this.style.setProperty(key,value);
}
render(){
const i=this.index,t=this.t,scene=this.querySelector('.cs-scene');this.dataset.scene=i;
this.querySelector('.cs-meta b').textContent='0'+(i+1)+' / 03';
this.querySelectorAll('[data-jump]').forEach((b,n)=>b.setAttribute('aria-current',n===i?'step':'false'));
this.querySelectorAll('article').forEach((a,n)=>a.classList.toggle('cs-active',n===i));
if(!scene.firstChild){
scene.innerHTML='<div class="cs-sheet"><small>'+t.foot+' / '+t.source+'</small></div><blockquote class="cs-origin">'+t.quote+'</blockquote><div class="cs-later"><p>'+t.reply+'</p><p>'+t.later+'</p></div><div class="cs-summary"><div class="cs-wire">↓</div><div class="cs-card"><small></small><strong>'+t.task+'</strong><div class="cs-step"></div><button class="cs-proceed"></button></div></div>';
scene.querySelector('.cs-proceed').onclick=()=>{this.advanced=true;this.render()};
}
scene.querySelector('.cs-card small').textContent=i===2?'🚧 In Progress':'🚥 Pending';
scene.querySelector('.cs-step').textContent='👣 Steps ['+(i===2&&this.advanced?'1':'0')+'/2] · '+(i===2&&this.advanced?t.after:t.next);
const go=scene.querySelector('.cs-proceed');go.hidden=i!==2;go.disabled=this.advanced;go.textContent=this.advanced?t.done:t.go;
scene.querySelector('.cs-summary').setAttribute('aria-hidden',i===0?'true':'false');

}
}
customElements.define('chatpm-story',ChatStory)
})();
