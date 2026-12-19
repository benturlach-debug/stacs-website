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
    if(!c||c==='transparent'||c==='rgba(0, 0, 0, 0)')c=bg(document.querySelector('main'));
    r.classList.toggle('unten',scrollY>innerHeight);
    if(c!==last){last=c;tc.forEach(function(t){t.content=c})}
  }
  function later(){if(!wait){wait=true;requestAnimationFrame(tint)}}
  addEventListener('scroll',later,{passive:true});addEventListener('resize',later);q.addEventListener('change',later);
  var mo=new MutationObserver(later);mo.observe(r,{attributes:true,attributeFilter:['data-theme']});
  var st=document.querySelector('.story');if(st)mo.observe(st,{attributes:true,attributeFilter:['class']});
  later();
  /* Handy/Tablet: Safari (ab iOS 26) malt seine Leisten einfarbig, sobald etwas Klebendes (sticky) mit Farbe den oberen
     oder unteren Rand berührt, und behält die Farbe danach. Deshalb klebt hier alles nur, solange es wirklich angeheftet
     ist; davor liegt es normal im Fluss, danach mit festem Versatz an derselben Stelle. */
  var flat=matchMedia('(max-width:800px),(hover:none)'),kl=[].slice.call(document.querySelectorAll('.pin')),ks=[],kw=false;
  function messen(){
    kl.forEach(function(e){e.style.position='';e.style.top=''});
    ks=!flat.matches?[]:kl.filter(function(e){return getComputedStyle(e).position==='sticky'}).map(function(e){return {e:e,s:parseFloat(getComputedStyle(e).top)||0,pin:e.classList.contains('pin'),z:''}});
    ks.forEach(function(k){k.e.style.position='relative';k.e.style.top='0px'});
    ks.forEach(function(k){
      var e=k.e,p=k.p=e.parentNode,c=getComputedStyle(p);
      // offsetTop statt Rechteck: unabhängig von Drehung und Skalierung
      k.n=e.offsetTop-(e.offsetParent===p?0:p.offsetTop);k.h=e.offsetHeight;
      k.m=Math.max(0,p.offsetHeight-parseFloat(c.paddingBottom)-parseFloat(getComputedStyle(e).marginBottom)-k.n-k.h);
    });
    kleben();
  }
  function kleben(){
    kw=false;
    ks.map(function(k){
      var y=k.p.getBoundingClientRect().top+k.n,d=k.s-y;
      if(d>=k.m)return 'ende';
      return d>=0||y+k.h<innerHeight-(k.pin?6:24)?'fest':'frei';
    }).forEach(function(z,i){
      var k=ks[i];if(k.z===z)return;k.z=z;
      k.e.style.position=z==='fest'?'sticky':'relative';k.e.style.top=z==='fest'?'':z==='ende'?k.m+'px':'0px';
    });
  }
  function kl2(){if(ks.length&&!kw){kw=true;requestAnimationFrame(kleben)}}
  addEventListener('scroll',kl2,{passive:true});addEventListener('resize',messen);addEventListener('load',messen);flat.addEventListener('change',messen);messen();
  m.addEventListener('click',function(e){if(e.target.closest('a')&&m.hidePopover)m.hidePopover()});
})();
