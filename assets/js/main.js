/* ===== reveal on scroll ===== */
const reveals = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
},{threshold:.15});
reveals.forEach(r=>io.observe(r));

/* ===== mobile nav ===== */
const burgerBtn=document.getElementById('burgerBtn');
const mobileNav=document.getElementById('mobileNav');
if(burgerBtn && mobileNav){
  burgerBtn.addEventListener('click',()=>mobileNav.classList.toggle('open'));
}

/* ===== hero slider (home page) ===== */
const heroDotsWrap=document.getElementById('heroDots');
if(heroDotsWrap){
  const heroDots=[...heroDotsWrap.children];
  let heroIdx=0;
  function setHero(i){
    heroIdx=(i+heroDots.length)%heroDots.length;
    heroDots.forEach((d,j)=>d.classList.toggle('active',j===heroIdx));
  }
  const heroPrev=document.getElementById('heroPrev');
  const heroNext=document.getElementById('heroNext');
  if(heroPrev) heroPrev.addEventListener('click',()=>setHero(heroIdx-1));
  if(heroNext) heroNext.addEventListener('click',()=>setHero(heroIdx+1));
  heroDots.forEach((d,i)=>d.addEventListener('click',()=>setHero(i)));
  setInterval(()=>setHero(heroIdx+1),6000);
}

/* ===== services carousel (home page) — seamless infinite loop via cloned cards ===== */
const svcTrack=document.getElementById('svcTrack');
const svcTrackWrap=document.querySelector('.svc-track-wrap');
if(svcTrack && svcTrackWrap){
  const originalCards=[...svcTrack.children];
  const svcN=originalCards.length;
  const svcGap=22;

  // build one clone set before and one after, so sliding past either end always
  // reveals content identical to the real set — the loop never "runs out" of cards
  const fragBefore=document.createDocumentFragment();
  const fragAfter=document.createDocumentFragment();
  originalCards.forEach(card=>{
    const cloneBefore=card.cloneNode(true);
    cloneBefore.classList.remove('reveal');
    fragBefore.appendChild(cloneBefore);
    const cloneAfter=card.cloneNode(true);
    cloneAfter.classList.remove('reveal');
    fragAfter.appendChild(cloneAfter);
  });
  svcTrack.insertBefore(fragBefore, svcTrack.firstChild);
  svcTrack.appendChild(fragAfter);

  let svcIndex=svcN; // start on the first real card
  let svcLocked=false;

  function svcStep_(){
    const cardWidth=svcTrack.children[0].getBoundingClientRect().width;
    return cardWidth+svcGap;
  }
  function svcFitWidth(){
    // constrain the visible viewport to a whole number of cards, so the edge
    // card is never partially cut off — it's either fully shown or fully hidden
    svcTrackWrap.style.width=''; // reset first so clientWidth reflects the natural available space
    const availWidth=svcTrackWrap.clientWidth;
    const step=svcStep_();
    const visibleCount=Math.max(1, Math.floor((availWidth+svcGap)/step));
    svcTrackWrap.style.width=(visibleCount*step-svcGap)+'px';
  }
  function svcGoTo(index, animate){
    svcTrack.style.transition = animate ? 'transform .45s cubic-bezier(.2,.7,.2,1)' : 'none';
    svcTrack.style.transform=`translateX(-${index*svcStep_()}px)`;
  }
  function svcNormalize(){
    if(svcIndex>=svcN*2){
      svcIndex-=svcN;
      svcGoTo(svcIndex,false);
      svcTrack.offsetHeight; // force reflow so the next transition re-enables cleanly
    }else if(svcIndex<svcN){
      svcIndex+=svcN;
      svcGoTo(svcIndex,false);
      svcTrack.offsetHeight;
    }
  }
  function svcMove(direction){
    if(svcLocked) return;
    svcLocked=true;
    svcIndex+=direction;
    svcGoTo(svcIndex,true);
    setTimeout(()=>{ svcNormalize(); svcLocked=false; },460);
  }

  const svcPrev=document.getElementById('svcPrev');
  const svcNext=document.getElementById('svcNext');
  if(svcPrev) svcPrev.addEventListener('click',()=>svcMove(-1));
  if(svcNext) svcNext.addEventListener('click',()=>svcMove(1));
  window.addEventListener('resize', ()=>{ svcFitWidth(); svcGoTo(svcIndex,false); });
  svcFitWidth();
  svcGoTo(svcIndex,false);
}

