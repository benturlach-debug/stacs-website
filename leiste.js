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
  m.addEventListener('click',function(e){if(e.target.closest('a')&&m.hidePopover)m.hidePopover()});
})();
