(() => {
  const words = {
    zh: ['你的 AI 对话任务经理','聊了半天，','漏了哪件事？','新版准备上线了。昨天那句「记得测一下旧链接」，还有人记得吗？ChatPM 把对话里没做完的事留下，明早打开就能接着做。','找回那条待办','亲手试一次','发布前检查','昨天 18:42','切换登录页前，','记得测一下旧链接。','今天 09:10','新版登录页做好了','今天 09:18','发布说明也更新一下？','待跟进'],
    en: ['A task manager for your AI chats','Long chat.','What slipped?','The new login page is ready to ship. Did anyone test the old link? ChatPM keeps track of unfinished work in your chats, so tomorrow you know where to start.','Find the loose end','Try it yourself','Launch checklist','Yesterday, 18:42','Before we switch login pages,','test the old link.','Today, 09:10','The new login page is ready','Today, 09:18','Update the release notes too?','To follow up']
  };
  class ChatPMHero extends HTMLElement {
    connectedCallback() {
      const render = () => {
        const t=words[document.documentElement.lang.startsWith('en')?'en':'zh'];
        this.innerHTML = '<section class="hp"><div class="hp-copy"><p class="hp-k">'+t[0]+'</p><h1>'+t[1]+'<br><em>'+t[2]+'</em></h1><p class="hp-desc">'+t[3]+'</p><div class="hp-actions"><a href="#story">'+t[4]+' <span>↓</span></a><a href="#play">'+t[5]+' ↗</a></div></div><div class="hp-art" role="img" aria-label="'+t[6]+' · '+t[8]+t[9]+'"><div class="hp-orbit"></div><div class="hp-paper p3"><small>'+t[12]+'</small><b>'+t[13]+'</b></div><div class="hp-paper p2"><small>'+t[10]+'</small><b>'+t[11]+'</b></div><div class="hp-paper p1"><small><i></i>'+t[6]+' <time>'+t[7]+'</time></small><strong>'+t[8]+'<br><mark>'+t[9]+'</mark></strong><div class="hp-foot"><span>↳</span> '+t[14]+'<div class="hp-bars"></div></div></div></div></section>';
      };
      render();
      this.observer=new MutationObserver(render);this.observer.observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
      this.update=()=>{const rect=this.getBoundingClientRect();const progress=Math.min(1,Math.max(0,-rect.top/rect.height));this.style.setProperty('--peel',progress.toFixed(3))};
      addEventListener('scroll',this.update,{passive:true});this.update();
    }
    disconnectedCallback(){this.observer.disconnect();removeEventListener('scroll',this.update)}
  }
  customElements.define('chatpm-hero',ChatPMHero)
})();