/* ===== success story nav (home page) — sliding transition, loops on same content ===== */
const storyPrev=document.getElementById('storyPrev');
const storyNext=document.getElementById('storyNext');
const storyCard=document.querySelector('.success-card');
if(storyCard && (storyPrev || storyNext)){
  let storyAnimating=false;
  function playStorySlide(direction){
    if(storyAnimating) return;
    storyAnimating=true;
    const outX = direction==='next' ? -48 : 48;
    const inX  = direction==='next' ? 48 : -48;
    storyCard.style.transition='transform .32s ease, opacity .32s ease';
    storyCard.style.transform=`translateX(${outX}px)`;
    storyCard.style.opacity='0';
    setTimeout(()=>{
      storyCard.style.transition='none';
      storyCard.style.transform=`translateX(${inX}px)`;
      requestAnimationFrame(()=>{
        requestAnimationFrame(()=>{
          storyCard.style.transition='transform .32s ease, opacity .32s ease';
          storyCard.style.transform='translateX(0)';
          storyCard.style.opacity='1';
          setTimeout(()=>{ storyAnimating=false; }, 330);
        });
      });
    },320);
  }
  if(storyPrev) storyPrev.addEventListener('click',()=>playStorySlide('prev'));
  if(storyNext) storyNext.addEventListener('click',()=>playStorySlide('next'));
}

/* ===== chatbot (all pages) ===== */
const chatFab=document.getElementById('chatFab');
const chatPanel=document.getElementById('chatPanel');
const chatClose=document.getElementById('chatClose');
if(chatFab && chatPanel){
  chatFab.addEventListener('click',()=>{
    chatPanel.classList.toggle('open');
    const a11yPanelEl=document.getElementById('a11yPanel');
    if(a11yPanelEl) a11yPanelEl.classList.remove('open');
  });
  if(chatClose) chatClose.addEventListener('click',()=>chatPanel.classList.remove('open'));
}

