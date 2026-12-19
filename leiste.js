/* Menü am Handy, Hell/Dunkel und Sprache, für beide Seiten und beide Sprachen */
(function(){
  var r=document.documentElement,en=r.lang==='en',q=matchMedia('(prefers-color-scheme: dark)'),b=[].slice.call(document.querySelectorAll('[data-theme-btn]')),m=document.getElementById('mp');
  var L=en?['Light appearance','Dark appearance']:['Helle Darstellung','Dunkle Darstellung'];
  function dark(){return r.dataset.theme?r.dataset.theme==='dark':q.matches}
  function show(){b.forEach(function(e){var t=dark()?L[0]:L[1];if(e.id==='theme')e.setAttribute('aria-label',t);else e.textContent=t})}
  b.forEach(function(e){e.addEventListener('click',function(){r.dataset.theme=dark()?'light':'dark';try{localStorage.setItem('stacs-theme',r.dataset.theme)}catch(x){}show()})});
  q.addEventListener('change',show);show();
  // Sprachwechsel: dieselbe Seite in der anderen Sprache, Abschnitt bleibt
  // Wahl merken: der Kopf der Startseite leitet sonst nach gespeicherter Sprache weiter (wie bisher auf stacs.app)
  var f=location.pathname.split('/').pop();if(f==='index.html')f='';
  [].slice.call(document.querySelectorAll('[data-lang-link]')).forEach(function(a){a.href=(en?'../':'en/')+f;a.addEventListener('click',function(){try{localStorage.setItem('stacs-lang',en?'de':'en')}catch(x){}a.href=(en?'../':'en/')+f+location.hash})});
  // Browserleiste (Chrome & Co.) in der Farbe des Abschnitts am oberen Rand; Safari ab iOS 26 ignoriert theme-color
  var tc=[].slice.call(document.querySelectorAll('meta[name=theme-color]')),se=[].slice.call(document.querySelectorAll('main section')),last='',wait=false;
  function bg(e){return getComputedStyle(e).backgroundColor}
  function tint(){
    wait=false;var c='';
    se.forEach(function(e){var b=e.getBoundingClientRect();if(b.top<=1&&b.bottom>1)c=bg(e)});
    if(!c||c==='transparent'||c==='rgba(0, 0, 0, 0)')c=bg(document.body);
    if(c!==last){last=c;tc.forEach(function(t){t.content=c})}
  }
  function later(){if(!wait){wait=true;requestAnimationFrame(tint)}}
  addEventListener('scroll',later,{passive:true});addEventListener('resize',later);q.addEventListener('change',later);
  var mo=new MutationObserver(later);mo.observe(r,{attributes:true,attributeFilter:['data-theme']});
  var st=document.querySelector('.story');if(st)mo.observe(st,{attributes:true,attributeFilter:['class']});
  later();
  m.addEventListener('click',function(e){if(e.target.closest('a')&&m.hidePopover)m.hidePopover()});
})();
