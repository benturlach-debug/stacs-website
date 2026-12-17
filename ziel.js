/* Wohin die Hauptknöpfe führen. EINE Stelle für alle drei Phasen:
   'anmeldung'  Formular, Ben verschickt die Einladung (Stand der Entscheidung vom 13.12.2026, steht so auch fest im HTML)
   'testflight' direkt zu TestFlight (TESTFLIGHT eintragen; Link liegt in stacs_business/entwuerfe, erst nach Ja einsetzen)
   'appstore'   nach dem Start
   Nur im Entwurf: ?ziel=testflight oder ?ziel=appstore zeigt die anderen Phasen. */
(function(){
var PHASE='anmeldung',TESTFLIGHT='',APPSTORE='https://apps.apple.com/app/id6844689888';
var v=new URLSearchParams(location.search).get('ziel');if(v)PHASE=v;
var T={
 testflight:{kurz:'Beta testen',knopf:'Beta kostenlos testen',hinweis:'Bis zu 5 Karten kostenlos. Für iPhone ab iOS 26, installiert über Apples App TestFlight.',
  schluss:'Installiere die Beta direkt auf deinem iPhone, solange Plätze frei sind.',
  s1:'TestFlight laden',p1:'Apples kostenlose App für Beta-Versionen.',s2:'Stacs installieren',p2:'Ein Tipp in TestFlight genügt. Käufe kosten in der Beta nichts.',
  faq:'Ja, Stacs ist gerade in der Beta. Tippe auf deinem iPhone auf „Beta kostenlos testen“. Du installierst Stacs mit Apples kostenloser App TestFlight, solange Plätze frei sind, und brauchst iOS 26 oder neuer. Käufe kosten in der Beta nichts.'},
 appstore:{kurz:'Laden',knopf:'Im App Store laden',hinweis:'Bis zu 5 Karten kostenlos. Für iPhone ab iOS 26.',
  schluss:'Lade Stacs und leg deine erste Karte an. Alle Funktionen sind kostenlos dabei.',
  s1:'Stacs laden',p1:'Kostenlos im App Store, ohne Konto bei Stacs.',s2:'Dokument fotografieren',p2:'Stacs liest die Nummern aus und legt die Karte an.',s3:'Nummer ablesen',p3:'Beim nächsten Anruf hast du sie in Sekunden.'}
};
// Englisch (Seiten unter en/)
var TE={
 testflight:{kurz:'Join beta',knopf:'Try the beta free',hinweis:'Up to 5 cards free. For iPhone with iOS 26 or later, installed with Apple’s TestFlight app.',
  schluss:'Install the beta right on your iPhone while places last.',
  s1:'Get TestFlight',p1:'Apple’s free app for beta versions.',s2:'Install Stacs',p2:'One tap in TestFlight is all it takes. Purchases are free in the beta.',
  faq:'Yes, Stacs is currently in beta. On your iPhone, tap “Try the beta free”. You install Stacs with Apple’s free TestFlight app while places last, and you need iOS 26 or later. Purchases are free in the beta.'},
 appstore:{kurz:'Get',knopf:'Download on the App Store',hinweis:'Up to 5 cards free. For iPhone with iOS 26 or later.',
  schluss:'Get Stacs and create your first card. Every feature is included for free.',
  s1:'Get Stacs',p1:'Free on the App Store, no Stacs account needed.',s2:'Take a photo of a document',p2:'Stacs reads the numbers and creates the card.',s3:'Read the number',p3:'On your next call, you have it in seconds.'}
};
T=(document.documentElement.lang==='en'?TE:T)[PHASE];
if(!T)return;
var all=function(q){return [].slice.call(document.querySelectorAll(q))};
var iphone=/iPhone/.test(navigator.userAgent),url=PHASE==='appstore'?APPSTORE:TESTFLIGHT;
all('[data-cta]').forEach(function(a){
  a.textContent=T[a.dataset.cta||'knopf'];
  // Am Computer lässt sich nichts laden: dort zum QR-Code
  var ende=a.closest('#laden');
  a.href=url&&(iphone||ende)?url:(document.getElementById('laden')?'#laden':'index.html#laden');
  if(ende&&!url)a.hidden=true;
});
all('[data-z]').forEach(function(e){if(T[e.dataset.z])e.textContent=T[e.dataset.z]});
if(PHASE==='appstore')all('[data-nur=beta]').forEach(function(e){e.hidden=true});
})();