/* ===== accessibility panel (all pages) ===== */
(function(){
  const panel=document.getElementById('a11yPanel');
  const trigger=document.getElementById('a11yBtn');
  if(!panel || !trigger) return;

  const closeBtn=document.getElementById('a11yClose');
  const resetBtn=document.getElementById('a11yReset');
  const html=document.documentElement;
  const STORAGE_KEY='punb_a11y_settings';

  const SLIDERS={
    scale:        { min:100, max:150, step:10, unit:'%', default:100 },
    fontsize:     { min:-2,  max:8,   step:1,  unit:'px', default:0 },
    lineheight:   { min:0,   max:1,   step:0.25, unit:'', default:0 },
    letterspacing:{ min:0,   max:3,   step:0.5, unit:'px', default:0 },
  };
  const TOGGLE_EFFECTS=['invert','mono','darkcontrast','lightcontrast','lowsat','highsat',
    'highlightlinks','highlightheadings','screenreader','readmode'];
  const GROUPS={ contrast:['darkcontrast','lightcontrast'], saturation:['lowsat','highsat'] };

  let state={
    scale:SLIDERS.scale.default,
    fontsize:SLIDERS.fontsize.default,
    lineheight:SLIDERS.lineheight.default,
    letterspacing:SLIDERS.letterspacing.default,
    toggles:[],
  };

  function loadState(){
    try{
      const saved=JSON.parse(localStorage.getItem(STORAGE_KEY));
      if(saved) state=Object.assign(state,saved);
    }catch(e){ /* ignore corrupt storage */ }
  }
  function saveState(){
    try{ localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }catch(e){ /* storage unavailable */ }
  }

  function applySlider(key){
    const cfg=SLIDERS[key];
    const row=panel.querySelector(`.a11y-slider-row[data-key="${key}"]`);
    if(!row) return;
    const value=state[key];
    const pct=((value-cfg.min)/(cfg.max-cfg.min))*100;
    row.querySelector('.a11y-fill').style.width=pct+'%';
    const display = key==='scale' ? value+'%'
      : key==='lineheight' ? (value>0?'+':'')+value
      : (value>0?'+':'')+value+(cfg.unit||'');
    row.querySelector('.a11y-slider-value').textContent=display;

    if(key==='scale'){
      document.body.style.zoom = (value/100);
    }
    if(key==='fontsize'){
      html.style.setProperty('--a11y-fs-delta', value+'px');
      html.classList.toggle('a11y-fontsize-active', value!==0);
    }
    if(key==='lineheight'){
      html.style.setProperty('--a11y-lh-delta', value);
      html.classList.toggle('a11y-lineheight-active', value!==0);
    }
    if(key==='letterspacing'){
      html.style.setProperty('--a11y-ls-delta', value+'px');
      html.classList.toggle('a11y-letterspacing-active', value!==0);
    }
  }

  function applyAllSliders(){ Object.keys(SLIDERS).forEach(applySlider); }

  function applyToggles(){
    TOGGLE_EFFECTS.forEach(eff=>{
      const btn=panel.querySelector(`.a11y-toggle[data-effect="${eff}"]`);
      const active=state.toggles.includes(eff);
      if(btn) btn.classList.toggle('active', active);
      html.classList.toggle('a11y-'+eff, active);
    });
  }

  function setToggle(effect, group){
    const isActive=state.toggles.includes(effect);
    if(isActive){
      state.toggles=state.toggles.filter(e=>e!==effect);
    }else{
      if(group && GROUPS[group]){
        state.toggles=state.toggles.filter(e=>!GROUPS[group].includes(e));
      }
      state.toggles.push(effect);
    }
    applyToggles();
    saveState();
  }

  function applyAll(){ applyAllSliders(); applyToggles(); }

  /* wire sliders */
  Object.keys(SLIDERS).forEach(key=>{
    const cfg=SLIDERS[key];
    const row=panel.querySelector(`.a11y-slider-row[data-key="${key}"]`);
    if(!row) return;
    row.querySelector('.minus').addEventListener('click',()=>{
      state[key]=Math.max(cfg.min, +(state[key]-cfg.step).toFixed(2));
      applySlider(key); saveState();
    });
    row.querySelector('.plus').addEventListener('click',()=>{
      state[key]=Math.min(cfg.max, +(state[key]+cfg.step).toFixed(2));
      applySlider(key); saveState();
    });
  });

  /* wire toggles */
  panel.querySelectorAll('.a11y-toggle').forEach(btn=>{
    btn.addEventListener('click',()=>setToggle(btn.dataset.effect, btn.dataset.group));
  });

  /* open / close */
  trigger.addEventListener('click',()=>{
    panel.classList.toggle('open');
    if(chatPanel) chatPanel.classList.remove('open');
  });
  if(closeBtn) closeBtn.addEventListener('click',()=>panel.classList.remove('open'));

  /* reset */
  if(resetBtn){
    resetBtn.addEventListener('click',()=>{
      state={
        scale:SLIDERS.scale.default, fontsize:SLIDERS.fontsize.default,
        lineheight:SLIDERS.lineheight.default, letterspacing:SLIDERS.letterspacing.default,
        toggles:[],
      };
      document.body.style.zoom='';
      applyAll();
      saveState();
    });
  }

  loadState();
  applyAll();
})();

/* ===== header shadow on scroll (all pages) ===== */
const header=document.querySelector('header');
if(header){
  window.addEventListener('scroll',()=>{
    header.style.boxShadow = window.scrollY>10 ? '0 4px 16px rgba(15,27,61,.08)' : 'none';
  });
}

