/* Enhances the existing self-contained interactive reading export. */
(() => {
  const render = window.mugma65Render;
  if (typeof render !== 'function') return;
  function readerEnhancement() {
    const main = document.getElementById('main'), contents = document.getElementById('contents');
    if (!main || !contents) return;
    const sections = [...main.querySelectorAll(':scope > section[id]')];
    const header = document.querySelector('header');
    if (!header || !sections.length) return;
    const nav = document.createElement('aside'); nav.id='mugmaReaderContents'; nav.setAttribute('aria-label','Table of contents');
    nav.append(contents); document.body.insertBefore(nav,main);
    const button=(text,label,fn)=>{const b=document.createElement('button');b.type='button';b.textContent=text;b.setAttribute('aria-label',label);b.title=label;b.addEventListener('click',fn);header.append(b);return b};
    const toc=button('☰','Toggle contents',()=>{const open=nav.classList.toggle('open');toc.setAttribute('aria-expanded',String(open))});
    toc.setAttribute('aria-controls',nav.id);toc.setAttribute('aria-expanded','false');
    let active=0;const links=[...contents.querySelectorAll('a[href^="#"]')];
    function select(i,move){active=Math.max(0,Math.min(sections.length-1,i));links.forEach((a,n)=>{if(n===active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')});if(move)sections[active].scrollIntoView({block:'start'});}
    links.forEach((a,i)=>a.addEventListener('click',()=>{select(i,false);if(innerWidth<=700){nav.classList.remove('open');toc.setAttribute('aria-expanded','false')}}));
    button('‹','Previous chapter',()=>select(active-1,true));button('›','Next chapter',()=>select(active+1,true));
    const key='mugma-reader:'+document.title+':'+sections.map(s=>s.textContent.length).join(',');
    const store=(k,v)=>{try{localStorage.setItem(key+':'+k,v)}catch{}};
    const load=k=>{try{return localStorage.getItem(key+':'+k)}catch{return null}};
    button('⚑','Bookmark position',()=>{store('bookmark',String(window.scrollY));store('chapter',String(active))});
    button('⌕','Search story',()=>{const q=prompt('Find text in this story:');if(q&&window.find)window.find(q)});
    button('⛶','Full screen',()=>{if(document.fullscreenElement)document.exitFullscreen?.();else document.documentElement.requestFullscreen?.()});
    const theme=document.getElementById('theme');if(theme){const saved=load('theme');if(saved&&[...theme.options].some(o=>o.value===saved)){theme.value=saved;theme.dispatchEvent(new Event('change'))}theme.addEventListener('change',()=>store('theme',theme.value));}
    let timer;window.addEventListener('scroll',()=>{clearTimeout(timer);timer=setTimeout(()=>{store('position',String(window.scrollY));let i=0;sections.forEach((s,n)=>{if(s.getBoundingClientRect().top<innerHeight*.35)i=n});select(i,false)},180)},{passive:true});
    const pos=Number(load('position'));if(Number.isFinite(pos)&&pos>0)requestAnimationFrame(()=>window.scrollTo(0,pos));select(Number(load('chapter'))||0,false);
  }
  const css=`@media screen{#mugmaReaderContents{position:fixed;left:0;top:0;bottom:0;width:min(280px,85vw);overflow:auto;z-index:20;padding:14px;background:var(--reader-bg,#211b30);transform:translateX(-105%);transition:transform .18s ease}#mugmaReaderContents.open{transform:translateX(0)}#mugmaReaderContents #contents{margin:0;max-height:none}#mugmaReaderContents a[aria-current]{font-weight:bold;text-decoration:underline}header button{min-width:40px}#main{min-width:0}@media(min-width:701px){body:has(#mugmaReaderContents.open) #main{margin-left:280px}}@media(prefers-reduced-motion:reduce){#mugmaReaderContents{transition:none}}}`;
  window.mugma65Render=function(...args){
    const html=render.apply(this,args);
    if(!args[4])return html;
    const style='<style>'+css+'</style>';
    const script='<script>('+readerEnhancement.toString()+')();<\/script>'.replace('<\\/script>','</script>');
    return html.replace('</head>',style+'</head>').replace('</body>',script+'</body>');
  };
})();