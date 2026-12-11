
(function(){
 var nav=document.querySelector('.nav'),bg=document.querySelector('.burger');
 if(nav&&bg){bg.addEventListener('click',function(){var o=nav.classList.toggle('open');bg.setAttribute('aria-expanded',o);bg.setAttribute('aria-label',o?'Close menu':'Open menu');bg.textContent=o?'✕':'☰'});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');bg.setAttribute('aria-expanded','false');bg.textContent='☰';bg.focus()}});
  nav.querySelectorAll('.links a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('open');bg.setAttribute('aria-expanded','false');bg.textContent='☰'})});}
 window.xtoast=function(msg){var t=document.getElementById('xtoast');if(!t){t=document.createElement('div');t.id='xtoast';t.className='xtoast';t.setAttribute('role','status');t.setAttribute('aria-live','polite');document.body.appendChild(t)}t.textContent=msg;t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(function(){t.classList.remove('show')},2600)};
 window.xvalidate=function(f){var ok=true,first=null;f.querySelectorAll('input,select,textarea').forEach(function(el){
   var old=el.parentNode.querySelector('.xerr');if(old)old.remove();el.removeAttribute('aria-invalid');
   var v=(el.value||'').trim(),msg='';
   if(el.required){if(el.type==='checkbox'){if(!el.checked)msg='Please tick this box to continue.'}else if(!v)msg='Please fill this in.'}
   if(!msg&&v&&el.type==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v))msg='That email doesn\'t look right. Try name@example.com.';
   if(!msg&&v&&el.type==='tel'&&!/^[+0-9 ()\-]{7,18}$/.test(v))msg='Enter a phone number with 7 to 15 digits.';
   if(!msg&&v&&el.type==='number'&&el.min!==''&&+v<+el.min)msg='Please enter '+el.min+' or more.';
   if(!msg&&v&&el.type==='date'&&el.min&&v<el.min)msg='Please pick a later date.';
   if(!msg&&v&&el.type==='date'&&el.max&&v>el.max)msg='That date is too far ahead.';
   if(!msg&&el.minLength>0&&v&&v.length<el.minLength)msg='Please write at least '+el.minLength+' characters.';
   if(msg){ok=false;el.setAttribute('aria-invalid','true');var s=document.createElement('span');s.className='xerr';s.setAttribute('role','alert');s.textContent=msg;(el.closest('.fld')||el.parentNode).appendChild(s);if(!first)first=el}});
   if(first)first.focus();return ok};
 document.querySelectorAll('form[data-success]').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();
   if(f.dataset.custom&&window[f.dataset.custom]&&!window[f.dataset.custom](f))return;
   if(!window.xvalidate(f))return;
   var d=document.createElement('div');d.className='fsuccess';d.setAttribute('role','status');d.tabIndex=-1;
   var msg=f.dataset.success.split('|');d.innerHTML='<b>'+msg[0]+'</b>'+(msg[1]||'');
   var again=document.createElement('button');again.type='button';again.className='btn';again.textContent='Send another';again.onclick=function(){f.reset();d.replaceWith(f);f.querySelectorAll('.fsuccess').forEach(function(x){x.remove()});f.querySelector('input,select,textarea').focus()};
   d.appendChild(again);f.replaceWith(d);d.focus();if(f.dataset.after&&window[f.dataset.after])window[f.dataset.after](f)})});
 window.xfilter=function(opts){var chips=document.querySelectorAll(opts.chips),items=document.querySelectorAll(opts.items),out=opts.count&&document.querySelector(opts.count);
   function run(k){chips.forEach(function(c){c.setAttribute('aria-pressed',c.dataset.f===k)});var n=0;items.forEach(function(it){var cats=(it.dataset.cat||'').split(' ');var show=k==='all'||cats.indexOf(k)>-1;it.classList.toggle('xhide',!show);if(show)n++});if(out)out.textContent=n+' '+(n===1?opts.one:opts.many)+' shown'}
   chips.forEach(function(c){c.addEventListener('click',function(){run(c.dataset.f)})});run('all')};
})();

 window.d2step=function(root,cb){(root||document).querySelectorAll('.stp-c').forEach(function(c){var o=c.querySelector('output'),mn=+o.dataset.min,mx=+o.dataset.max;
   function upd(){var v=+o.textContent;c.querySelector('.qm').disabled=v<=mn;c.querySelector('.qp').disabled=v>=mx}
   c.querySelector('.qp').onclick=function(){var v=+o.textContent;if(v<mx){o.textContent=v+1;upd();cb&&cb()}};
   c.querySelector('.qm').onclick=function(){var v=+o.textContent;if(v>mn){o.textContent=v-1;upd();cb&&cb()}};upd()})};
 window.d2val=function(id){var e=document.getElementById(id);return e?+e.textContent:0};
 window.d2euro=function(n){return '€'+(Math.round(n*100)/100).toFixed(2).replace('.00','')};
 window.d2min=function(){var d=new Date();d.setDate(d.getDate()+1);return d.toISOString().slice(0,10)};
 document.querySelectorAll('input[type=date][data-future]').forEach(function(i){i.min=window.d2min()});
