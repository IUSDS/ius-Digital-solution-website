(function(){
  var b=document.querySelector('.burger');
  if(b)b.addEventListener('click',function(){var o=document.body.classList.toggle('menu-open');b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'Close menu':'Open menu')});
  var works=[].slice.call(document.querySelectorAll('.work')),imgs=[].slice.call(document.querySelectorAll('.works-media img'));
  function show(i){works.forEach(function(w,j){w.classList.toggle('is-on',i===j);w.querySelector('.work-t').setAttribute('aria-expanded',i===j)});imgs.forEach(function(m,j){m.classList.toggle('is-on',i===j)})}
  works.forEach(function(w,i){var t=w.querySelector('.work-t');t.addEventListener('click',function(){show(i)});if(matchMedia('(hover:hover)').matches)t.addEventListener('mouseenter',function(){show(i)})});
  var FORMS_URL='https://script.google.com/macros/s/AKfycbynoQb8F4c137PdLcXtr7YjKEm5aPyCAAL40qS6Gs1qzuziW_zGLxndWBSbA54tym5s/exec';
  function wire(f){
    var kind=f.dataset.kind||(f.closest('.scan')?'scan':f.closest('.foot')?'newsletter':f.closest('.contact-grid')?'contact':'appointment');
    var trap=document.createElement('input');trap.type='text';trap.name='ius_hp_'+Math.random().toString(36).slice(2,8);trap.className='hp';trap.setAttribute('data-hp','1');trap.tabIndex=-1;trap.autocomplete='one-time-code';trap.setAttribute('aria-hidden','true');trap.style.cssText='position:absolute;left:-9999px;width:1px;height:1px;opacity:0';f.appendChild(trap);
    f.addEventListener('submit',function(e){e.preventDefault();
      var n=f.querySelector('[data-note]')||f.parentNode.querySelector('[data-note]'),btn=f.querySelector('[type=submit]');
      var say=function(t){if(n)n.textContent=t};
      if(!f.checkValidity()){say('Please fill in the required fields with a valid email.');return}
      if(f.dataset.busy)return;f.dataset.busy='1';if(btn)btn.disabled=true;say('Sending…');
      var d={form:kind,page:location.pathname};[].forEach.call(f.elements,function(el){if(el.getAttribute('data-hp')){if(el.value)d.company=el.value;return}var k=el.name||(el.type==='email'?'email':'');if(k==='topic'){d.subject='Get in touch: '+el.value;return}if(k)d[k]=(k==='phone'&&/^\d/.test(el.value))?"'"+el.value:el.value});
      fetch(FORMS_URL,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify(d)})
        .then(function(r){return r.json()}).then(function(j){if(!j||!j.ok)throw new Error('rejected');say(f.getAttribute('data-static'));f.reset();if(f.dataset.done)f.classList.add('sent')})
        .catch(function(){say('Sorry, that did not send. Please try again in a moment.')})
        .then(function(){delete f.dataset.busy;if(btn)btn.disabled=false})})}
  [].forEach.call(document.querySelectorAll('form[data-static]'),wire);
  // "Get in touch" in the navigation opens a pop-up form
  var gitDlg=null;
  function gitOpen(){
    if(!gitDlg){
      gitDlg=document.createElement('dialog');gitDlg.className='git';gitDlg.setAttribute('aria-labelledby','git-h');
      gitDlg.innerHTML='<button class="git-x" type="button" aria-label="Close">\u00d7</button><h2 class="h2" id="git-h">Get in touch</h2><p class="git-sub">Tell us a little about your business and we\u2019ll come back with a time to talk.</p>'
        +'<form class="form" data-kind="contact" data-done="1" data-static="Thank you. We\u2019ll be in touch soon." novalidate>'
        +'<div class="field"><label for="git-fn">First name (required)</label><input id="git-fn" name="fname" required autocomplete="given-name"></div>'
        +'<div class="field"><label for="git-ln">Last name (required)</label><input id="git-ln" name="lname" required autocomplete="family-name"></div>'
        +'<div class="field"><label for="git-em">Email (required)</label><input id="git-em" name="email" type="email" required autocomplete="email"></div>'
        +'<div class="field"><label for="git-ph">Phone</label><input id="git-ph" name="phone" type="tel" autocomplete="tel"></div>'
        +'<div class="field full"><label for="git-tp">What do you need help with?</label><select id="git-tp" name="topic"><option>Paid ads</option><option>SEO</option><option>Website</option><option>All of the above</option><option>Something else</option></select></div>'
        +'<div class="field full"><label for="git-ms">Message</label><textarea id="git-ms" name="message"></textarea></div>'
        +'<div class="full"><button class="btn btn-blue" type="submit">Send message</button></div><p class="form-note" data-note aria-live="polite"></p></form>';
      document.body.appendChild(gitDlg);wire(gitDlg.querySelector('form'));
      gitDlg.querySelector('.git-x').addEventListener('click',function(){gitDlg.close()});
      gitDlg.addEventListener('click',function(e){if(e.target===gitDlg)gitDlg.close()});
      gitDlg.addEventListener('close',function(){document.documentElement.classList.remove('git-open')});
    }
    gitDlg.querySelector('form').classList.remove('sent');gitDlg.querySelector('[data-note]').textContent='';
    document.body.classList.remove('menu-open');document.documentElement.classList.add('git-open');
    if(gitDlg.showModal)gitDlg.showModal();else gitDlg.setAttribute('open','');
    var first=gitDlg.querySelector('input');if(first)first.focus();
  }
  [].forEach.call(document.querySelectorAll('.top .nav'),function(n){var a=document.createElement('a');a.className='nav-git';a.href='contact.html';a.textContent='Get in touch';n.appendChild(a)});
  [].filter.call(document.querySelectorAll('a'),function(a){return /^get in touch/i.test(a.textContent.trim())&&!a.closest('.foot')}).forEach(function(a){a.setAttribute('aria-haspopup','dialog');a.addEventListener('click',function(e){if(e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();e.stopImmediatePropagation();gitOpen()},true)});
})();
(function(){
  var d=document,root=d.documentElement;
  if(matchMedia('(prefers-reduced-motion:reduce)').matches||!('IntersectionObserver' in window))return;
  root.classList.add('js');
  var groups=['.svc-cards>*','.ai-grid>*','.why>*','.principles>*','.pills>*','.cards2>*','.caps>*','.bento>*','.steps>*','.offer>*','.quotes>*','.stats>*','.logo-row>*','.partners>*','.work','.acc details','.follow-links>*','.side>*','.flow>*','.ruled>*','.tiles>*','.chips>*','.phones>*','.hero-stats>*','.lines>*','.checks>*','.pic-col>*','.tri>*','.chats>*','.acct>*','.clients li','.prob>*','.wk>*'];
  var singles=['.head-c','.ai-note','.head-s>*','.svc-side>*','.band-copy>*','.voices-grid>div:first-child>*','.book-grid>div:first-child>*','.form','.works-media','.acc-img','.cta-card>div>*','.follow>h2,.follow>p','.foot-top>*','.featured p','.page-head+.contact-grid .form','.bigquote .wrap>*','.duo','.mosaic','.shot','.dash','.lp-state','.center','.side-pic','.pic-split>.statement'];
  groups.forEach(function(s){var seen=new Map();[].forEach.call(d.querySelectorAll(s),function(e){var p=e.parentNode,i=seen.get(p)||0;seen.set(p,i+1);e.classList.add('rv');e.style.setProperty('--d',Math.min(i,7))})});
  singles.forEach(function(s){[].forEach.call(d.querySelectorAll(s),function(e,i){if(!e.classList.contains('rv')){e.classList.add('rv');e.style.setProperty('--d',Array.prototype.indexOf.call(e.parentNode.children,e)%4)}})});
  [].forEach.call(d.querySelectorAll('.works-media,.acc-img'),function(e){e.classList.add('zoom')});
  [].forEach.call(d.querySelectorAll('.band,.cta-card,.voices,.book,.follow'),function(e){e.classList.add('clip')});
  var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target);if(x.target.parentNode.classList.contains('stats')||x.target.closest('.bento'))count(x.target)}})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
  [].forEach.call(d.querySelectorAll('.rv,.clip'),function(e){io.observe(e)});
  // after reveal, drop the delay so hover transitions are instant
  d.addEventListener('transitionend',function(e){if(e.target.classList&&e.target.classList.contains('in')&&e.propertyName==='transform'&&e.target.classList.contains('rv')){e.target.style.removeProperty('--d');e.target.classList.add('done')}});
  function count(el){var b=el.querySelector('b');if(!b||b.dataset.done)return;b.dataset.done=1;var m=b.textContent.match(/^(\D*)(\d+)(.*)$/);if(!m)return;var n=+m[2],t0=performance.now();(function f(t){var k=Math.min(1,(t-t0)/1400);k=1-Math.pow(1-k,3);b.textContent=m[1]+Math.round(n*k)+m[3];if(k<1)requestAnimationFrame(f)})(t0)}
  // statement: words light up as you scroll
  var st=d.querySelector('.statement'),words=[];
  if(st){(function wrap(n){[].slice.call(n.childNodes).forEach(function(c){if(c.nodeType===3){var f=d.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(function(t){if(!t.trim()){f.appendChild(d.createTextNode(t));return}var s=d.createElement('span');s.className='w';s.textContent=t;f.appendChild(s);words.push(s)});n.replaceChild(f,c)}else wrap(c)})})(st)}
  var pars=[].slice.call(d.querySelectorAll('.band>img,.hero.photo>img,.bento .b-photo img'));
  pars.forEach(function(e){e.classList.add('par')});
  var tick=false;
  function frame(){tick=false;var vh=innerHeight;
    pars.forEach(function(e){var r=e.parentNode.getBoundingClientRect();if(r.bottom<0||r.top>vh)return;var p=(r.top+r.height/2-vh/2)/vh;e.style.transform='translateY('+(p*-46).toFixed(1)+'px) scale(1.14)'});
    if(st){var r=st.getBoundingClientRect(),p=Math.max(0,Math.min(1,(vh*.85-r.top)/(r.height+vh*.35))),k=Math.round(p*words.length);words.forEach(function(w,i){w.classList.toggle('on',i<k)})}
  }
  addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(frame)}},{passive:true});addEventListener('resize',frame);
  setTimeout(frame,2500);
})();
(function(){
  var d=document,r=d.documentElement,b=d.createElement('button');
  b.className='theme-btn';b.type='button';
  b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor"/></svg>';
  function sync(){var on=r.classList.contains('inv');b.setAttribute('aria-pressed',on);b.setAttribute('aria-label',on?'Switch to white background':'Switch to blue background');b.title=b.getAttribute('aria-label')}
  b.addEventListener('click',function(){var on=r.classList.toggle('inv');try{localStorage.setItem('ius-theme',on?'inv':'')}catch(e){}sync()});
  sync();d.body.appendChild(b);
})();
(function(){
  var d=document,hero=d.querySelector('.hero:not(.photo)'),h=d.querySelector('.hero-h');if(!hero||!h)return;
  var n=0;[].slice.call(h.childNodes).forEach(function(c){if(c.nodeType!==3)return;var f=d.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(function(t){if(!t.trim()){f.appendChild(d.createTextNode(t));return}var s=d.createElement('span');s.className='hw';s.style.setProperty('--n',n++);s.textContent=t;f.appendChild(s)});h.replaceChild(f,c)});
})();

