/* Mobile navigation layer; existing story state and page handlers remain authoritative. */
(() => {
  const home = document.getElementById('v56Home');
  if (!home || typeof showPage !== 'function') return;
  const mobile = matchMedia('(max-width:680px)');
  const navigate = id => { showPage(id); window.scrollTo({top:0, behavior:'auto'}); };
  const thumbnailGrid=document.getElementById('writerChapterThumbnailGrid');
  const thumbnailHeading=thumbnailGrid?.closest('.writer-chapter-previews')?.querySelector('.chapter-outline-heading');
  if(thumbnailGrid && thumbnailHeading){
    const toggle=document.createElement('button');toggle.type='button';toggle.className='sec mugma-thumbnail-toggle';
    toggle.setAttribute('aria-controls',thumbnailGrid.id);
    const setExpanded=expanded=>{thumbnailGrid.hidden=!expanded;toggle.setAttribute('aria-expanded',String(expanded));toggle.textContent=expanded?'▴ Hide thumbnails':'▾ Show thumbnails';};
    toggle.addEventListener('click',()=>setExpanded(thumbnailGrid.hidden));
    thumbnailHeading.append(toggle);setExpanded(false);
    const studio=document.getElementById('writingStudioPage');
    if(studio){
      const open=document.createElement('button');open.type='button';open.className='sec mugma-open-thumbnails';open.textContent='▤ Chapter thumbnails';
      open.addEventListener('click',()=>{navigate('chapter-workspace');setExpanded(true);thumbnailHeading.scrollIntoView({block:'start',behavior:'auto'});toggle.focus({preventScroll:true});});
      const reader=studio.querySelector('.reader-nav');if(reader)reader.insertAdjacentElement('beforebegin',open);
    }
  }
  const shortcuts = document.createElement('nav');
  shortcuts.id = 'mugmaMobileShortcuts';
  shortcuts.setAttribute('aria-label','Quick access');
  const items = [
    ['✦','New Story','story-generator'], ['▤','Chapters','chapter-workspace'],
    ['✎','Writing Studio','writingStudioPage'], ['▣','Library','story-library-panel']
  ];
  for (const [icon,label,id] of items) {
    const b=document.createElement('button'); b.type='button';
    const s=document.createElement('span'); s.textContent=icon; s.setAttribute('aria-hidden','true');
    b.append(s,document.createTextNode(label)); b.addEventListener('click',()=>navigate(id)); shortcuts.append(b);
  }
  const heading=home.querySelector('h2');
  if (heading) heading.insertAdjacentElement('afterend',shortcuts);
  const bottom=document.createElement('nav'); bottom.id='mugmaMobileBottom'; bottom.setAttribute('aria-label','Mobile navigation');
  const menu=document.createElement('dialog'); menu.className='mugma-mobile-more';
  const title=document.createElement('h2');title.textContent='More';menu.append(title);
  for(const [label,id] of [['Story Generator','story-generator'],['Chapter Workspace','chapter-workspace'],['Export Studio','exportStudioPage'],['History and Activity','activity-log']]){
    const b=document.createElement('button');b.type='button';b.textContent=label;b.addEventListener('click',()=>{menu.close();navigate(id)});menu.append(b);
  }
  const close=document.createElement('button');close.type='button';close.textContent='Close';close.addEventListener('click',()=>menu.close());menu.append(close);document.body.append(menu);
  for (const [icon,label,id] of [['⌂','Home','v56Home'],['✎','Studio','writingStudioPage'],['▣','Library','story-library-panel'],['☰','More',null]]) {
    const b=document.createElement('button'); b.type='button'; if(id)b.dataset.page=id;
    const s=document.createElement('span');s.textContent=icon;s.setAttribute('aria-hidden','true');
    b.append(s,document.createTextNode(label));
    b.addEventListener('click',()=>{
      if(id){navigate(id);return;}
      if(!menu.open)menu.showModal();
    });
    bottom.append(b);
  }
  document.body.append(bottom);
  const update=()=>{const current=document.querySelector('.app-page:not(.hidden)');for(const b of bottom.querySelectorAll('button[data-page]')){if(current&&current.id===b.dataset.page)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');}};
  new MutationObserver(update).observe(home.parentElement,{subtree:true,attributes:true,attributeFilter:['class']});
  const visibility=()=>{shortcuts.hidden=!mobile.matches;bottom.hidden=!mobile.matches;};
  mobile.addEventListener('change',visibility); visibility();update();
})();