(function(){
 if(document.getElementById('sv-grid'))xfilter({chips:'[data-f]',items:'.sv',count:'#sv-count',one:'service',many:'services'});
 var box=document.getElementById('st-svg');
 if(box){
  var ST={"buzz": ["Buzz cut", 16, "<path d=\"M118 150 C118 92 282 92 282 150 L282 140 C270 104 130 104 118 140Z\" fill=\"#3B2A20\"/>"], "crop": ["Textured crop", 22, "<path d=\"M112 160 C104 80 296 80 288 160 C280 120 250 112 230 118 C210 100 170 104 160 118 C140 112 118 124 112 160Z\" fill=\"#3B2A20\"/>"], "pompadour": ["Pompadour", 28, "<path d=\"M112 160 C100 110 130 60 210 62 C280 64 300 110 288 160 C280 124 250 112 200 116 C160 118 124 128 112 160Z\" fill=\"#3B2A20\"/><path d=\"M150 96 C180 78 230 80 252 98\" stroke=\"#5A4030\" stroke-width=\"6\" fill=\"none\"/>"], "curls": ["Curly top", 26, "<g fill=\"#3B2A20\"><circle cx=\"140\" cy=\"130\" r=\"30\"/><circle cx=\"180\" cy=\"104\" r=\"32\"/><circle cx=\"225\" cy=\"104\" r=\"32\"/><circle cx=\"262\" cy=\"130\" r=\"30\"/><circle cx=\"200\" cy=\"120\" r=\"34\"/></g>"], "mohawk": ["Mohawk", 30, "<path d=\"M180 150 L176 60 L196 90 L206 40 L216 90 L232 62 L222 150Z\" fill=\"#3B2A20\"/><path d=\"M118 150 C118 110 130 104 150 104 L150 150Z M282 150 C282 110 270 104 250 104 L250 150Z\" fill=\"#6B5242\"/>"], "side": ["Classic side part", 24, "<path d=\"M112 160 C104 86 290 80 288 156 C276 118 236 104 190 112 C220 104 150 116 112 160Z\" fill=\"#3B2A20\"/><path d=\"M176 92 L170 130\" stroke=\"#5A4030\" stroke-width=\"5\"/>"]};
  var BD={"none": ["Clean shaven", 0, ""], "stubble": ["Stubble", 8, "<path d=\"M140 230 C150 300 250 300 260 230 C250 270 150 270 140 230Z\" fill=\"#3B2A20\" opacity=\".35\"/>"], "short": ["Short beard", 14, "<path d=\"M134 214 C134 300 266 300 266 214 C262 250 240 262 200 262 C160 262 138 250 134 214Z\" fill=\"#3B2A20\"/>"], "full": ["Full beard", 18, "<path d=\"M132 206 C128 320 272 320 268 206 C262 262 238 284 200 286 C162 284 138 262 132 206Z\" fill=\"#3B2A20\"/>"]};
  function g(n){return document.querySelector('[name='+n+']:checked').value}
  function draw(){var s=g('style'),b=g('beard'),hc=g('hc');
   var hair=ST[s][2].split('#3B2A20').join(hc),beard=BD[b][2].split('#3B2A20').join(hc);
   box.innerHTML='<svg viewBox="0 0 400 420" role="img" aria-label="Preview of a '+ST[s][0].toLowerCase()+' with '+BD[b][0].toLowerCase()+'"><rect width="400" height="420" rx="36" fill="#F4B942"/><path d="M90 420 C90 350 140 330 200 330 C260 330 310 350 310 420Z" fill="#1B998B" stroke="#1D2B53" stroke-width="6"/><rect x="176" y="290" width="48" height="60" rx="16" fill="#F1C27D"/><ellipse cx="128" cy="210" rx="16" ry="24" fill="#F1C27D" stroke="#1D2B53" stroke-width="5"/><ellipse cx="272" cy="210" rx="16" ry="24" fill="#F1C27D" stroke="#1D2B53" stroke-width="5"/><path d="M132 170 C132 110 268 110 268 170 L268 220 C268 280 240 306 200 306 C160 306 132 280 132 220Z" fill="#F1C27D" stroke="#1D2B53" stroke-width="6"/>'+beard+'<circle cx="172" cy="206" r="7" fill="#1D2B53"/><circle cx="228" cy="206" r="7" fill="#1D2B53"/><path d="M156 186 h30 M214 186 h30" stroke="#1D2B53" stroke-width="5" stroke-linecap="round"/><path d="M180 250 Q200 266 220 250" stroke="#1D2B53" stroke-width="5" fill="none" stroke-linecap="round"/>'+hair+'</svg>';
   var t=ST[s][1]+BD[b][1];document.getElementById('st-lines').innerHTML='<li><span>'+ST[s][0]+'</span><b>€'+ST[s][1]+'</b></li><li><span>'+BD[b][0]+'</span><b>'+(BD[b][1]?'+€'+BD[b][1]:'Free')+'</b></li>';
   document.getElementById('st-total').textContent='€'+t;document.getElementById('st-time').textContent='⏱ About '+(35+(BD[b][1]?15:0))+' minutes in the chair'}
  document.querySelectorAll('.panel input[type=radio]').forEach(function(i){i.addEventListener('change',draw)});draw()}
})();