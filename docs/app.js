const words = {
  zh: {demo:'试玩',guide:'使用手册',try:'现在，换你接手',trySub:'在示例对话里亲手找回旧链接测试，点 Proceed 看检查结果写回原卡',common:'等下，我还有件事…',items:[['灵感冒出来，又聊丢了？','你说过「回头拿两个客户试一下」，随后又聊了半小时定价。扫描原对话，ChatPM 会把这种有行动意向的事列入 Pending，由你决定要不要做。'],['三个 chat 同时开工，哪件还差一步？','打开「管理 Chat」，展开任一对话，就能看到每张卡做到了哪一步。把眼下最重要的任务固定起来，下次从这里接着做。'],['需要把聊天记录交给谁？','任务卡保存在你的 Mac 上，扫描和推进使用你自己的 Codex 账号与模型配置。']],install:'把昨天的事接回来',availability:'Apple 芯片 Mac · 需要 Codex 桌面端 · 试用版尚未公证',get:'下载 Mac 试用版 ↓'},
  en: {demo:'Demo',guide:'User guide',try:'Your turn to pick it up',trySub:'Find the old-link test in a sample chat. Press Proceed and watch the result land on the same card.',common:'One more thing…',items:[['Where did that idea go?','You said “let’s try it with two customers,” then spent half an hour discussing pricing. Scan the original chat to find ideas you meant to act on. You decide which pending tasks to keep.'],['Three chats open. Which one needs you?','Open the chat manager and expand a conversation to see where each task stands. Pin the task you want to come back to first.'],['Where does my work live?','Your cards stay on your Mac. Scans and task updates run through your own Codex account and model configuration.']],install:'Pick up where you left off',availability:'Apple silicon Mac · Requires Codex desktop · Preview, not notarized',get:'Get the Mac preview ↓'}
};
const frame = document.querySelector('#sim');
function render(lang){
  const copy = words[lang];
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  document.title = lang === 'zh' ? 'ChatPM · 聊了半天，漏了哪件事？' : 'ChatPM · What slipped through?';
  document.querySelectorAll('[data-t]').forEach(el => el.textContent = copy[el.dataset.t]);
  document.querySelectorAll('.guide').forEach(el => el.href = 'guide.html?lang='+lang);
  document.querySelectorAll('[data-lang]').forEach(el => el.setAttribute('aria-pressed', String(el.dataset.lang === lang)));
  const openIndex = [...document.querySelectorAll('#answers details')].findIndex(el => el.open);
  document.querySelector('#answers').replaceChildren(...copy.items.map(([title,body],i) => {
    const item=document.createElement('details'), summary=document.createElement('summary'),p=document.createElement('p');
    item.open = openIndex === i; summary.textContent=title; p.textContent=body; item.append(summary,p); return item;
  }));
  if(frame.hasAttribute('src')) frame.contentWindow.postMessage({type:'chatpm-language',lang}, location.origin);
  else frame.src='demo/index.html?lang='+lang;
}
frame.addEventListener('load',()=>{ const body=frame.contentDocument?.body; if(body){ const fit=()=>frame.style.height=Math.ceil(body.getBoundingClientRect().height)+'px'; new ResizeObserver(fit).observe(body); fit(); }});
document.querySelectorAll('[data-lang]').forEach(el=>el.onclick=()=>{ const lang=el.dataset.lang; localStorage.setItem('chatpm-lang',lang);const u=new URL(location);u.searchParams.set('lang',lang); history.replaceState(null,'',u);render(lang); });
const requested = new URLSearchParams(location.search).get('lang') || localStorage.getItem('chatpm-lang') || navigator.language;
render(requested.startsWith('zh')?'zh':'en');
function reading(){ document.querySelector('#reading').style.transform='scaleX('+ Math.min(1, scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)) +')'; }
addEventListener('scroll',reading,{passive:true});reading();