/* page-to-page transition: fade the current page out, the next one fades in (html.pt set in <head>) */
(function(){var root=document.documentElement;if(!root.classList.contains('pt'))return;
  addEventListener('pageshow',function(){root.classList.remove('leaving')});
  document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');
    if(!a||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.target==='_blank'||a.hasAttribute('download'))return;
    var h=a.getAttribute('href');if(!h||h.charAt(0)==='#'||/^(mailto:|tel:|javascript:)/i.test(h))return;
    var u;try{u=new URL(a.href,location.href)}catch(x){return}
    if(u.host!==location.host||u.protocol!==location.protocol)return;
    if(u.pathname===location.pathname&&u.search===location.search)return;
    e.preventDefault();try{sessionStorage.setItem('ius-nav','1')}catch(x){}root.classList.add('leaving');setTimeout(function(){location.href=a.href},330)});
})();

/* hero video: fetch it only after the page has finished loading */
(function(){var v=document.querySelector('video[data-src]');if(!v)return;
  function go(){var c=navigator.connection;if(c&&c.saveData)return;v.src=v.getAttribute('data-src');v.addEventListener('playing',function(){v.classList.add('on')},{once:true});var p=v.play();if(p&&p.catch)p.catch(function(){})}
  if(document.readyState==='complete')setTimeout(go,600);else addEventListener('load',function(){setTimeout(go,600)});
})();