/* ===== Rakan Usahawan: industry facet sidebar (real client-side filtering) ===== */
const filterList=document.getElementById('filterList');
if(filterList){
  const dirGrid=document.getElementById('dirGrid');
  const dirCards=dirGrid ? [...dirGrid.querySelectorAll('.dir-card')] : [];
  const rows=[...filterList.querySelectorAll('.filter-row')];
  const activeChips=document.getElementById('activeChips');
  const directoryCount=document.getElementById('directoryCount');
  const toggleMoreBtn=document.getElementById('filterToggleMore');
  const clearBtn=document.getElementById('filterClear');
  const searchInput=document.getElementById('industrySearch');
  const totalCards=dirCards.length;

  /* compute how many sample cards exist per industry, and write the count badges */
  rows.forEach(row=>{
    const value=row.dataset.value;
    const count=dirCards.filter(c=>c.dataset.industry===value).length;
    const countEl=row.querySelector('.filter-count');
    if(countEl) countEl.textContent=count;
  });

  function selectedValues(){
    return rows.filter(r=>r.querySelector('input').checked).map(r=>r.dataset.value);
  }

  function applyFilter(){
    const selected=selectedValues();
    let visible=0;
    dirCards.forEach(card=>{
      const match = selected.length===0 || selected.includes(card.dataset.industry);
      card.classList.toggle('is-filtered-out', !match);
      if(match) visible++;
    });
    if(directoryCount){
      directoryCount.innerHTML = selected.length===0
        ? `Showing <strong>1\u201326</strong> of <strong>2,300+</strong> registered businesses`
        : `Showing <strong>${visible}</strong> matching sample ${visible===1?'entry':'entries'} &middot; full directory holds <strong>2,300+</strong> businesses`;
    }
    renderChips(selected);
  }

  function renderChips(selected){
    if(!activeChips) return;
    activeChips.innerHTML='';
    selected.forEach(val=>{
      const chip=document.createElement('span');
      chip.className='active-chip';
      chip.innerHTML=`${val}<button aria-label="Remove ${val}">&times;</button>`;
      chip.querySelector('button').addEventListener('click',()=>{
        const row=rows.find(r=>r.dataset.value===val);
        if(row) row.querySelector('input').checked=false;
        applyFilter();
      });
      activeChips.appendChild(chip);
    });
  }

  rows.forEach(row=>{
    const checkbox=row.querySelector('input');
    checkbox.addEventListener('change',applyFilter);
    row.addEventListener('click',(e)=>{
      // clicking the checkbox or its label already toggles it natively (and fires 'change')
      if(e.target===checkbox || e.target.tagName==='LABEL') return;
      checkbox.checked=!checkbox.checked;
      applyFilter();
    });
  });

  if(clearBtn){
    clearBtn.addEventListener('click',()=>{
      rows.forEach(r=>r.querySelector('input').checked=false);
      applyFilter();
    });
  }

  if(toggleMoreBtn){
    let expanded=false;
    toggleMoreBtn.addEventListener('click',()=>{
      expanded=!expanded;
      rows.filter(r=>r.classList.contains('extra')).forEach(r=>r.classList.toggle('is-hidden',!expanded));
      toggleMoreBtn.textContent = expanded ? 'Show fewer industries' : 'Show all 37 industries';
    });
    // start collapsed
    rows.filter(r=>r.classList.contains('extra')).forEach(r=>r.classList.add('is-hidden'));
  }

  if(searchInput){
    searchInput.addEventListener('input',()=>{
      const q=searchInput.value.trim().toLowerCase();
      rows.forEach(row=>{
        const text=row.dataset.value.toLowerCase();
        const matches=text.includes(q);
        if(q===''){
          row.style.display='';
          if(row.classList.contains('extra')) row.classList.add('is-hidden');
          if(toggleMoreBtn) toggleMoreBtn.textContent='Show all 37 industries';
        }else{
          row.style.display = matches ? '' : 'none';
          row.classList.remove('is-hidden');
        }
      });
    });
  }

  applyFilter();
}

/* ===== Rakan Usahawan: filter "Apply" button (cosmetic, scrolls to grid) ===== */
const filterApply=document.getElementById('filterApply');
if(filterApply){
  filterApply.addEventListener('click',(e)=>{
    e.preventDefault();
    const dirGrid=document.getElementById('dirGrid');
    if(dirGrid) dirGrid.scrollIntoView({behavior:'smooth',block:'start'});
  });
}
const pagination=document.getElementById('pagination');
if(pagination){
  const pageBtns=[...pagination.querySelectorAll('.page-btn[data-page]')];
  const dirGrid=document.getElementById('dirGrid');
  pageBtns.forEach(btn=>btn.addEventListener('click',()=>{
    pageBtns.forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    if(dirGrid){
      dirGrid.style.transition='opacity .2s';
      dirGrid.style.opacity=0;
      setTimeout(()=>{
        dirGrid.scrollIntoView({behavior:'smooth',block:'start'});
        dirGrid.style.opacity=1;
      },150);
    }
  }));
  const arrowPrev=pagination.querySelector('.nav-arrow.prev');
  const arrowNext=pagination.querySelector('.nav-arrow.next');
  function shiftPage(dir){
    const activeIdx=pageBtns.findIndex(b=>b.classList.contains('active'));
    const next=Math.min(Math.max(activeIdx+dir,0),pageBtns.length-1);
    pageBtns[next].click();
  }
  if(arrowPrev) arrowPrev.addEventListener('click',()=>shiftPage(-1));
  if(arrowNext) arrowNext.addEventListener('click',()=>shiftPage(1));
}
